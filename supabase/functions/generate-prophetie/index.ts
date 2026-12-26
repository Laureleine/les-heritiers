import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from "npm:@supabase/supabase-js@2"
import { GoogleGenAI } from "npm:@google/genai"

const allowedOrigin = Deno.env.get('ALLOWED_ORIGIN') ?? '*'
const corsHeaders = {
  'Access-Control-Allow-Origin': allowedOrigin,
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Vary': 'Origin',
}

const MODEL = 'gemini-2.5-flash-lite'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const authHeader = req.headers.get('Authorization') ?? ''
    const jwt = authHeader.replace('Bearer ', '')

    const adminSupabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { data: { user }, error: userError } = await adminSupabase.auth.getUser(jwt)
    if (userError || !user) {
      return new Response(JSON.stringify({ error: 'Non authentifié' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    const { data: profile } = await adminSupabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    const { characterId } = await req.json()
    if (!characterId) {
      return new Response(JSON.stringify({ error: 'characterId manquant' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    const { data: character, error: charError } = await adminSupabase
      .from('characters')
      .select('id, user_id, nom, nom_feerique, sexe, type_fee, anciennete, profils, competences_libres, atouts, statut, prophetie')
      .eq('id', characterId)
      .single()

    if (charError || !character) {
      return new Response(JSON.stringify({ error: 'Personnage introuvable' }), {
        status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    const isOwner = character.user_id === user.id
    const isAdmin = ['gardien', 'super_admin'].includes(profile?.role ?? '')

    // Vérifier si l'utilisateur est Docte d'un cercle contenant ce personnage
    let isDocte = false
    if (!isOwner && !isAdmin) {
      const { data: cerclesDocte } = await adminSupabase
        .from('cercles')
        .select('id')
        .eq('docte_id', user.id)

      if (cerclesDocte && cerclesDocte.length > 0) {
        const cercleIds = cerclesDocte.map((c: { id: string }) => c.id)
        const { data: membership } = await adminSupabase
          .from('cercle_membres')
          .select('id')
          .eq('user_id', character.user_id)
          .in('cercle_id', cercleIds)
          .maybeSingle()
        isDocte = !!membership
      }
    }

    if (!isOwner && !isAdmin && !isDocte) {
      return new Response(JSON.stringify({ error: 'Accès refusé' }), {
        status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // Docte : lecture seule, ne peut pas déclencher la génération
    if (isDocte && !isOwner && !isAdmin) {
      if (character.prophetie) {
        return new Response(JSON.stringify({ prophetie: character.prophetie }), {
          status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }
      return new Response(JSON.stringify({ error: 'Ce joueur n\'a pas encore révélé son Songe' }), {
        status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // Déjà générée → retourner sans rappeler l'IA
    if (character.prophetie) {
      return new Response(JSON.stringify({ prophetie: character.prophetie }), {
        status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    if (character.statut !== 'scelle' && character.statut !== 'scellé') {
      return new Response(JSON.stringify({ error: 'Le personnage doit être scellé' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    const apiKey = Deno.env.get('GEMINI_API_KEY')
    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'Clé Gemini manquante' }), {
        status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    const rangs = (character.competences_libres as Record<string, Record<string, number>>)?.rangs ?? {}
    const topComps = Object.entries(rangs)
      .filter(([, v]) => v > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([k, v]) => `${k} (rang ${v})`)
      .join(', ')

    const atoutsNoms = ((character.atouts as string[]) || []).slice(0, 4).join(', ')
    const profils = (character.profils as Record<string, Record<string, string>>) || {}
    const anciennete = typeof character.anciennete === 'object' && character.anciennete !== null
      ? `${(character.anciennete as Record<string, number>).min}–${(character.anciennete as Record<string, number>).max} ans`
      : String(character.anciennete || 'ancienne')

    const systemInstruction = `Tu es l'Oracle des Brumes de Paris, Belle Époque (1899). Tu génères le fragment d'un rêve cryptique que ${character.nom} a vécu lors de son Scellage — le moment solennel où sa nature féerique s'est figée pour toujours.

Ce rêve est raconté par le personnage en monologue intérieur, à la première personne, au présent. Il doit être :
- Onirique et sibyllin, jamais explicite sur l'avenir
- En français Belle Époque soutenu, légèrement poétique
- Composé de 5 à 6 phrases courtes, séparées par des points de suspension (…)
- Ancré dans la nature féerique, le profil et les atouts du personnage

Génère uniquement le texte du rêve, sans titre, sans guillemets, sans commentaire.`

    const contents = `Nature : ${character.type_fee}, ${anciennete} d'existence
Nom féerique : ${character.nom_feerique || 'inconnu'}
Profil majeur : ${profils.majeur?.nom ?? '—'} (trait : ${profils.majeur?.trait ?? '—'})
Profil mineur : ${profils.mineur?.nom ?? '—'}
Compétences principales : ${topComps || 'aucune'}
Atouts : ${atoutsNoms || 'aucun'}`

    const ai = new GoogleGenAI({ apiKey })
    const response = await ai.models.generateContent({
      model: MODEL,
      config: {
        systemInstruction,
        temperature: 0.9,
        maxOutputTokens: 300,
      },
      contents,
    })

    // response.text est undefined si Gemini bloque ou tronque la réponse
    const prophetie = response.text?.trim()
    if (!prophetie) {
      const detail = `Réponse vide — finishReason: ${response.candidates?.[0]?.finishReason ?? '—'}, blockReason: ${response.promptFeedback?.blockReason ?? '—'}`
      console.error('generate-prophetie:', detail)
      return new Response(JSON.stringify({ error: 'Génération échouée', detail }), {
        status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    await adminSupabase
      .from('characters')
      .update({ prophetie })
      .eq('id', characterId)

    return new Response(JSON.stringify({ prophetie }), {
      status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })

  } catch (error) {
    console.error('generate-prophetie error:', error)
    // detail : destiné au Bureau des Anomalies (via useProphetie), jamais affiché au joueur
    const detail = String((error as Error)?.message ?? error).slice(0, 500)
    return new Response(JSON.stringify({ error: 'Erreur interne', detail }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }
})
