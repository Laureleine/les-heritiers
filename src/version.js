// src/version.js

export const VERSION_HISTORY = [
  {
    version: "18.3.3 - \"L'Oreille de l'Oracle 🔮\"",
    date: "26 Décembre 2026",
    description: "Quand le Songe refuse de s'ouvrir, le Bureau des Anomalies en connaît désormais la vraie raison.",
    changes: [
      "🔮 **Songe du Scellage :** Il arrive, rarement, que le Songe ne s'ouvre pas. La cause exacte est maintenant transmise au Bureau des Anomalies, pour pouvoir y remédier. Si cela vous arrive, réessayez quelques instants plus tard.",
      "🧪 **725 Sentinelles — aucune régression.** 2 nouvelles sentinelles veillent sur le Songe.",
    ],
  },
  {
    version: "18.3.2 - \"La Page Retrouvée 📖\"",
    date: "25 Décembre 2026",
    description: "Après une mise à jour, une page devenue introuvable se recharge toute seule au lieu d'afficher « Perturbation du Tissu ».",
    changes: [
      "📖 **Fix — Page introuvable après une mise à jour :** Si le Grimoire était resté ouvert pendant une mise à jour, certaines pages refusaient de s'ouvrir et affichaient « Perturbation du Tissu ». Le Grimoire se recharge désormais tout seul.",
      "✉️ **Fix — Inscription non validée :** Se connecter avant d'avoir validé son adresse affichait un message en anglais. Il explique maintenant quoi faire : ouvrir le lien reçu par courriel, en pensant aux indésirables.",
      "🧪 **723 Sentinelles — aucune régression.** 6 nouvelles sentinelles veillent sur ces deux corrections.",
    ],
  },
  {
    version: "18.3.1 - \"Les Chercheurs de Minuit 🏅\"",
    date: "25 Décembre 2026",
    description: "La chasse aux douze surprises de Noël a désormais son classement, et une surprise attend les trois premiers.",
    changes: [
      "🏅 **Le classement des chercheurs :** Ouvrez l'horloge de Noël, en bas à gauche : vous y voyez votre place et celle des autres joueurs. Il suffit d'une surprise trouvée pour y entrer.",
      "⏳ **Départage :** À nombre égal de surprises, la meilleure place revient à qui les a trouvées en premier.",
      "🎁 **Un podium :** La fête s'achève le 6 janvier au soir. Les trois premiers recevront alors chacun une surprise bien à eux.",
      "🤫 **Toujours aucun indice :** Le classement montre combien de surprises chacun a trouvées, jamais lesquelles.",
      "🧪 **717 Sentinelles — aucune régression.** 13 nouvelles sentinelles veillent sur le classement et le podium.",
    ],
  },
  {
    version: "18.3.0 - \"Minuit, 1899 ❄️\"",
    date: "25 Décembre 2026",
    description: "Le Grimoire fête Noël 1899 : une vitre givrée à votre nom, trois scènes au hasard, et douze surprises cachées dans toute l'appli.",
    changes: [
      "❄️ **La vitre givrée :** Jusqu'au 6 janvier, le Grimoire s'ouvre derrière une vitre couverte de givre où s'écrit le nom de votre Héritier. Frottez-la du doigt ou de la souris pour découvrir ce qui se cache derrière. Pressé ? « Passer » ou la touche Échap.",
      "🎭 **Trois scènes en théâtre d'ombres :** Le Salon, La Nuit de neige et Le Noël des Fées, tirées au hasard à chaque ouverture, avec le nom et le portrait de votre personnage. Vos personnages passent à tour de rôle.",
      "🕛 **Les douze coups de minuit :** Douze surprises sont cachées dans les scènes et dans toute l'appli. L'horloge en bas à gauche compte vos trouvailles… et ne donne aucun indice.",
      "🎁 **Trois étrennes pour qui les trouve toutes :** Le titre exclusif « Minuit, 1899 », les dés « Givre et Or » et une carte de vœux au nom de votre Héritier, à télécharger. Elles restent à vous toute l'année.",
      "🤫 **Secrets bien gardés :** Le miroir des fées se trouble pour un Enfoui qui ne s'est pas encore révélé.",
      "⚙️ **À votre goût :** Le décor se coupe dans les Préférences (« Décor de Noël 1899 »). Si votre appareil réduit les animations, les scènes restent fixes.",
      "🗳️ **Bureau des Anomalies :** Tous les Héritiers peuvent voter sur les tickets qu'ils voient ; seuls les Gardiens déplacent les cartes.",
      "🧪 **704 Sentinelles — aucune régression.** 89 nouvelles sentinelles veillent sur Noël.",
    ],
  },
  {
    version: "18.2.3 - \"Le Parchemin Bien Relié 📜\"",
    date: "29 Novembre 2026",
    description: "La fiche PDF ne sort plus de pages blanches, ne coupe plus rien, et l'aperçu à l'écran est exactement ce qui sera imprimé.",
    changes: [
      "📄 **Fix — Pages blanches :** Les pages 2 et 4 de la fiche PDF sortaient vides. Chaque page était un peu plus haute que la feuille et débordait sur une feuille blanche. Corrigé.",
      "✂️ **Fix — Contenu coupé :** Sur les fiches bien remplies, le bas de la page 2 disparaissait (Contacts, Érudition & Langues, Familles, Titres & Statuts). Ce qui ne tient pas passe désormais sur une feuille suivante, avec le même parchemin.",
      "🪞 **Aperçu fidèle :** L'aperçu à l'écran montre exactement les feuilles qui seront imprimées : mêmes tailles, mêmes marges, même découpage.",
      "🖼️ **Mise en page :** Le cadre parchemin s'affiche en entier ; le nom passe sous le logo ; les portraits, désormais en médaillons ovales, et le type de fée se logent de part et d'autre du logo.",
      "📚 **Deux colonnes :** Métiers, Équipement, Contacts, Érudition et Familles se partagent deux colonnes, sur le PDF comme sur le Bilan. Une feuille de gagnée sur bien des fiches.",
      "🧪 **615 Sentinelles — aucune régression.** 3 nouvelles sentinelles veillent sur l'impression.",
    ],
  },
  {
    version: "18.2.2 - \"Les Brevets d'Invention 📜\"",
    date: "18 Novembre 2026",
    description: "Un Atout qui rapporte de la Fortune (comme les Brevets du Fouinard) la rapporte enfin, même acheté après le scellement.",
    changes: [
      "📜 **Fix — Fortune des Atouts :** Un Héritier scellé qui achetait avec ses XP un Atout apportant de la Fortune (ex. *Brevets* : +2) ne recevait pas ce bonus. La Fortune monte désormais aussitôt, et redescend si l'Atout est désappris.",
      "🛡️ **Socle protégé :** Ces rangs de Fortune offerts par l'Atout rejoignent le socle de la fiche : ils ne peuvent pas être revendus contre des XP. Même règle pour les Dons du Docte.",
      "🦔 **Fiches réparées :** Petrus, Antoine Destrel et Milo Branquy retrouvent la Fortune de leurs Brevets ; une ligne de correction figure dans leur Journal des Âmes.",
      "🧪 **612 Sentinelles — aucune régression.** 7 nouvelles sentinelles veillent sur les Brevets.",
    ],
  },
  {
    version: "18.2.1 - \"Les Comptes Justes 📕\"",
    date: "15 Novembre 2026",
    description: "Dans le Journal des Âmes, un rang perdu s'affiche enfin comme une perte, et non comme un gain.",
    changes: [
      "📕 **Fix — Journal des Âmes :** Les retraits (ajustement du Docte à la baisse, correction du socle, ruine) apparaissaient en vert avec la mention « Gratuit », et disparaissaient dans « Total des gains ». Ils s'affichent désormais en rouge, « ↓ Rang perdu » (ou « Rang perdu · +N XP rendus »), et ne sont jamais fondus dans les gains.",
      "🧾 **Journal :** les ajustements du Docte sont enregistrés comme retrait ou ajout, selon leur sens.",
      "🧪 **605 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "18.2.0 - \"Les Revers de Fortune ⚖️\"",
    date: "15 Novembre 2026",
    description: "Une fiche scellée n'est plus figée : le joueur peut corriger une erreur de création, et le Docte peut ajuster Fortune, caractéristiques et compétences au gré du récit.",
    changes: [
      "⚖️ **Ajustement du Docte :** Sur la fiche scellée d'un membre de son cercle, le Docte dispose d'un bouton « Ajustement » : Fortune, caractéristique, compétence ou compétence futile, à la hausse comme à la baisse, avec un motif obligatoire. Retrait en perte sèche ou remboursé, ajout offert ou payé avec l'XP du joueur.",
      "📜 **Le joueur est prévenu :** chaque ajustement apparaît dans le Journal des Âmes (« Ajustement du Docte : Fortune 6 → 4 — Krach de la Bourse ») et dans une fenêtre à sa prochaine connexion.",
      "🔓 **Corriger une erreur de création :** Sur sa fiche scellée, le joueur peut désormais descendre une valeur sous son niveau de création, après un avertissement et une confirmation. Le coût du rang lui est rendu en XP à réinvestir ailleurs.",
      "📏 **Les limites de création restent la règle :** jamais sous le minimum de l'espèce pour une caractéristique, jamais sous le score de base pour une compétence. Seule exception : la Fortune peut tomber sous le niveau assuré par le métier — une ruine véritable, signalée par un avertissement spécifique et non remboursée.",
      "🧪 **603 Sentinelles — aucune régression.** 18 nouvelles sentinelles veillent sur les revers de fortune.",
    ],
  },
  {
    version: "18.1.8 - \"L'Ascendance Retrouvée 🧬\"",
    date: "15 Novembre 2026",
    description: "L'espèce choisie pour l'Anomalie féérique est enfin bien enregistrée, et les Héritiers concernés sont invités à confirmer la leur.",
    changes: [
      "🧬 **Fix — Espèce de l'Anomalie féérique :** Quand le pouvoir choisi existe chez plusieurs espèces (ex. *Sens de la vérité* : Ange, Gnome, Golem), la fiche enregistrait la première espèce par ordre alphabétique au lieu de celle choisie. L'espèce est désormais enregistrée telle que vous l'avez sélectionnée.",
      "✨ **Confirmation demandée :** Les 7 personnages dont l'espèce d'Anomalie est peut-être erronée verront, à leur prochaine connexion, une fenêtre leur demandant de confirmer l'espèce d'origine de leur pouvoir.",
      "🦔 **Aristide Robelin :** espèce d'Anomalie corrigée en Gnome.",
      "🧪 **585 Sentinelles — aucune régression.** 6 nouvelles sentinelles veillent sur l'ascendance des Anomalies.",
    ],
  },
  {
    version: "18.1.7 - \"La Garde des Géants 🛡️\"",
    date: "14 Novembre 2026",
    description: "Les grandes fées démasquées ne perdent plus de points en Parade : seule l'Esquive est affectée par la taille.",
    changes: [
      "🛡️ **Fix — Parade démasquée :** Le modificateur de taille féérique s'appliquait à tort à la Parade démasquée (ex. −2 pour un Ogre, +1 pour une petite fée). Conformément aux règles, il ne modifie plus que l'Esquive.",
      "🗄️ **Sauvegarde :** La table d'avancement d'Anna Chronique est désormais incluse dans les sauvegardes.",
      "🧪 **579 Sentinelles — aucune régression.** 1 nouvelle sentinelle veille sur la Parade démasquée.",
    ],
  },
  {
    version: "18.1.6 - \"Le Courrier Classé 📬\"",
    date: "6 Novembre 2026",
    description: "Les demandes de réparation de journal déjà satisfaites se classent d'elles-mêmes : le compteur du bouton Communauté ne reste plus allumé sans raison.",
    changes: [
      "📬 **Fix — Badge Communauté fantôme :** Une demande de réparation dont le journal était déjà complet restait comptée dans le badge, mais était masquée dans l'onglet de réparation, donc impossible à clôturer. Ces demandes sont désormais clôturées automatiquement à l'ouverture de l'onglet Réparation des journaux.",
      "🧪 **578 Sentinelles — aucune régression.** 2 nouvelles sentinelles veillent sur le classement du courrier.",
    ],
  },
  {
    version: "18.1.5 - \"Les Présents Retrouvés ✦\"",
    date: "6 Novembre 2026",
    description: "Les objets et contacts offerts par un Docte via les Cartes Personnelles apparaissent enfin dans le Grimoire Personnel du personnage.",
    changes: [
      "✦ **Fix — Dons du Docte introuvables :** Les cartes acceptées depuis l'accueil n'étaient rattachées à aucun personnage, et restaient donc invisibles partout (objets, contacts, et aussi atouts). Elles sont désormais rattachées au personnage que le joueur a inscrit dans le Cercle du don.",
      "📖 **Grimoire Personnel :** Les contacts offerts s'affichent dans *Visages Rencontrés*, les objets dans *Trésors & Possessions*, marqués « ✦ Don du Docte ».",
      "🎁 **Rattrapage :** Les 55 dons déjà acceptés (Cercle GnomesGE) ont été rattachés à leurs personnages. Rien à refaire côté joueurs.",
      "🗄️ **Sauvegardes complètes :** La sauvegarde de la base couvre désormais toutes les tables (38 manquaient, dont les Cartes Personnelles), et signale toute table oubliée.",
      "🧪 **576 Sentinelles — aucune régression.** 8 nouvelles sentinelles veillent sur les dons du Docte.",
    ],
  },
  {
    version: "18.1.4 - \"Le Verrou du Cabinet 🔒\"",
    date: "4 Novembre 2026",
    description: "Les portes du cabinet du Docte sont désormais verrouillées : seuls les Héritiers concernés peuvent consulter les archives et les octrois de cartes.",
    changes: [
      "🔒 **Sécurité — Accès protégés (RLS) :** Quatre tables sensibles du cabinet (noms, profils de patient, pathologies, octrois de cartes personnelles) étaient accessibles sans restriction. Chaque Héritier ne voit plus que les entrées qui le concernent ou qu'il a lui-même soumises.",
      "🧪 **568 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "18.1.3 - \"Le Manoir des Tracas 🌿\"",
    date: "4 Novembre 2026",
    description: "Les Héritiers du manoir ont leurs propres soucis de campagne, et l'anomalie féérique révèle enfin tous les pouvoirs des phénix.",
    changes: [
      "🌿 **Nouvelle catégorie de tracas — Vie à la campagne :** Train manqué, chemin défoncé, renard au poulailler, pompe gelée, commérages du bourg, livreur qui refuse de monter. Six petits drames ruraux bien Belle Époque pour pimenter la vie au manoir.",
      "🔥 **Fix anomalie féérique — pouvoirs manquants :** Certains pouvoirs ne s'affichaient plus dans le catalogue de l'anomalie quand ils existaient dans plusieurs espèces (ex. « Souffle enflammé » chez le Phénix ET le Bai-She). La déduplication volait le pouvoir à l'espèce. Corrigé : chaque espèce conserve désormais ses propres pouvoirs dans le catalogue.",
      "🧪 **568 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "18.1.2 - \"Le Don Accompli 🎁\"",
    date: "4 Novembre 2026",
    description: "Les objets et contacts offerts par un Docte via les Cartes Personnelles apparaissent désormais dans la fiche du personnage après acceptation.",
    changes: [
      "🎁 **Fix — Cartes Personnelles (objets & contacts) :** Accepter un item de Vie Sociale donné par un Docte l'inscrit maintenant réellement dans la fiche du personnage. Auparavant, le grant était marqué « accepté » et les PP débités, mais l'objet ou le contact n'apparaissait jamais.",
      "🧪 **567 Sentinelles — aucune régression.** Mock Supabase mis à jour pour couvrir la pagination `.range()`.",
    ],
  },
  {
    version: "18.1.1 - \"La Boussole Retrouvée 🧭\"",
    date: "21 Octobre 2026",
    description: "Le fond de carte « Actuelle » est de nouveau visible — CARTO a rendu ses tuiles payantes, remplacé par OpenStreetMap.",
    changes: [
      "🗺️ **Fond de carte corrigé :** CARTO Positron affichait « API KEY REQUIRED » sur la Carte de Paris. Remplacé par OpenStreetMap, gratuit et sans clé.",
      "🧪 **567 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "18.1.0 - \"Le Grimoire du Docte 📚\"",
    date: "21 Octobre 2026",
    description: "Le Docte peut désormais ouvrir le Grimoire Personnel de ses joueurs depuis la fiche de consultation — et depuis cet espace intime, retirer les cartes distribuées ou les items de Vie Sociale acquis en erreur, avec proposition de remboursement en Points de Prestige.",
    changes: [
      "📚 **Accès au Grimoire depuis la fiche Docte :** Un bouton « Grimoire » apparaît désormais aux côtés de « Chroniques » quand le Docte consulte le personnage d'un de ses joueurs.",
      "✦ **Retrait de cartes distribuées :** Dans l'onglet « Cartes » du Grimoire (visible uniquement du Docte), il est possible de révoquer une carte personnelle accordée à tort — la carte revient dans le portefeuille du Docte pour redistribution.",
      "🏷️ **Retrait d'items de Vie Sociale :** Les possessions issues d'un achat Vie Sociale sont désormais identifiées par un badge dédié. Le Docte peut les retirer avec une proposition de remboursement des PP (activé par défaut).",
      "🔧 **Fix Edge Function cartes personnelles :** Les cartes de type « Item Social » pouvaient être envoyées au Conseil au lieu d'être appliquées directement — corrigé en production.",
      "🧹 **Nettoyage du bureau des réparations :** 22 demandes de reconstruction orphelines ont été archivées ; le badge « 22 » sur l'onglet Communauté a disparu.",
      "🧪 **567 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "18.0.1 - \"La Plume du Scribe 🖊️\"",
    date: "20 Octobre 2026",
    description: "Les messages d'erreur du Bureau des Anomalies affichent désormais le vrai contenu des erreurs au lieu de l'énigmatique « [object Object] ». Les Gardiens verront enfin ce qui se passe vraiment.",
    changes: [
      "🖊️ **Erreurs lisibles dans les logs :** Les objets d'erreur Supabase (et tout objet non-Error) sont désormais correctement sérialisés dans le Bureau des Anomalies — fini le mystérieux « [object Object] ».",
      "🧪 **567 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "18.0.0 - \"L'Atelier en Grande Tenue 🎨\"",
    date: "20 Octobre 2026",
    description: "L'Atelier revêt enfin la livrée officielle du Livre — ses polices, ses couleurs, son parchemin. De la page d'accueil à la fiche personnage, chaque recoin de l'application adopte la charte graphique Les Héritiers : encre et parchemin, garamonde et gismonde, ors et bordeaux de la Belle Époque.",
    changes: [
      "🎨 **Charte typographique officielle :** AG Garamond Pro pour les corps de texte, Gismonda pour les grands titres, Amarante pour les accents — les polices du Livre sur l'écran.",
      "🖼️ **Cadre parchemin (CadreParchemin) :** Chaque étape de création et la fiche personnage sont enchâssées dans un cadre aux textures parchemin, avec culs-de-lampe ornementaux en séparateurs de section.",
      "🎨 **Palette Belle Époque :** Refonte complète — or brûlé, encre de Chine, parchemin crème, bordeaux profond, vert forêt. Les 248 composants adoptent cette nouvelle gamme via le remappage Tailwind.",
      "🗂️ **TabBar et navigation aux couleurs LH :** Onglets, barres et boutons reprennent la teinte encre-or caractéristique.",
      "🧪 **567 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.25.0 - \"Le Songe du Docte 🔮\"",
    date: "28 Septembre 2026",
    description: "Trois corrections discrètes mais importantes : le Docte peut enfin consulter la Prophétie de ses joueurs sans en déclencher une nouvelle ; la page des Cercles ne plantait plus au chargement ; et les items de vie sociale s'enregistrent désormais correctement.",
    changes: [
      "🔮 **Prophétie accessible au Docte :** Sur la fiche d'un joueur de sa Table, le Docte peut désormais lire le Songe déjà révélé. Il ne peut pas en déclencher un nouveau — ce privilège reste celui du joueur.",
      "⚙️ **Correction page Cercles :** Une erreur d'initialisation (« Cannot access W before initialization ») empêchait la page /cercles de s'afficher après la v17.24.0. Corrigée.",
      "🗂️ **Correction catégorie vide sur les items sociaux :** La création d'un item de vie sociale échouait silencieusement si la catégorie n'était pas renseignée. Le champ est désormais correctement initialisé.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.24.0 - \"La Révocation du Cercle 📜\"",
    date: "27 Septembre 2026",
    description: "Le Docte peut désormais exclure un joueur de sa Table. Un bouton discret apparaît sur chaque carte de membre — une confirmation, et le joueur reçoit une missive privée via le Télégraphe l'informant de son congé.",
    changes: [
      "📜 **Exclure un joueur de la Table :** Sur les cartes membres (onglet La Table), le Docte dispose d'un bouton «Exclure» (icône UserX) à côté de «Consulter». Un dialog de confirmation précise le nom du joueur et annonce l'envoi d'une missive. L'action supprime l'entrée dans le Cercle et envoie automatiquement un message dans le canal Télégraphe privé entre le Docte et le joueur exclu.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.23.0 - \"Le Scribe des Anomalies 🚨\"",
    date: "26 Août 2026",
    description: "Les Gardiens disposent désormais d'un bouton pour copier d'un clic toutes les informations d'un ticket escaladé. Côté archives, une protection empêche les tickets bloqués d'être appliqués deux fois par erreur — et les messages d'erreur sont désormais rédigés en bon français à la place du jargon SQL brut.",
    changes: [
      "🚨 **Bouton « Copier pour Claude » sur les escalades :** Dans l'onglet Escalades du tableau d'administration, chaque ticket en erreur affiche un bouton discret. Un clic copie dans le presse-papier toutes les informations utiles (cible, table, auteur, justification, erreur, delta complet) — prêt à coller dans le chat pour un diagnostic immédiat.",
      "🛡️ **Protection anti-doublon sur les créations :** L'incantation d'application vérifie désormais si l'entrée existe déjà avant toute insertion. Si oui, elle met à jour au lieu de planter. Si un nom identique existe sous un identifiant différent, un message explicite remplace l'erreur SQL brute.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.22.0 - \"Le Miroir de l'Expérience ✦\"",
    date: "24 Août 2026",
    description: "Les cartes des personnages dans le Cercle affichent désormais les XP disponibles et les XP totaux de chaque Héritier. D'un coup d'œil, le Docte embrasse l'état de toute sa table — et chaque joueur connaît sa propre réserve sans quitter la vue du cercle.",
    changes: [
      "✦ **XP sur les cartes du Cercle :** Chaque carte de personnage affiche un badge « X / Y XP » (disponibles / acquis). Le badge vire au rouge si le personnage est en dette d'XP. Le Docte voit les XP de tous ses membres ; un joueur ne voit que les siens.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.21.0 - \"Le Fil du Réseau 🌐\"",
    date: "12 Août 2026",
    description: "L'Atelier cesse de croire sur parole le navigateur quand il prétend être hors ligne. Désormais, il vérifie lui-même par un petit coup de sonde discret — et si la connexion répond, la bannière ambrée disparaît d'elle-même, toutes les trente secondes au plus.",
    changes: [
      "🌐 **Détection hors ligne corrigée :** La bannière « Hors ligne » pouvait s'afficher à tort même avec une connexion active, à cause d'un signal trompeur du navigateur (ad-bloqueurs, proxy, VPN, chargement depuis le cache). L'Atelier envoie désormais une vérification HTTP réelle vers les archives à chaque chargement et toutes les 30 secondes.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.20.0 - \"La Règle du Sang 🩸\"",
    date: "26 Juillet 2026",
    description: "La fiche parchemin affiche désormais une règle graduée colorée pour les seuils de Points de Vie. D'un coup d'œil, on voit où se situent les zones de danger — et les chiffres exacts propres à chaque personnage y sont inscrits.",
    changes: [
      "🩸 **Barre de seuils PV (Fiche Parchemin) :** La ligne de texte « Malus -1 en dessous de X · Malus -2… » est remplacée par une règle colorée proportionnelle : vert (pleine forme), ambre (Malus -1), rouge (Malus -2), bordeaux (Moribonde).",
      "🔢 **Chiffres personnalisés :** Les valeurs exactes — PV Max, seuil Malus -1, 5, 0 et -5 — sont affichées au-dessus de chaque frontière dans la couleur de la zone correspondante.",
      "⚔️ **Variante démasquée :** Si le personnage a des PV démasqués différents, une seconde barre s'affiche automatiquement dessous.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.19.0 - \"Le Parchemin Révélé 📜\"",
    date: "25 Juillet 2026",
    description: "La fiche parchemin distingue désormais les pouvoirs Masqués des pouvoirs Démasqués. Chaque groupe affiche le bon nombre de cases à cocher : autant que le Masque du personnage pour les pouvoirs utilisables sous apparence humaine, autant que sa Féérie pour ceux qui exigent la forme féérique.",
    changes: [
      "📜 **Séparation Masqués / Démasqués (Fiche Parchemin) :** Les pouvoirs maîtrisés sont maintenant présentés en deux groupes distincts — *Masqués* (utilisables sous apparence humaine) et *Démasqués* (forme féérique requise).",
      "□ **Cases adaptées au personnage :** Les pouvoirs Masqués affichent autant de cases □ que la valeur de Masque du personnage ; les pouvoirs Démasqués autant que sa Féérie. Fini les cinq cases fixes pour tout le monde.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.18.0 - \"La Plume et la Branche 🌿\"",
    date: "25 Juillet 2026",
    description: "Les outils de veille des Gardiennes gagnent en confort : les anomalies actives sont désormais visibles d'emblée, \"Tout copier\" les archive en un clic, et \"Tout résoudre\" les clôt d'une seule pression. Dans les Cercles, le tableau des compétences s'allonge pour accueillir six membres côte à côte. Et du côté des pratiques magiques, le Souffle retrouve sa cohérence : les branches Combat, Mouvement et Esprit ont chacune leurs prérequis indépendants — maîtriser l'Esprit n'ouvre plus par erreur la voie du Combat.",
    changes: [
      "📋 **Bureau des Anomalies (Admin) — filtre Actifs par défaut :** En arrivant dans l'onglet, seules les anomalies non archivées sont visibles — plus de liste encombrée d'archives anciennes.",
      "📋 **Tout copier (archive d'office) :** Le bouton copie toutes les anomalies visibles dans le presse-papier et les archive automatiquement — une seule action pour transmettre et clôturer.",
      "✅ **Tout résoudre :** Un bouton marque d'un coup toutes les anomalies actives comme résolues.",
      "📊 **Tableau des Compétences (Cercle) — six colonnes :** Les colonnes membres ont été resserrées (noms sur deux lignes, spécialités plus petites) pour afficher six personnages côte à côte sans défilement horizontal.",
      "🌿 **Fix Souffle — prérequis par branche :** Les trois branches du Souffle (Combat, Mouvement, Esprit) vérifient désormais leurs prérequis indépendamment. Il faut deux sorts Novice du Souffle du Combat pour progresser vers l'Adepte du Combat — et non deux sorts de n'importe quelle branche. L'affichage groupe les sorts par branche.",
      "🔧 **Transactions XP négatives autorisées :** La contrainte de base interdisant les valeurs négatives dans le journal d'XP a été supprimée. Les corrections et remboursements (valeurs négatives) s'enregistrent désormais sans erreur.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.17.0 - \"Le Songe du Scellage ✨\"",
    date: "23 Juillet 2026",
    description: "Au moment du Scellage — ou à tout moment sur la fiche d'un personnage scellé — une cinématique se déclenche : l'écran s'assombrit, Pixie traverse dans un vol de particules dorées, des notes de cloches résonnent, et un rêve cryptique apparaît lettre par lettre. Ce songe, unique et irrépétable, est généré par l'Oracle des Brumes à partir de la nature, du profil et des atouts du personnage. Il est conservé à vie et peut être revu à volonté.",
    changes: [
      "✨ **Le Songe du Scellage :** Au moment du Scellage, une cinématique théâtrale se déclenche — fondu au noir, Pixie qui traverse avec sa traînée d'étoiles, cloches féeriques, texte onirique qui s'écrit lettre par lettre.",
      "🔮 **Rêve cryptique généré par l'IA :** Le songe est un monologue intérieur en français Belle Époque, ancré dans la nature féerique, le profil et les atouts du personnage. Unique, jamais répété, jamais régénéré.",
      "📜 **Conservé à vie sur la fiche :** La prophétie est stockée définitivement et affichée sur la fiche du personnage, visible par le joueur, le Docte et les Gardiens.",
      "🔁 **Relecture à volonté :** Le bouton « Revoir le Songe » rejoue la cinématique complète sans rappeler l'IA.",
      "⏳ **Rétroactif :** Les personnages déjà scellés peuvent révéler leur songe depuis leur fiche — il n'est jamais trop tard.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.16.0 - \"La Forteresse Invisible 🔐\"",
    date: "23 Juillet 2026",
    description: "Un audit complet de sécurité a été mené et ses conclusions appliquées : plusieurs failles permettant à un utilisateur de s'octroyer des droits supérieurs ou de modifier des données protégées ont été fermées. Le tableau des compétences du Cercle affiche désormais les spécialités innées liées au type de fée de chaque membre.",
    changes: [
      "🧿 **Spécialisations innées (Cercle — Tableau Compétences) :** Le tableau affiche maintenant les spécialités liées au type de fée de chaque membre — les dons propres à leur nature féérique, pas seulement ceux acquis en jeu.",
      "🔐 **Sécurité — Escalade de rôle impossible :** Tout utilisateur connecté pouvait se promouvoir Gardien ou Super-Admin via une faille dans la base de données. Corrigé (RLS `profiles` — `WITH CHECK` sur la colonne `role`).",
      "🔐 **Sécurité — Encyclopédie verrouillée :** Une porte dérobée permettait à n'importe quel Héritier connecté de déclencher des modifications arbitraires sur toute la base, via la fonction d'application des changements. Fermée (vérification de rôle côté serveur).",
      "🔐 **Sécurité — Demandes de changement confidentielles :** Les propositions de modification encyclopédique sont désormais visibles uniquement par leur auteur et les Gardiens (auparavant accessibles à tous les connectés).",
      "🔐 **Sécurité — Mode débogage restreint :** Le mode débogage forcé (`FORCE_DEBUG`) ne peut plus être activé en production depuis la console du navigateur.",
      "🔐 **Sécurité — Corrections supplémentaires :** Types MIME limités pour les captures de bugs (images uniquement, 5 MiB max), en-têtes HTTP de sécurité ajoutés (X-Frame-Options, X-Content-Type-Options…), ancienne clé Supabase purgée de l'historique git, CORS des Edge Functions paramétrable.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.15.1 - \"Le Relevé des Talents 📋\"",
    date: "23 Juillet 2026",
    description: "Correction du tableau des compétences dans les Cercles : les rangs affichés sont maintenant les rangs réels (bonus de profil, de prédilection et d'atouts inclus), et toutes les spécialités apparaissent.",
    changes: [
      "🐛 **Fix — Tableau Compétences (Cercle) :** Les rangs affichaient les rangs investis bruts au lieu des rangs totaux (bonus profil, prédilection, atouts non comptés). Corrigé.",
      "🐛 **Fix — Tableau Compétences (Cercle) :** Seules les spécialités choisies par le joueur apparaissaient. Les spécialités gratuites (profil, atout) et la spécialité de métier sont désormais incluses.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.15.0 - \"Le Relevé des Talents 📋\"",
    date: "23 Juillet 2026",
    description: "Le Docte peut désormais consulter d'un coup d'œil les compétences de tous les membres de son Cercle, côte à côte dans un tableau croisé. Utiles et Futiles, rangs et spécialités — tout y est. Le panneau de distribution d'XP se replie maintenant proprement pour laisser de la place. Et quelques étiquettes malencontreuses qui affichaient des codes cryptiques au lieu des noms d'Atouts ont été corrigées discrètement.",
    changes: [
      "📋 **Onglet Compétences (Cercle — Docte) :** Nouveau tableau croisé visible uniquement par le Docte : une ligne par compétence, une colonne par membre, avec les rangs et les spécialités acquises. Compétences utiles et futiles présentées séparément.",
      "🎁 **Accordéon XP (Cercle) :** Le panneau « Distribuer des Points d'Expérience » est désormais replié par défaut et s'ouvre au clic sur son en-tête.",
      "🐛 **Fix — registre XP :** Des UUIDs bruts s'affichaient à la place des noms d'Atouts dans le journal de certains personnages (ex. « Acquisition : Atout 067035cc-... »). Corrigé dans le code et en base pour les 16 personnages concernés.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.14.1 - \"Le Plan Bienveillant 🗺️\"",
    date: "22 Juillet 2026",
    description: "La Carte de Paris s'est faite plus accueillante. Les épingles murmurent désormais leur nom au simple passage de la souris — plus besoin de cliquer pour savoir où l'on est. Et quand on trace un itinéraire, la carte accroche d'elle-même le point le plus proche : un léger écart de clic n'éloigne plus du chemin voulu. Les noms du départ et de l'arrivée apparaissent dans le panneau dès qu'ils sont posés.",
    changes: [
      "🗺️ **Tooltip au survol des épingles :** Passer la souris sur un marqueur affiche maintenant son nom, sans avoir à cliquer.",
      "🧲 **Snap d'itinéraire :** En mode Itinéraire, un clic dans un rayon de 80 mètres autour d'un marqueur accroche automatiquement sur ce marqueur — coordonnées exactes garanties.",
      "📍 **Noms des points de trajet :** Le panneau latéral affiche les noms 🟢 Départ et 🔴 Arrivée dès qu'ils sont choisis, à la place des instructions génériques.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.14.0 - \"L'Âme de Pixie ✨\"",
    date: "20 Juillet 2026",
    description: "La petite fée n'est plus une simple boîte à conseils — elle a désormais un tempérament, une mémoire des rencontres, et une vie intérieure. Elle peut être espiègle, pensive, débordante d'entrain ou à moitié endormie selon l'heure et son humeur du moment. Elle se souvient combien de fois vous vous êtes croisés. Et si vous restez trop longtemps sans l'attraper... elle vous parlera toute seule.",
    changes: [
      "✨ **Humeurs de Pixie :** Quatre tempéraments (espiègle, pensive, excitée, somnolente), tirés au sort à l'ouverture et renouvelés toutes les 20 minutes. Chaque humeur dispose de 6 répliques propres, injectées dans ses conseils.",
      "✨ **Cycle jour/nuit :** Pixie adapte son ton à l'heure de la journée — légère et moqueuse le matin, contemplative en soirée, mystérieuse en pleine nuit.",
      "✨ **Mémoire des sessions :** Elle se souvient que c'est votre 2e, 5e, 10e, 25e ou 50e rencontre, et le marque d'une réplique unique.",
      "✨ **Monologues spontanés :** Après 3 à 5 minutes de silence du joueur, Pixie prend la parole d'elle-même — sans attendre un clic.",
      "✨ **Nouvelles réactions lore :** Elle commente les pratiques magiques actives, le Druidisme acquis à la création, l'XP à sec, et le scellage du Puits des Âmes.",
      "✨ **Enrichissement des répliques :** +3 répliques sur six étapes de création, portant la bibliothèque à plus de 200 phrases distinctes.",
      "🐛 **Fix animation — pointe de bulle :** La pointe colorée de la bulle ne s'affichait pas correctement (tableau CSS mal converti en string).",
      "🐛 **Fix animation — transition :** La transition `all` animait trop d'éléments (couleurs, opacité) ; limitée à `left`, `top`, `opacity`.",
      "🐛 **Fix animation — téléportation :** Un délai de 300 ms évite le saut brusque de position après la fermeture de bulle.",
      "🐛 **Fix position — fenêtre redimensionnée :** Pixie se recadre maintenant si la fenêtre est réduite.",
      "✨ **Améliorations visuelles :** Oscillation douce au repos, ailes ralentissant en parole, inclinaison du corps selon la direction du vol, glow adaptatif selon l'humeur, fadeIn à l'entrée.",
      "✨ **Ping Forge — polling :** La vérification des bugs résolus ne se fait plus une seule fois au démarrage, mais toutes les 5 minutes.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.13.2 - \"L'Art d'Oublier ✦\"",
    date: "20 Juillet 2026",
    description: "Une pratique magique apprise trop vite peut désormais être abandonnée. Si un Héritier a débloqué une voie par erreur — sans y avoir encore investi de rang ni appris de sort — il peut la délaisser et récupérer les XP dépensés, comme si la tentation n'avait jamais eu lieu.",
    changes: [
      "🐛 **Fix Pratiques Magiques — impossible de revenir en arrière :** Une pratique débloquée avec 5 XP en mode Évolution était définitive, sans aucun moyen de l'annuler. Un bouton discret « × » apparaît désormais à côté de chaque pratique active (sauf le Druidisme acquis à la création, dont le coût en PP n'est pas remboursable). Un clic rembourse les 5 XP et retire la voie — à condition de n'avoir ni rang investi ni sort payant déjà appris.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.13.1 - \"Le Don Bien Adressé 📜\"",
    date: "20 Juillet 2026",
    description: "Un Don du Docte ne se partage pas entre tous vos personnages. Une correction veille désormais à ce que chaque carte distribuée par un Docte reste attachée au seul personnage qui la reçut — et ne s'égare plus dans la corbeille de courrier de toute la maison.",
    changes: [
      "🐛 **Fix Dons du Docte — visibilité par personnage :** Un Don du Docte accepté apparaissait comme disponible pour tous les personnages d'un même compte. Cause : la table `personal_card_grants` ne liait les dons qu'à l'utilisateur, sans distinction de personnage. Migration ajoutant une colonne `character_id`, filtrage côté hook (`usePersonalCards`), et enregistrement du personnage actif à l'acceptation.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.13.0 - \"Le Bureau des Anomalies 🔴\"",
    date: "20 Juillet 2026",
    description: "Les erreurs ne disparaissent plus dans le silence. Un nouveau système de surveillance veille désormais en permanence sur l'application : chaque anomalie — crash visible ou erreur silencieuse — est capturée, dédupliquée et consignée dans un registre accessible aux Gardiennes. Une salle secrète du tableau de bord leur permet de tout consulter, de copier les rapports pour les transmettre, et de marquer les incidents comme résolus. Et si l'application venait à s'effondrer, un écran féerique accueille l'Héritier le temps que les Fées des Rouages remettent les fils en place.",
    changes: [
      "✨ **Bureau des Anomalies (Admin) :** Nouvel onglet dans le tableau de bord des Gardiennes. Chaque erreur y est listée avec son type, son message, sa stack trace, le contexte du personnage actif, le nombre d'occurrences et un horodatage. Filtre par statut : Nouveau / Transmis / Résolu.",
      "✨ **Bouton « Copier pour Claude » :** Un clic copie un rapport complet dans le presse-papier et marque l'anomalie comme transmise — avec l'heure exacte de transmission.",
      "✨ **Déduplication automatique :** Deux occurrences identiques ne créent qu'une seule entrée en base, avec un compteur d'occurrences mis à jour à chaque nouvelle apparition.",
      "✨ **Surveillance permanente :** `console.error`, `console.warn`, les erreurs JS non rattrapées et les promesses rejetées sont toutes interceptées silencieusement dès le démarrage.",
      "✨ **Auto-recovery sur crash React :** Si un composant s'effondre, l'application tente un remontage automatique après 1 s. En cas d'échec, un écran lore Belle Époque s'affiche avec un bouton de rechargement.",
      "✨ **Contexte enrichi :** Chaque log capture la route courante, le personnage actif (id, nom, type, statut, XP) et l'agent navigateur — pour des enquêtes précises.",
      "🐛 **Fix persistance atoutsPerso :** Le champ `atoutsPerso` (Dons du Docte acquis) n'était pas inclus dans la sauvegarde Supabase. Les atouts personnels survivent désormais aux rechargements de page.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.12.5 - \"L'Atelier Libre ✦\"",
    date: "19 Juillet 2026",
    description: "Les créations personnelles n'ont plus besoin d'attendre la bénédiction des Gardiens. Désormais, toute modification apportée à sa propre Carte Personnelle s'applique instantanément, sans passer par la file de validation. La création reste personnelle tant que son autrice le souhaite ; seule la promotion en carte communautaire ou officielle requiert encore l'aval du Conseil.",
    changes: [
      "✨ **Cartes Personnelles — édition directe :** Les modifications d'une Carte Personnelle (dont on est le créateur) contournent désormais la file `data_change_requests`. Elles transitent par un RPC sécurisé (`upsert_personal_fairy_asset`) qui vérifie la propriété côté serveur.",
      "✨ **Cartes Personnelles — suppression par le créateur :** Un bouton « Supprimer ma création » apparaît sur les cartes dont on est l'autrice, tant qu'elles ne sont pas possédées par un personnage ni partagées. La suppression passe par un RPC dédié (`delete_personal_fairy_asset`) avec les mêmes vérifications.",
      "✨ **Promotion préservée :** Dès lors qu'une modification vise à rendre la carte communautaire ou officielle, ou à la rattacher à une espèce, le flux de validation Gardien s'applique normalement.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.12.4 - \"L'Art de la Forge Juste ⚙️\"",
    date: "18 Juillet 2026",
    description: "Trois corrections dans les entrailles du Grimoire : le bouton Contacter désormais visible dans le Bureau des Anomalies, les versions figées remplacées par la version réelle du jeu dans les formulaires de signalement, et deux bugs dans le moteur de l'Encyclopédie qui effaçaient silencieusement les règles techniques des cartes communautaires.",
    changes: [
      "🐛 **Fix Bouton Contacter invisible (BureauAnomalies) :** Le bouton « Contacter » n'apparaissait pas pour les Gardiens sur les signalements d'anomalies. Cause : le hook de contexte utilisé ne donnait pas accès au profil utilisateur, rendant la vérification admin toujours fausse. Corrigé.",
      "🐛 **Fix Bouton Contacter absent (ValidationsPendantes, Registre de la Forge) :** La fonctionnalité de contact direct depuis le tableau de validation et le Registre était manquante ou silencieuse. Les trois espaces ouvrent maintenant le Télégraphe directement sur le joueur concerné.",
      "🐛 **Fix version figée dans les formulaires de signalement :** Les formulaires WidgetAnomalie et BureauAnomalies affichaient des versions codées en dur ('15.4.0', '17.10.1'). Ils lisent désormais la version réelle du build.",
      "🐛 **Fix moteur Encyclopédie — effets_techniques écrasés :** Sauvegarder une fiche sans avoir compilé les briques du BonusBuilder effaçait silencieusement les règles techniques existantes. Le moteur préserve désormais la valeur en base si aucune nouvelle règle n'a été compilée.",
      "🐛 **Fix moteur Encyclopédie — faux diff sur description vide :** Une description `null` générait un diff inutile à chaque sauvegarde (`null ≠ ''`). Normalisé des deux côtés.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.12.3 - \"La Voie du Grand Maître ✦\"",
    date: "18 Juillet 2026",
    description: "Le rang 7 — Grand Maître — était inaccessible dans les disciplines magiques, même avec les XP requis. Le bouton restait grisé faute de reconnaissance : les magies n'étaient pas traitées comme des compétences de prédilection. La voie est désormais ouverte jusqu'au sommet.",
    changes: [
      "🐛 **Fix Grand Maître impossible (bug Bloquant v15.4.0) :** Les magies (Druidisme, Faëomancie, Sorcellerie…) avaient un plafond de rang 6 au lieu de 7, car elles n'apparaissaient jamais dans les prédilections de l'espèce. Désormais, toute magie active est reconnue comme atteignable au rang 7.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.12.2 - \"La Forge Bien Nommée 🔨\"",
    date: "18 Juillet 2026",
    description: "Deux petites corrections qui font leur effet : la modale de l'Encyclopédie ne s'ouvrait plus — une page blanche avait pris sa place depuis l'arrivée des Cartes Personnelles. Elle est de retour. Et les boutons de forge ont reçu des étiquettes précises et des couleurs propres à chaque discipline : indigo pour le féérique, émeraude pour le social, bleu pour les spécialités, violet pour les Figures, ambre pour les Espèces.",
    changes: [
      "🐛 **Fix page blanche — Encyclopédie :** Le bouton « Forger » ouvrait une page vide depuis v17.12.0. Cause : la variable `isPersonal` référençait `proposal` avant que le `useState` ne l'ait déclaré (temporal dead zone). Corrigé en déplaçant la déclaration après l'état.",
      "🎨 **Boutons de forge colorés et renommés :** Chaque onglet de l'Encyclopédie dispose désormais d'un bouton libellé selon la discipline (Forger une Capacité, Forger un Atout, Forger un Item…) et coloré en cohérence avec les étapes de la création de personnage.",
      "✨ **Forger une Spécialité :** Le bouton manquait sur l'onglet Spécialités — il y est maintenant, en bleu.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.12.1 - \"Le Prix du Don ✦\"",
    date: "18 Juillet 2026",
    description: "Quand un Héritier accepte un Don du Docte, le prix s'acquitte désormais pour de vrai : les XP sont retranchés du journal de dépenses, la Fortune est diminuée du rang convenu, et les PP sont inscrits dans le registre des Cartes Personnelles. Rien ne vient plus gratis sous le soleil de la Belle Époque.",
    changes: [
      "💸 **Application des coûts à l'acceptation :** Accepter un Don du Docte débite maintenant le personnage — XP déduits du journal (transaction DEPENSE), Fortune diminuée du rang indiqué, PP comptabilisés dans le registre des Cartes Personnelles.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.12.0 - \"Les Largesses du Docte ✦\"",
    date: "18 Juillet 2026",
    description: "Les Doctes des Cercles peuvent désormais forger des Cartes Personnelles — atouts, pouvoirs, capacités ou items de vie sociale — et les offrir à leurs membres comme autant de dons féeriques. Chaque distribution arrive sous la forme d'une enveloppe mystérieuse : le joueur reçoit une alerte, peut accepter ou refuser le présent, et choisit si les effets lui sont révélés d'emblée ou seulement après qu'il a tendu la main. Les cartes acceptées s'affichent en violet ✦ dans les étapes de la fiche et sur le parchemin de synthèse.",
    changes: [
      "✦ **Cartes Personnelles (Encyclopédie) :** Un Docte peut désormais créer une carte encyclopédique marquée ✦ Personnel — atout, pouvoir, capacité ou item de vie sociale — réservée aux membres de son Cercle. Elle se forge comme toute entrée, mais n'entre pas dans le flux des validations communautaires.",
      "📦 **Distribution depuis le Cercle :** Depuis l'onglet ✦ Cartes Perso (visible du seul Docte), il peut distribuer chaque carte à un ou plusieurs membres, en précisant un coût optionnel (XP, Fortune, PP par profil) et en choisissant si les effets restent voilés jusqu'à l'acceptation.",
      "🎁 **Alerte et acceptation (joueur) :** À chaque session, si des dons sont en attente, un popup violet s'ouvre pour présenter l'offre — carte par carte. Le joueur accepte ou décline ; le Docte reçoit une notification dans son Télégraphe.",
      "🗂️ **Badge ✦ partout :** Les cartes personnelles arborent un badge violet ✦ Personnel dans l'Encyclopédie, un badge ✦ Don du Docte dans les sélecteurs d'atouts et de pouvoirs, et apparaissent en violet sur la Fiche Parchemin.",
      "🏛️ **Vie Sociale :** Les social_items personnels offerts sont listés dans la colonne Inventaire. Leurs PP sont comptabilisés séparément dans le budget, sans interférer avec le catalogue communautaire.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.11.3 - \"Les Gardiens Éveillés 🛡️\"",
    date: "18 Juillet 2026",
    description: "Les Gardiens du Savoir disposent désormais de nouveaux outils pour veiller sur la communauté : un signal lumineux les prévient dès qu'une proposition attend leur jugement, ils peuvent contacter directement un Héritier depuis la carte de son signalement ou de son idée, et les métriques des outils affichent enfin les pseudos plutôt que les adresses techniques. Un correctif silencieux règle également une erreur de cache sur les capacités féeriques.",
    changes: [
      "🛡️ **Alerte validations :** À chaque nouvelle session, les Gardiens voient un popup s'ils ont des propositions en attente — avec accès direct au Bureau des Validations ou option de remettre à plus tard.",
      "💬 **Bouton Contacter :** Les Gardiens peuvent désormais ouvrir un ticket Télégraphe directement depuis la carte d'un signalement (Bureau des Anomalies) ou d'une proposition (Validations Pendantes) pour contacter l'Héritier concerné.",
      "👤 **Métriques — pseudos :** Les métriques d'usage des outils affichent le pseudo des Héritiers au lieu de leur adresse de courrier.",
      "🔧 **Fix capacités féeriques :** La sauvegarde d'une capacité depuis l'Encyclopédie déclenchait une erreur de cache Supabase. La colonne manquante a été ajoutée à la table.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.11.2 - \"Le Pont Réparé 🌉\"",
    date: "17 Juillet 2026",
    description: "Un défaut invisible dans les fondations du mode hors ligne provoquait un effondrement silencieux au démarrage de l'Atelier — l'application ne s'initialisait plus correctement en ligne. La cause : une incompatibilité entre la couche de cache offline et la version récente de la bibliothèque Supabase. Le pont entre l'Atelier et le Nuage est désormais solidement réparé.",
    changes: [
      "🌉 **Démarrage corrigé :** L'application ne plantait plus silencieusement au chargement en mode connecté. L'erreur provenait d'un appel `.bind()` sur une méthode absente dans la nouvelle version de postgrest-js (v2).",
      "🔧 **Cache GAME_DATA préservé :** La logique de mise en cache des données encyclopédiques (types de fées, compétences, sorts…) pour le mode hors ligne fonctionne à nouveau correctement.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.11.1 - \"Le Sceau du Docte 🔏\"",
    date: "17 Juillet 2026",
    description: "Un verrou féérique vient d'être posé sur les registres d'expérience : seul le Docte du Cercle — gardien et maître du jeu — peut désormais octroyer des points d'expérience lors de la création ou de la modification d'une session. Les membres du Cercle continuent de rédiger leurs chroniques de parties, mais la plume dorée qui distribue les XP n'appartient qu'au Docte.",
    changes: [
      "🔏 **XP réservés au Docte :** Le formulaire de session masque la section « Points d'expérience » pour les membres ordinaires du Cercle. Seul le Docte voit les contrôles d'attribution, le compteur d'XP et les options de distribution.",
      "🛡️ **Garde défensive :** Même en cas de contournement de l'interface, les champs XP sont neutralisés côté client avant soumission si l'utilisateur n'est pas le Docte.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.11.0 - \"Le Grimoire Voyageur 🧳✨\"",
    date: "17 Juillet 2026",
    description: "L'Atelier ouvre ses portes même quand le réseau se ferme. Grâce à un cache secret tissé dans les profondeurs de votre navigateur, les fiches personnage, l'encyclopédie, le Grimoire, la carte, les chroniques et les sessions restent accessibles sans connexion. Les notes écrites hors ligne sont prudemment mises en attente et rejoignent Supabase dès que le réseau revient. Une bannière discrète signale l'état du lien — ambre quand vous voyagez seul, verte quand le pont se reconstruit.",
    changes: [
      "🧳 **Mode hors ligne :** L'application fonctionne sans connexion dès qu'elle a été visitée une fois en ligne. Les données de jeu (encyclopédie, badges, sorts, types de fées), les fiches personnage, le Grimoire, la carte, les chroniques et les sessions sont servis depuis le cache local.",
      "📝 **File d'attente des mutations :** Les notes du Grimoire ajoutées ou modifiées hors ligne sont enregistrées dans une file secrète et soumises automatiquement à Supabase au retour en ligne. Trois tentatives maximum — les échecs sont signalés avec un bouton « Réessayer ».",
      "🔔 **Bannière d'état réseau :** Quatre états distincts — ambre (hors ligne), bleu avec roue tournante (synchronisation en cours), rouge avec bouton Réessayer (erreurs), vert 3 secondes (synchronisation réussie).",
      "🚪 **Écran première visite hors ligne :** Si vous n'avez jamais visité l'Atelier en ligne sur cet appareil, un écran patiemment orné vous invite à vous connecter une première fois pour ouvrir le Grimoire.",
      "🔄 **Mise à jour automatique :** Quand une nouvelle version de l'Atelier est disponible, une notification discrète vous invite à recharger la page.",
      "🧪 **566 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.10.1 - \"Les Trois Réparations 🔧\"",
    date: "17 Juillet 2026",
    description: "Trois anomalies silencieuses corrigées : le lanceur de dés 3D tenait mal ses promesses en navigation privée et ignorait les thèmes sang et améthyste ; la création de compétences futiles depuis l'encyclopédie échouait sans bruit ; et le contact e-mail dans le Bureau des Anomalies n'apparaissait jamais faute de données dans la bonne table.",
    changes: [
      "🎲 **Lanceur de dés — thèmes et navigation privée :** Les thèmes Sang et Améthyste référençaient des fichiers d'assets inexistants (rust/purple) ; ils utilisent maintenant le thème default avec une couleur personnalisée. En navigation privée, la création du moteur physique échouait sans filet — un .catch() assure désormais le repli silencieux sur le mode 2D.",
      "📚 **Encyclopédie — création de futiles :** Le formulaire de création de compétences futiles (BonusBuilder) passait un objet `{ nom, description }` à une fonction attendant deux arguments positionnels `(name, description)`. L'insert Supabase recevait \"[object Object]\" et rejetait en silence.",
      "📬 **Bureau des Anomalies — email du rapporteur :** Le lien de contact n'apparaissait jamais car la colonne email n'existe pas dans la table profiles. Les e-mails sont maintenant lus depuis auth.users via la fonction get_admin_users, visible uniquement des super-admins.",
    ],
  },
  {
    version: "17.10.0 - \"Le Registre du Cabinet 🩺\"",
    date: "16 Juillet 2026",
    description: "Le Cabinet Médical s'enrichit de deux onglets : Tables et Validation. Les joueurs peuvent désormais proposer de nouveaux noms, origines sociales et pathologies pour alimenter les tirages. Les Gardiens disposent d'une file de validation pour approuver, refuser ou corriger chaque proposition. Les statistiques d'usage du Cabinet sont maintenant intégrées aux métriques admin.",
    changes: [
      "🩺 **Tables du Cabinet :** Un onglet affiche toutes les entrées approuvées (Noms & Prénoms, Origines & Professions, Pathologies) avec un formulaire de proposition adapté à chaque type.",
      "✅ **Validation des propositions :** Les Gardiens accèdent à une file d'attente pending / approuvés / refusés, avec approbation, refus motivé et édition inline de chaque entrée.",
      "📊 **Tracking des usages :** Chaque tirage du Cabinet Médical est désormais comptabilisé dans les métriques de l'espace Gardien.",
    ],
  },
  {
    version: "17.9.0 - \"La Loge des Façonneurs 🏅\"",
    date: "14 Juillet 2026",
    description: "La Forge des Titres s'enrichit d'un sélecteur visuel d'icônes : fini de taper un nom à l'aveugle, le Façonneur parcourt désormais la totalité de la bibliothèque Lucide (~1 400 icônes) dans une grille filtrée par recherche, clique et voit l'aperçu instantanément. Les badges fraîchement forgés apparaissent aussitôt dans le registre sans rechargement. Dans le Bureau des Anomalies, les Gardiens peuvent désormais contacter directement le signaleur par un lien cliquable.",
    changes: [
      "🏅 **Sélecteur d'icônes pour les Titres :** La Forge affiche une grille visuelle de toutes les icônes Lucide (~1 400). Un champ de recherche filtre en temps réel ; cliquer sélectionne et met à jour l'aperçu en direct.",
      "⚡ **Forgeage instantané :** Le titre créé ou modifié apparaît aussitôt dans le registre, sans attendre un rechargement réseau.",
      "📬 **Contact direct dans les fiches d'anomalie :** Les Gardiens voient un lien e-mail cliquable sur chaque signalement, pour joindre le joueur sans quitter l'application.",
    ],
  },
  {
    version: "17.8.0 - \"L'Ordre des Choses 🔮\"",
    date: "14 Juillet 2026",
    description: "Une mise à jour de précision. Dans chaque step de magie, seuls les sorts accessibles au rang actuel du personnage sont désormais visibles — les cercles supérieurs restent cachés jusqu'à ce que la pratique mûrisse. Plusieurs anomalies sont corrigées : les indices de Féérie retrouvent leur élément, l'XP peut à nouveau être retiré dans un cercle, et deux erreurs de données (Fortune et Secrets du Monde) sont réparées.",
    changes: [
      "🔮 **Sorts filtrés par rang :** Dans les steps de pratiques magiques, seuls les niveaux que le rang du personnage autorise à apprendre sont affichés. Un sort déjà connu reste toujours visible, même si le niveau n'est plus accessible.",
      "🕯️ **Fix — Indices Féérie :** Six indices du mystère Féérie avaient été attribués par erreur à l'élément Avalon. Ils retrouvent leur place dans la Féérie (ordres 1 à 6).",
      "⚖️ **Fix — XP négatif dans les Cercles :** Retirer de l'XP à un personnage d'un cercle déclenchait une violation de contrainte SQL. Les fonctions `award_xp` et `distribute_session_xp` utilisent désormais la valeur absolue pour l'entrée de journal.",
      "🏛️ **Fix — Fortune des cabinets d'avocats :** L'item « Possesseur de plusieurs cabinets d'avocats (Secondaire) » n'accordait aucun bonus de Fortune faute de valeur en base. Corrigé à +2.",
      "🔧 **Fix — Pouvoirs de Fées (Encyclopédie) :** La sauvegarde d'un pouvoir déclenchait une erreur de cache de schéma Supabase. La table `fairy_powers` ne possède pas de colonne `effets_techniques`.",
    ],
  },
  {
    version: "17.7.0 - \"Le Roman d'une Vie 📖✨\"",
    date: "12 Juillet 2026",
    description: "Le générateur de PNJ reçoit un troisième mode : le mode Biographique. En l'activant, chaque personnage tiré arrive avec un historique complet en neuf étapes — origines nationales et culturelles, niveau de civilisation, statut social, configuration du foyer familial, lieu de naissance, événements de naissance, profil des parents, enfance et adolescence. Ces neuf étapes se déploient en accordéon. Tout ce qui s'affiche en temps normal — traits, secret, métier, apparence — suit en dessous, inchangé.",
    changes: [
      "📖 **Mode Biographique :** Troisième mode du générateur de PNJ. Avant de dessiner le portrait habituel, neuf étapes d'histoire : origines nationales et culturelles, niveau de civilisation, statut social, structure du foyer, lieu de naissance, événements de naissance, profil des parents, enfance et adolescence.",
      "🌿 **Origines démographiques :** Nationalité tirée d'un pool pondéré ancré dans la Paris de 1899 — 80 % de Français, mais aussi Italiens, Britanniques, Russes, Austro-Hongrois, Allemands, Américains et plus loin encore. Chaque origine emporte un niveau de culture et de technologie cohérent.",
      "🏛️ **Statut social et famille :** Du misérable à la noblesse (avec ses titres et ses fortunes) en passant par la classe confortable. Légitimité, structure du foyer, rang dans la fratrie.",
      "🕯️ **Naissance et événements :** Du domicile familial au laboratoire secret d'un savant excentrique. Parfois rien — parfois une malédiction, un présent anonyme dans le berceau, ou un phénomène météorologique impossible pour la saison.",
      "🌱 **Jeunesse :** Fugues, apprentissages précoces, rencontres mystiques, bouleversements familiaux, ou simplement des années tranquilles dans les salons littéraires de la rive gauche.",
      "✨ **549 Sentinelles — aucune régression.**",
    ]
  },
  {
    version: "17.6.1 - \"La Main Tendue ✨🤝\"",
    date: "12 Juillet 2026",
    description: "Les XP des Secrets du Monde ne tombent plus automatiquement dans les escarcelles des Héritiers dès qu'un secret est coché. Le Docte décide lui-même du moment : quand il quitte l'onglet avec des révélations non encore récompensées, l'Atelier lui demande s'il souhaite distribuer les points accumulés. Oui ou non — c'est lui qui commande.",
    changes: [
      "🤝 **Distribution XP à la demande :** cocher un secret ne distribue plus les XP immédiatement. Un modal apparaît quand le Docte quitte l'onglet Secrets avec des XP en attente : il choisit de distribuer ou de passer.",
      "✅ **Décocher retire toujours l'XP** si celui-ci avait déjà été distribué pour cet item.",
    ]
  },
  {
    version: "17.6.0 - \"Le Voile Levé 📜🕯️\"",
    date: "12 Juillet 2026",
    description: "Les Doctes reçoivent aujourd'hui un outil inédit : les Secrets du Monde. Dans chaque Cercle, un nouvel onglet leur permet de cocher, un à un, les Indices et Vérités tirés du livret de jeu — 224 révélations réparties sur 21 grands mystères de l'Ordonnancement. À chaque coche, les Héritiers de la table gagnent automatiquement de l'expérience selon le poids de la révélation. Découvrir toutes les Vérités majeures d'un même élément déclenche un bonus supplémentaire. Les joueurs, eux, ne voient que ce que leur Docte a choisi de dévoiler.",
    changes: [
      "📜 **Secrets du Monde :** nouvel onglet dans chaque Cercle, réservé au Docte et à ses Héritiers. Le Docte coche les Indices et Vérités qu'il révèle à sa table ; les joueurs ne voient que les éléments dévoilés.",
      "🕯️ **224 révélations pré-remplies**, couvrant 21 mystères.",
      "✨ **XP automatiques à la révélation :** Indice +1 XP, Vérité mineure +2, Vérité majeure +4, Dit du Marcheur +5. Décocher retire l'XP accordé.",
      "🏆 **Bonus de complétude :** révéler toutes les Vérités majeures d'un même élément déclenche un bonus de +5 XP pour tous les membres du Cercle.",
      "🔧 **Admin Secrets du Monde :** les super-admins peuvent éditer, ajouter ou supprimer des éléments depuis le tableau de bord d'administration.",
      "📊 **Correction métriques Docte :** le compteur d'usage des Outils est désormais déclenché à la génération effective (et non à l'ouverture), et le classement des top utilisateurs est à nouveau fonctionnel.",
    ]
  },
  {
    version: "17.5.1 - \"L'Encre Bien Tracée 📬\"",
    date: "12 Juillet 2026",
    description: "Un souci de mise en forme s'est glissé dans les premières missives automatiques : les retours à la ligne n'étaient pas honorés. Les messages arrivent désormais avec leur ponctuation intacte, paragraphes et sauts de ligne fidèlement reproduits.",
    changes: [
      "📬 **Mise en forme des emails corrigée :** les sauts de ligne du Message aux Héritiers sont désormais correctement rendus dans les notifications de mise à jour.",
    ]
  },
  {
    version: "17.5.0 - \"Le Grand Éveil des Arts Obscurs 🔮✨\"",
    date: "12 Juillet 2026",
    description: "Un cap est franchi. Les Arts Obscurs, longtemps silencieux dans les archives, déploient enfin leurs quatre-vingt-quatre sorts apprenables — des philtres du Druide Maître aux Axiomes du Grand Langage en passant par les rites de la Nécromancie, les recettes de la Faëomancie, les miracles de la Théurgie et les trois branches du Souffle. Les coûts en XP s'affichent sur chaque bouton d'apprentissage ; les sorts offerts portent un badge doré. En coulisses, le Greffe des Âmes commence à observer discrètement l'usage de chaque outil par les Doctes — et les abonnés aux nouvelles de l'Atelier reçoivent désormais leurs missives automatiquement à chaque nouvelle version.",
    changes: [
      "📜 **84 sorts des Arts Obscurs en base**, apprenables depuis la fiche personnage.",
      "💰 **Coût XP sur les boutons d'apprentissage :** Chaque sort affiche son tarif. Un badge «Offert» doré distingue les sorts gratuits (Ritual des Portes d'Avalon, Rituel de malédiction).",
      "📊 **Registre des usages Docte :** Une table consigne chaque visite aux Outils (Gazette, Carte, Générateurs…). L'onglet Métriques du tableau de bord en tire les statistiques d'usage par outil et par utilisateur.",
      "📬 **Notifications automatiques aux abonnés :** À chaque nouvelle version, les Héritiers abonnés reçoivent directement leur missive de l'Atelier — selon leur préférence (versions majeures ou toutes versions).",
      "🧪 **497 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.4.62 - \"Les Philtres des Arts Obscurs 🔮📜\"",
    date: "11 Juillet 2026",
    description: "Les archives des Arts Obscurs s'ouvrent enfin. Sept pratiques magiques révèlent leurs secrets : les philtres du Druidisme de niveau Maître, les recettes de la Faëomancie, les rites de la Nécromancie, les trois branches du Souffle (Combat, Mouvement, Esprit), les miracles de la Théurgie et les douze Axiomes du Grand Langage. En tout, quatre-vingt-quatre sorts apprenables entrent dans la base — avec leurs coûts en XP affichés sur les boutons, et un badge doré pour les sorts offerts. En coulisses, un registre discret consigne l'usage de chaque outil par les Doctes.",
    changes: [
      "📜 **84 sorts des Arts Obscurs en base**, apprenables depuis la fiche personnage.",
      "💰 **Coût XP sur les boutons d'apprentissage :** Les sorts portent désormais leur tarif en XP. Un badge «Offert» doré distingue les sorts gratuits (Rituel des Portes d'Avalon, Rituel de malédiction) des sorts au tarif ordinaire.",
      "📊 **Registre des usages Docte :** Une table discrète consigne chaque visite aux outils (Gazette, Carte, Générateurs…). L'onglet Métriques du tableau de bord admin en tire désormais les statistiques d'usage.",
      "🧪 **497 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.4.61 - \"Le Grand Ménage des Arcanes 🧹✨\"",
    date: "11 Juillet 2026",
    description: "Une session de refactoring profond — invisible pour les joueurs, précieux pour l'Atelier. Le prop drilling est éradiqué : session, profil joueur et données de jeu ne voyagent plus de main en main à travers toute la hiérarchie, mais habitent désormais leurs propres Contextes auxquels chaque composant se connecte directement. CharacterList perd deux cents lignes de logique de réparation qu'un hook dédié prend en charge. Le Grimoire se détache en tiroir autonome. Le tableau de bord admin ne recharge plus ses onglets à chaque visite. Et le Contexte du Personnage se scinde en deux rôles distincts : celui qui lit, et celui qui agit.",
    changes: [
      "🔗 **UserContext :** session et profil joueur ne descendent plus en props — 28 composants se branchent directement au Contexte, la chaîne de transmission disparaît.",
      "📚 **GameDataContext :** CharacterList puise les données de jeu dans le Contexte plutôt que de les recevoir en héritage depuis AppRouter.",
      "🪛 **CharacterList allégée :** Toute la logique de réparation XP migre dans `useCharacterRepair`. Le Grimoire devient `GrimoireDrawer`. La modale admin devient `RepairConfirmModal`. ~200 lignes disparaissent.",
      "💤 **Onglets admin paresseux :** Un onglet visité reste monté — retourner sur «Métriques» ou «Reconstruction XP» ne relance plus les requêtes.",
      "⚗️ **CharacterContext scindé :** L'état (character, isReadOnly) et les actions (dispatch, setIsReadOnly) vivent dans deux sous-contextes séparés — les composants ne se ré-affichent plus que pour ce qu'ils consomment réellement.",
    ],
  },
  {
    version: "17.4.60 - \"Les Gardiens Invisibles 🛡️⚗️\"",
    date: "10 Juillet 2026",
    description: "Une session de veille silencieuse. Quatre hooks reçoivent leurs gardiens de montage — ces sentinelles discrètes qui empêchent tout état de se modifier après qu'un Héritier a quitté une page. Un verrou interne supplémentaire protège la consultation des personnages côté Gardien. Et dans les caves de l'Atelier, un premier registre des Sorts est ouvert — les philtres arriveront.",
    changes: [
      "🛡️ **Guards de montage :** Quatre hooks (Grimoire, Corrections, Paramètres, Télégraphe) ne produiront plus de mises à jour fantômes après navigation.",
      "🔒 **Défense en profondeur :** `getAllCharactersAdmin` porte désormais son propre verrou interne — une ligne de sécurité supplémentaire imperceptible pour les joueurs.",
      "⚗️ **Sorts en gestation :** Le contexte de jeu charge désormais la table des sorts. L'action XP `SORT_APPRENTISSAGE` est répertoriée pour les futurs philtres.",
      "🧪 **497 Sentinelles — 14 nouvelles gardes** (corrections, Grimoire, mode hors-ligne, routes protégées).",
    ],
  },
  {
    version: "17.4.59 - \"La Table s'Agrandit 🪑🪑\"",
    date: "10 Juillet 2026",
    description: "Un joueur — même le Docte — peut désormais amener plusieurs Héritiers à la même table. La contrainte qui limitait à un personnage par cercle a été levée. Quitter la table demande maintenant lequel retirer quand plusieurs personnages y siègent. Le bouton «Quitter la table» se niche désormais à côté du code d'invitation pour économiser de la place.",
    changes: [
      "🪑 **Multi-personnages par joueur :** Un même joueur peut rejoindre son cercle avec autant d'Héritiers qu'il le souhaite (un seul par rejoindre, mais plusieurs au total).",
      "❓ **Sélecteur au départ :** Si plusieurs personnages siègent à la table, «Quitter la table» ouvre un sélecteur «Quel Héritier quitte ?» avant la confirmation.",
      "📐 **Layout compact :** Le bouton «Quitter la table» est placé à droite du code d'invitation, sur la même ligne — «Dissoudre le Cercle» reste seul en dessous.",
      "🧪 **483 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.4.58 - \"Le Docte Parmi les Siens 🛡️🪑\"",
    date: "10 Juillet 2026",
    description: "Le Docte peut désormais prendre place à sa propre table en tant que joueur. S'il a rejoint son cercle via le code d'invitation, un bouton «Quitter la table» apparaît dans son en-tête — distinct du bouton «Dissoudre le Cercle» — lui permettant de se retirer comme joueur sans dissoudre la campagne. Son personnage figure parmi les cartes de la table et conserve le bouton «Consulter».",
    changes: [
      "🛡️ **Docte joueur :** Quand le Docte a rejoint son propre cercle, le bouton «Quitter la table» apparaît dans son espace de Docte, à côté de «Dissoudre le Cercle».",
      "🪑 **Sa place à la table :** La carte du personnage du Docte s'affiche parmi les Héritiers, avec le bouton «Consulter» conservé.",
      "🧪 **483 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.4.57 - \"L'Éveil du Druide 🌿🪄\"",
    date: "10 Juillet 2026",
    description: "Le Druidisme rejoint enfin le rang des grandes pratiques magiques. À la création, l'Eubage choisit la compétence qui cède ses deux rangs à son art — puis, une fois scellé, son step se mue en véritable espace de maîtrise : rangs, paliers (Eubage, Saronide, Ovate, Archidruide) et philtres à apprendre. Six philtres de niveau Novice font leur entrée dans les archives, chacun accompagné de son coût en XP affiché directement sur le bouton.",
    changes: [
      "🌿 **Druidisme = magie comme les autres :** Après le scellage, le step Druidisme affiche la pratique magique complète (rangs XP, paliers titrés, sorts) — exactement comme Faëomancie, Nécromancie ou Spiritisme.",
      "📖 **Step dual :** Avant le scellage, le step 18 guide l'Eubage dans le choix de la compétence source ; après le scellage, il devient le step de pratique Druidisme. Le bloc «Rappel» de création disparaît une fois le Puits scellé.",
      "⚗️ **Six philtres Novice :** Philtre de veille, de sommeil, d'amour, de descendance féérique, de bienveillance végétale et tord-boyaux — tous apprenables dès le rang 1 en Druidisme.",
      "💰 **Coût XP sur le bouton Apprendre :** «Apprendre — 5 XP» pour la première magie de l'Héritier, «Apprendre — 8 XP» pour les suivantes.",
      "🧪 **483 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.4.56 - \"Les Coulisses de la Magie 🪄📚\"",
    date: "10 Juillet 2026",
    description: "Les pratiques magiques ont désormais leur propre espace dédié dans le créateur de personnage. Un step «Magies» centralise le déblocage, puis chaque pratique débloquée fait apparaître son propre step pour y investir des rangs — invisible jusqu'au moment où l'Héritier franchit le seuil. En parallèle, l'étoile (*) accolée à une spécialité n'est plus qu'un ornement : elle n'entre plus en jeu dans aucune vérification de prérequis.",
    changes: [
      "🪄 **Step Magies dédié :** Un step «Magies» s'intercale après la Vie sociale pour centraliser le déblocage des pratiques — clair et distinct.",
      "📚 **Steps par pratique :** Chaque pratique débloquée (Faëomancie, Nécromancie, Spiritisme…) ouvre son propre step pour y gérer les rangs — masqué tant que la pratique n'est pas active.",
      "⭐ **Étoile = affichage seulement :** La convention «Chirurgie*» n'a plus d'incidence sur les vérifications de prérequis — Chirurgie et Chirurgie* sont traités de façon identique dans toute l'application.",
      "🧪 **483 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.4.55 - \"Les Nouvelles Voies 🌀👻\"",
    date: "10 Juillet 2026",
    description: "Deux nouvelles pratiques magiques font leur entrée dans les Compétences Libres : la Voie des Chimères, accessible à tout Héritier scellé sans condition particulière, et le Spiritisme, réservé à ceux qui maîtrisent déjà la spécialité Spiritisme en Occultisme.",
    changes: [
      "🌀 **Voie des Chimères :** Nouvelle pratique magique sans prérequis — tout Héritier scellé peut l'acquérir pour 5 XP.",
      "👻 **Spiritisme :** Nouvelle pratique magique nécessitant la spécialité Spiritisme* en Occultisme.",
      "🧪 **483 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.4.54 - \"L'Œil du Scrutateur 🔍✨\"",
    date: "9 Juillet 2026",
    description: "Les Pratiques Magiques dévoilent enfin leurs secrets. Là où un simple «Prérequis manquants» laissait les Héritiers dans l'obscurité, chaque condition s'affiche maintenant en vert ou en rouge — avec la valeur actuelle face à celle requise. Fini de chercher à tâtons ce qui manque pour débloquer une voie mystique.",
    changes: [
      "🔍 **Diagnostique des Pratiques Magiques :** Chaque prérequis (Occultisme, spécialité de Connaissance, statistique secondaire) affiche désormais un ✓ vert si rempli ou un ✗ rouge avec la valeur actuelle entre parenthèses si insuffisant — plus aucune surprise.",
      "🐛 **Correction du hasSpec :** La vérification des spécialités issues des prédilections de fée et des atouts était silencieusement ignorée dans le calcul des magies — corrigé.",
      "🗄️ **specialites dans computedStats :** Les spécialités gratuites (atouts, vie sociale) sont maintenant accessibles par le moteur de vérification des magies pour les fées comme pour les humains.",
      "🧪 **483 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.4.53 - \"Le Barème du Sort ⚖️🎲\"",
    date: "9 Juillet 2026",
    description: "Les dés du destin ont désormais un langage. Dans les ateliers communautaires des Générateurs, les poids numériques abstraits ont cédé la place à cinq degrés de probabilité en français — d'Extrêmement rare à Très fréquent — pour que chaque Héritier comprenne d'un regard à quelle cadence les fées et les tracas se manifestent.",
    changes: [
      "⚖️ **Cinq degrés de fréquence :** Les poids des entrées communautaires (Générateur de Poche, d'Ambiance, de Tracas, de PNJ) sont désormais exprimés en mots : *Extrêmement rare*, *Rare*, *Peu fréquent*, *Fréquent*, *Très fréquent*. Fini les chiffres orphelins.",
      "🎲 **Cohérence de la mécanique :** Le tirage pondéré traduit automatiquement ces étiquettes en valeurs internes (1 / 3 / 5 / 10 / 20) et reste compatible avec les tables hardcodées existantes.",
      "🗄️ **Migration de base de données :** La colonne `weight` des quatre tables communautaires est passée d'un entier libre à un texte contraint — toutes les entrées historiques ont été migrées vers *Fréquent*.",
      "🧪 **483 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.4.52 - \"Les Sceaux Vérifiés 🔏🛡️\"",
    date: "9 Juillet 2026",
    description: "Session de rigueur invisible : les sceaux de sécurité ont été contrôlés, renforcés et gravés plus profond. Aucune nouvelle fonctionnalité — mais le coffre-fort est désormais mieux verrouillé.",
    changes: [
      "🔏 **Correction de personnage restreinte au propriétaire :** Il n'était théoriquement possible qu'à un joueur de répondre à la place d'un autre lors d'une demande de correction — un verrou `user_id` consolide ce passage.",
      "🛡️ **Actions de Docte protégées côté code :** Les fonctions de marquage et de signalement sont maintenant gardées par une vérification de rôle explicite, en plus de la protection serveur.",
      "🗄️ **Sécurité des fonctions statistiques (base de données) :** Deux fonctions d'administration exposaient leurs données sans vérifier si l'appelant était bien Gardien ou Docte — corrigé directement en base.",
      "🚪 **Tableau de bord admin inaccessible aux non-admins par URL directe :** La route `/admin_dashboard` redirige désormais silencieusement vers l'accueil si le visiteur n'a pas les autorisations.",
      "🧹 **Nettoyage de robustesse :** Le cache hors-ligne résiste maintenant à une corruption du `localStorage` ; le modal Encyclopédie ne plante plus si un champ JSON est malformé.",
      "⚡ **Optimisations silencieuses :** Requêtes Supabase ciblées (moins de colonnes inutiles), limite de 200 messages dans le Télégraphe, log de performance retiré du chargement principal.",
      "🧪 **483 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.4.51 - \"Le Grimoire s'Ouvre à Tous 🔮♿\"",
    date: "9 Juillet 2026",
    description: "Fin du grand chantier d'accessibilité : les sept tickets WCAG 2.2 AA sont complétés. L'application est désormais pleinement navigable au clavier et aux lecteurs d'écran — modales, onglets, titres, formulaires, émojis et repères structurels.",
    changes: [
      "🔮 **Focus piégé dans toutes les modales :** Les modales de recadrage de portrait, de Forge rapide, de Grimoire, de Confirmation et l'Encyclopédie retiennent désormais correctement le focus au clavier. Impossible de se perdre hors de la fenêtre.",
      "🗂️ **Navigation au clavier dans tous les onglets :** Les flèches ← → Home End permettent de naviguer entre les onglets partout dans l'application — Encyclopédie, Propositions, Administration, Télégraphe.",
      "📐 **Hiérarchie des titres corrigée :** Les étapes Héritage, Capacités, Atouts et Compétences n'avaient pas de h2 parent — corrigé. Les lecteurs d'écran peuvent maintenant naviguer par titres sans saut de niveau.",
      "🔗 **Erreurs liées à leur champ :** Le message d'erreur du formulaire de connexion est désormais annoncé par le lecteur d'écran dès qu'il apparaît, et lié à l'input par aria-describedby.",
      "🙈 **Émojis silencieux pour les machines :** Les émojis décoratifs dans les menus, boutons et badges sont masqués aux lecteurs d'écran (aria-hidden). Fini les \"feu scintillant\" lus au milieu d'une phrase.",
      "🏛️ **Repères structurels ajoutés :** Le Télégraphe est déclaré comme zone complémentaire (aside), le tableau de bord admin et la Forge ont leur section nommée. La navigation de l'Actualité porte son label.",
      "🧪 **483 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.4.50 - \"La Table Bien Dressée 🍽️🎚️\"",
    date: "8 Juillet 2026",
    description: "Le générateur de menus gagne un contrôle manuel sur le contexte de la tablée — intime, ordinaire ou grande réception. Le Docte n'est plus contraint par le calcul automatique.",
    changes: [
      "🎚️ **Contrôle manuel de la tranche de convives :** Trois boutons — Intime (quotidien), Tablée (ordinaire), Banquet (réception) — permettent de forcer le contexte indépendamment du nombre de convives. Plus besoin de bricoler le nombre pour tomber sur la bonne structure de repas.",
      "🧪 **483 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.4.49 - \"Les Petits Tracas du Quotidien 😤🗞️\"",
    date: "8 Juillet 2026",
    description: "Nouveau générateur : tirez au sort les ennuis ordinaires qui empoisonnent la vie d'un personnage en 1899 — santé, budget, réputation, modernité. Avec sous-générateurs et système communautaire complet.",
    changes: [
      "😤 **Générateur de Tracas :** 60 tracas pondérés répartis en quatre catégories (Santé & Corps, Logistique & Budget, Social & Réputation, Modernité & Technique) — du rhume tenace à la grève du gaz en passant par la rumeur venimeuse.",
      "🎲 **Sous-générateurs enchaînés :** Certains tracas déclenchent un second tirage pour préciser le détail — une lettre anonyme, un parent éloigné, un fâcheur, une erreur de livraison, etc.",
      "🏛️ **100 % base de données :** Les tables sont éditables sans redéploiement. La communauté peut proposer de nouveaux tracas ; les Gardiens les approuvent ou les refusent depuis l'onglet Validation.",
      "🃏 **Cartes colorées par catégorie :** Rose pour la santé, pierre pour la logistique, ambre pour le social, bleu ciel pour la technologie.",
      "🧪 **483 Sentinelles — aucune régression, 8 nouvelles gardes.**",
    ],
  },
  {
    version: "17.4.48 - \"Les Portes Ouvertes ♿🔑\"",
    date: "8 Juillet 2026",
    description: "Grande session d'accessibilité : l'application parle désormais aux lecteurs d'écran, piège correctement le focus dans les modales, annonce les changements de page et les notifications aux technologies d'assistance.",
    changes: [
      "♿ **Notifications annoncées aux lecteurs d'écran :** Les messages de succès, erreur et information (toasts) sont désormais lus par VoiceOver et NVDA. Fini le silence radio après une action importante.",
      "⌨️ **Focus piégé dans les modales :** Un utilisateur naviguant au clavier ne peut plus se retrouver derrière une fenêtre modale ouverte. Le focus reste dans la modale jusqu'à sa fermeture.",
      "📢 **Changements de page annoncés :** Les navigations dans l'application (qui ne rechargent pas la page) sont désormais signalées aux lecteurs d'écran.",
      "🔗 **Lien « Aller au contenu » :** Appuyer sur Tab dès l'ouverture affiche un lien permettant de sauter la navigation répétée — standard pour les utilisateurs de clavier.",
      "🗂️ **Onglets du Grimoire et du Cercle conformes ARIA :** Les onglets Notes / Contacts / Possessions / Chroniques et La Table / Parties sont maintenant reconnus comme tels par les technologies d'assistance. Navigation clavier par flèches directionnelles.",
      "🧪 **475 Sentinelles — aucune régression.**",
    ],
  },
  {
    version: "17.4.47 - \"Le Grand Ménage 🧹✨\"",
    date: "8 Juillet 2026",
    description: "Session de nettoyage et de consolidation : suppression des classes CSS fantômes, corrections d'accessibilité sur les couleurs et la navigation clavier. Rien de visible — tout de plus solide.",
    changes: [
      "🧹 **149 classes CSS fantômes supprimées :** Des effets d'apparition (`animate-fade-in`, `animate-fade-in-up`, `animate-fade-in-down`) étaient présents dans 61 fichiers sans jamais avoir été définis — le navigateur les ignorait silencieusement. Retirés.",
      "🎨 **Contraste renforcé (WCAG AA) :** Les fonds verts et ambrés légèrement trop clairs ont été assombris d'un cran (600 → 700). Les textes gris porteurs d'information sont un ton plus lisibles (400 → 500). Imperceptible visuellement, conforme aux standards.",
      "⌨️ **Navigation clavier complète :** Trois boutons-bascule et un champ de saisie n'affichaient pas d'indicateur de focus au clavier. Corrigé — tous les éléments interactifs sont maintenant visibles lors d'une navigation sans souris.",
      "🧪 **475 Sentinelles — toujours en faction, aucune régression.**",
    ],
  },
  {
    version: "17.4.46 - \"L'Œil du Docte 🔍📜\"",
    date: "8 Juillet 2026",
    description: "Le Docte peut désormais consulter les Chroniques d'un Héritier directement depuis la fiche en lecture seule. Un bouton « Chroniques » apparaît dans l'en-tête de la fiche consultée, ouvrant les Chroniques d'Héritage du joueur — avec accès complet à la gestion des Conséquences de l'Ombre.",
    changes: [
      "🔍 **Chroniques depuis « Consulter » :** Quand le Docte ouvre la fiche d'un Héritier via le bouton Consulter, un bouton « Chroniques » apparaît dans la barre d'actions. Il ouvre les Chroniques du joueur en mode Docte.",
      "🌑 **Gestion des Ombres intégrée :** Depuis cette vue, le Docte peut sceller, modifier ou révéler une Conséquence de l'Ombre — avec le Cercle d'origine correctement transmis à travers la navigation.",
      "🧪 **475 Sentinelles — toujours en faction, aucune régression.**",
    ],
  },
  {
    version: "17.4.45 - \"Les Chroniques de l'Ombre 📜🌑\"",
    date: "8 Juillet 2026",
    description: "Chaque Héritier dispose désormais d'un registre personnel de ses aventures : les Chroniques d'Héritage, quatrième onglet du Grimoire. Mémoire des faits, cicatrices et honneurs, rappel d'XP — chaque session peut être consignée librement ou rattachée à l'historique d'un Cercle. Et dans l'ombre de ces chroniques, les Doctes peuvent sceller une Conséquence de l'Ombre, note secrète révélée en son temps via le Télégraphe.",
    changes: [
      "📜 **Chroniques d'Héritage — nouvel onglet du Grimoire :** Chaque personnage possède désormais un quatrième onglet dans son Grimoire : ses Chroniques. Un registre personnel d'aventures, indépendant du reste.",
      "✍️ **Création de chroniques :** Le joueur saisit titre, date, mémoire des faits et cicatrices & honneurs. Un champ XP (mémo uniquement) rappelle ce qui a été distribué à cette occasion. Chaque chronique est libre ou liée à une session de Cercle.",
      "📖 **Sous-onglets :** Chaque chronique se déplie en trois volets — Mémoire des faits, Cicatrices & Honneurs, et Indices & Vérités (réservé à une prochaine mise à jour).",
      "🌑 **Conséquences de l'Ombre :** Depuis l'onglet Parties de chaque Cercle, le Docte peut sceller une Conséquence secrète pour chaque Héritier présent. Le joueur voit qu'une Ombre existe — mais pas son contenu, jusqu'à révélation.",
      "📡 **Révélation via le Télégraphe :** Quand le Docte choisit de révéler une Conséquence de l'Ombre, un message automatique est envoyé au joueur concerné par le Télégraphe. Le contenu de l'Ombre devient alors lisible dans ses Chroniques.",
      "🧪 **475 Sentinelles — toujours en faction, aucune régression.**",
    ],
  },
  {
    version: "17.4.44 - \"Les Annales des Tables 📖🎲\"",
    date: "8 Juillet 2026",
    description: "Chaque Cercle de Jeu dispose désormais d'un registre vivant : l'onglet Parties. Les membres consignent leurs sessions — titre, date, présents, résumé — et le Docte (ou n'importe quel membre) peut y associer des Points d'Expérience distribués automatiquement aux Héritiers présents. Les archives s'étalent en ordre anti-chronologique, les XP sont tracés, les absences notées. La mémoire collective de la table prend enfin forme.",
    changes: [
      "📖 **Onglet Parties dans les Cercles :** Chaque Cercle a désormais deux onglets — « La Table » (comme avant) et « Parties » (nouveau). L'historique des sessions y est consigné en ordre anti-chronologique.",
      "✍️ **Création de session :** Tous les membres du Cercle peuvent enregistrer une partie — titre, date, résumé narratif, et liste des Héritiers présents (cochés par défaut, décochables pour les absents).",
      "✨ **Distribution d'XP intégrée :** Un champ XP dans le formulaire, avec checkbox d'attribution automatique. Si quelqu'un est absent, une deuxième option permet de distribuer aux présents seulement (ou à tous les membres malgré tout).",
      "⚖️ **Correction post-attribution :** Si le montant XP est modifié après coup, un delta est appliqué automatiquement à chaque Héritier concerné. Une dette d'XP peut en résulter si le montant descend.",
      "🌐 **Visibilité par session :** Le Docte peut rendre chaque session publique (visible sans connexion) ou privée (membres du Cercle seulement), via un bouton bascule sur chaque carte.",
      "🗑️ **Édition et suppression :** Le créateur de la session ou le Docte peut modifier ou supprimer une session. La suppression n'annule pas les XP déjà distribués.",
      "🧪 **475 Sentinelles — toujours en faction, aucune régression.**",
    ],
  },
  {
    version: "17.4.43 - \"Les Cinq Chemins de l'Invisible ✨🌙\"",
    date: "8 Juillet 2026",
    description: "Cinq nouvelles pratiques magiques s'ouvrent aux Héritiers les plus chevronnés. Faëomancie, Souffle, Nécromancie, Théurgie et Grand Langage sont désormais des compétences déblocables après le scellage, pour ceux qui ont acquis les savoirs et les prérequis nécessaires. La section Pratiques Magiques n'apparaît qu'une fois Occultisme ≥ 4 atteint — un voile se lève alors, révélant les voies accessibles et celles qui demandent encore du travail.",
    changes: [
      "✨ **Faëomancie — Nouvelle compétence magique :** Accessible aux personnages avec Occultisme ≥ 4, la spécialité « Connaissance de la faëomancie » et Médecine, Survie ou Cuisine ≥ 4. Se débloque pour 5 XP.",
      "🌬️ **Souffle — Nouvelle compétence magique :** Requiert Occultisme ≥ 4, « Connaissance du Souffle » et Fortitude ≥ 4. Se débloque pour 5 XP.",
      "💀 **Nécromancie — Nouvelle compétence magique :** Requiert Occultisme ≥ 4, « Connaissance de la nécromancie », Sciences ≥ 4, Médecine ≥ 4 et la spécialité Chirurgie. Se débloque pour 5 XP.",
      "🕊️ **Théurgie — Nouvelle compétence magique :** Requiert Occultisme ≥ 4, « Connaissance de la théurgie » et Sensibilité ≥ 4. Se débloque pour 5 XP.",
      "📖 **Grand Langage — Nouvelle compétence magique :** Requiert Occultisme ≥ 4, « Connaissance du Grand Langage » et Rang 4 dans le Profil Érudit. Se débloque pour 5 XP.",
      "🔮 **Section Pratiques Magiques :** Masquée par défaut, elle se révèle dès qu'Occultisme ≥ 4, affichant les cinq voies avec leur statut (prérequis remplis ou manquants). Une fois débloquée, chaque magie devient investissable avec des XP comme toute compétence utile.",
      "🧪 **475 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.42 - \"L'Appel de la Forêt 🌿🔮\"",
    date: "7 Juillet 2026",
    description: "Une nouvelle voie s'ouvre dans la Forge : l'Initiation Druidique. Un Érudit ou un Aventurier ayant développé sa Survie et son Occultisme peut désormais devenir Eubage — Druide novice. Il transfère les deux rangs automatiques de l'une de ses compétences de profil vers la toute nouvelle compétence Druidisme, et reçoit gratuitement la spécialité Connaissance du druidisme. Un nouveau chapitre de la Forge, conditionnel, guide ce choix.",
    changes: [
      "🌿 **Eubage (Druide novice) — Nouveau titre social :** Accessible aux personnages dont le profil majeur est Érudit ou Aventurier, avec Survie ≥ 4 et Occultisme ≥ 4. Coûte 5 PP du profil majeur.",
      "🔮 **Druidisme — Nouvelle compétence :** Hors profil, elle reçoit 2 rangs automatiques transférés depuis l'une des 4 compétences du profil majeur. Ce choix est définitif au scellage. Des rangs supplémentaires s'achètent avec des XP après le scellage.",
      "📜 **Spécialité gratuite :** L'Eubage reçoit automatiquement la spécialité « Connaissance du druidisme ».",
      "⚗️ **Nouveau chapitre de la Forge — Druide :** Situé juste après la Vie Sociale, ce chapitre n'apparaît que pour les personnages ayant acquis l'Eubage. Il permet de choisir la compétence source du transfert et visualiser le résultat.",
      "🧪 **475 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.41 - \"Le Souffle qui Vacille 🕯️💔\"",
    date: "7 Juillet 2026",
    description: "La fiche de personnage révèle désormais les trois seuils du souffle vital : le point où la blessure devient grave, celui où elle devient très grave, et l'antichambre de la mort. Calculés directement à partir des Points de Vie et de la Constitution de chaque Héritier, ces repères apparaissent aussi bien sur la fiche affichée en fin de création que sur le PDF à imprimer.",
    changes: [
      "🕯️ **Les seuils du souffle affichés sur la fiche :** Sous le bloc Combat & Santé, chaque personnage voit désormais où commence le malus -1 (blessure grave, sous la moitié de ses PV Max), le malus -2 (blessure très grave, sous 5 PV) et la zone moribonde (de 0 à -Constitution, la mort survenant au-delà).",
      "💔 **Des seuils calculés, pas génériques :** Contrairement à la fiche papier qui affiche des formules abstraites, l'application calcule les vraies valeurs pour chaque Héritier — et affiche une seconde ligne pour la forme démasquée quand ses seuils diffèrent de la forme masquée.",
      "🧪 **475 Sentinelles — toujours en faction, aucune régression (3 nouvelles sentinelles pour les seuils de PV).**",
    ]
  },
  {
    version: "17.4.40 - \"Le Sang des Deux Rives 🧬✨\"",
    date: "6 Juillet 2026",
    description: "L'Anomalie féérique révèle ses deux paliers cachés. Un Faux-Semblant qui a déjà accueilli en lui un pouvoir d'une autre espèce peut désormais aller plus loin : un second pouvoir de cette même espèce lointaine (le Sang-mêlé), puis, plus rare encore, un troisième — et l'échange définitif d'une Capacité naturelle contre celle de cette seconde nature (l'Hybride). Ces âmes composites payent un prix particulier au sommet de leur Féérie : jamais elles n'atteignent le Pouvoir légendaire, ni de l'une ni de l'autre espèce, mais reçoivent à la place le Pouvoir profond de leur seconde nature.",
    changes: [
      "🧬 **Sang-mêlé (Nouveau palier) :** Un Héritier ayant déjà l'Anomalie féérique peut, en évolution, acquérir un second pouvoir de la même espèce étrangère pour 8 points d'Expérience.",
      "🦋 **Hybride (Nouveau palier) :** Au prix de 8 points d'Expérience supplémentaires, un troisième pouvoir de cette seconde espèce peut être acquis — et surtout, une Capacité naturelle de l'espèce d'origine peut être échangée, définitivement, contre une de la seconde nature.",
      "⚖️ **Le prix de la nature mixte :** Un Hybride qui atteint le sommet de sa Féérie (rang 8) n'aura jamais accès au Pouvoir légendaire — ni celui de son espèce d'origine, ni celui de sa seconde nature. À la place, il reçoit le Pouvoir profond de cette seconde espèce.",
      "🔒 **Un choix qui se referme dans l'ordre :** L'espèce étrangère se verrouille dès le premier pouvoir assimilé, et les trois paliers ne peuvent être défaits que dans l'ordre inverse de leur acquisition — chaque abandon remboursant fidèlement les points d'Expérience dépensés.",
      "🧪 **472 Sentinelles — toujours en faction, aucune régression (17 nouvelles sentinelles pour les paliers Sang-mêlé et Hybride).**",
    ]
  },
  {
    version: "17.4.39 - \"Le Bon Sens de la Mesure 🧭💬\"",
    date: "4 Juillet 2026",
    description: "Le Traducteur d'Argot 1899, réparé hier, retombait parfois muet en cas d'affluence : le tarif gratuit de son interprète (5 traductions par minute pour tout le site) se voyait vite dépassé, avec le même message d'erreur trompeur qu'un vrai incident. Il sait désormais reconnaître ce cas précis et prévenir clairement, tout en s'appuyant sur un interprète au tarif gratuit plus généreux.",
    changes: [
      "🧭 **Un message qui dit la vérité :** Quand le Traducteur est simplement débordé (trop de traductions en même temps), il l'annonce clairement plutôt que de prétendre à une panne — et invite à réessayer dans quelques secondes.",
      "💬 **Un interprète plus disponible :** Bascule vers un modèle au tarif gratuit plus généreux, tout aussi véloce pour ce genre d'exercice de style.",
      "🧪 **443 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.38 - \"Le Triptyque des Gardiens 🗝️📖\"",
    date: "4 Juillet 2026",
    description: "Les quatre outils communautaires (Générateur de Personnages, de Poche, d'Ambiance et de Menu) parlent enfin la même langue : chacun propose désormais le même triptyque Générateur / Tables / Validation, les Gardiens pouvant ajouter, corriger ou valider une entrée sans jamais quitter la page de l'outil concerné. Au passage, le Traducteur d'Argot 1899, resté muet depuis son arrivée, retrouve la parole.",
    changes: [
      "🗝️ **Un même triptyque pour les quatre outils :** PNJ, Poche, Ambiance et Menu affichent désormais chacun trois onglets — Générateur (le tirage), Tables (parcourir, proposer, et pour les Gardiens ajouter ou corriger directement) et Validation (réservé aux Gardiens, pour approuver ou refuser les propositions de la communauté).",
      "📖 **La validation rejoint l'outil qu'elle concerne :** Les quatre anciens onglets du tableau de bord (Tables PNJ, Menus, Poche, Ambiance) disparaissent — la modération de chaque outil se fait désormais directement dans sa propre page, plus besoin d'aller-retour vers le tableau de bord.",
      "🗣️ **Le Traducteur d'Argot retrouve la voix :** Resté silencieux depuis son inauguration (le modèle de langage qu'il invoquait avait été discrètement retiré par son fournisseur), il traduit de nouveau vos phrases dans le parler bourgeois, apache, ouvrier ou louchebem de 1899.",
      "🧪 **443 Sentinelles — toujours en faction, aucune régression (13 nouvelles sentinelles pour les outils enrichis).**",
    ]
  },
  {
    version: "17.4.37 - \"Le Traducteur des Langues d'Antan 🗣️📜\"",
    date: "3 Juillet 2026",
    description: "Un nouvel outil rejoint la besace des Doctes (le Hub Outils change d'ailleurs de nom à cette occasion) : le Traducteur d'Argot 1899 réécrit n'importe quelle phrase moderne dans le parler d'époque de votre choix — bourgeois précieux, apache menaçant, ouvrier gouailleur ou louchebem secret des bouchers de la Villette.",
    changes: [
      "🗣️ **Traducteur d'Argot 1899 :** Nouvel outil dans les Outils pour les Doctes. Saisissez une phrase, choisissez un registre (bourgeois, apache, ouvrier ou louchebem), et obtenez instantanément sa traduction dans le parler de 1899, prête à copier.",
      "📜 **Outils pour les Doctes :** Le Hub Outils du Maître de Jeu change de nom pour mieux refléter son public.",
      "🧪 **430 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.36 - \"Le Copiste de la Gazette 📋🌤️\"",
    date: "3 Juillet 2026",
    description: "Un nouveau petit outil discret pour les Gardiens : un bouton permet désormais de copier en un clic le relevé météorologique du jour affiché dans la Gazette, prêt à être partagé — sur le Télégraphe communautaire comme dans une missive plus formelle.",
    changes: [
      "📋 **Copie météo (Gardiens uniquement) :** Un bouton discret sur l'écran Météo de la Gazette copie le relevé du jour (conditions, températures, précipitations, vents, lever et coucher du soleil, chronique) exactement dans la mise en forme affichée à l'écran.",
      "✨ **Une copie qui s'adapte à la destination :** Collée sur le Télégraphe (Discord), la copie reste un texte simple et lisible ; collée dans un courrier ou un document, elle prend la forme d'un tableau proprement aligné, sans bordures parasites.",
      "🧪 **427 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.35 - \"Les Rues de la Belle Époque 🌆🚶\"",
    date: "3 Juillet 2026",
    description: "Un second outil rejoint la besace du Maître de Jeu : le Générateur d'Ambiance plante en un clic le décor d'une rue, d'une banlieue industrielle ou d'un chemin de campagne — avec sa météo de saison, sa vie de rue et, sur demande, une pointe d'intrigue (étrange, espionnage ou interlope).",
    changes: [
      "🌆 **Générateur d'Ambiance :** Nouvel outil accessible depuis la page Outils. Compose une scène de rue selon la zone (Paris populaire, Paris riche, banlieue industrielle, campagne), le moment du jour, la saison et un éventuel genre littéraire.",
      "🌦️ **Météo de saison :** Chaque scène reçoit sa touche météorologique, du vent glacial d'hiver à l'air lourd d'été.",
      "🕵️ **Une pointe d'intrigue, sur demande :** Choisir un genre littéraire (étrange, espionnage, interlope) ajoute un détail dramatique à la scène généré.",
      "📮 **Là aussi, la communauté peut enrichir :** Comme pour la Poche, chaque Héritier peut proposer un nouvel élément de décor, de météo ou d'événement ; les Gardiens valident, éditent ou ajoutent directement depuis un nouvel onglet *Ambiance* du tableau de bord.",
      "🧪 **414 Sentinelles — toujours en faction, aucune régression (8 nouvelles sentinelles pour le tirage d'ambiance).**",
    ]
  },
  {
    version: "17.4.34 - \"Le Fond des Poches 👝🔍\"",
    date: "2 Juillet 2026",
    description: "Un nouvel outil rejoint la besace du Maître de Jeu : le Générateur de Poche vide en un clic les poches d'un PNJ fouillé — un mouchoir, une clé, une bourse plus ou moins garnie selon le rang, et parfois un secret qui ne demandait qu'à être découvert. Comme pour les PNJ, chaque objet peut désormais être proposé par la communauté et ajusté par les Gardiens sans jamais toucher au code.",
    changes: [
      "👝 **Générateur de Poche :** Nouvel outil accessible depuis la page Outils. Tire au sort le contenu des poches d'un PNJ fouillé selon son sexe, sa classe sociale, sa moralité, la saison et le genre littéraire de la scène (policier, étrange, espionnage, interlope).",
      "🪙 **La bourse parle du rang :** Quelques sous de bronze pour un gueux, des Francs de germinal pour la bourgeoisie, des Louis d'or pour l'aisance — la monnaie trouvée reflète toujours la condition du fouillé.",
      "🕵️ **Un secret, parfois :** Selon la moralité du personnage ou sur demande expresse, un objet compromettant peut se glisser dans l'inventaire — billet doux, tract anarchiste, ou pièce plus étrange encore si la scène verse dans le merveilleux.",
      "📮 **Le contenu des poches s'ouvre à tous :** Comme pour les PNJ, chaque Héritier peut proposer un nouvel objet ; les Gardiens valident, éditent le texte ou le poids d'un objet déjà approuvé, ou en ajoutent un directement depuis un nouvel onglet *Poche* du tableau de bord.",
      "🧪 **406 Sentinelles — toujours en faction, aucune régression (9 nouvelles sentinelles pour le tirage d'inventaire).**",
    ]
  },
  {
    version: "17.4.33 - \"Le Second Verrou du Daguerréotypiste 📸🔓\"",
    date: "1 Juillet 2026",
    description: "Le verrou du daguerréotypiste cachait un second loquet. Certains Héritiers pouvaient encore se voir refuser leur tout premier portrait, masqué ou non, malgré la réparation précédente — un rouage plus discret de la serrure exigeait lui aussi d'être huilé. C'est désormais chose faite : quiconque dépose un portrait pour la première fois, ou en remplace un déjà en place, y parvient sans encombre.",
    changes: [
      "📸 **Le second verrou huilé :** Le remplacement d'un portrait (dépôt par-dessus un ancien, ou tout premier dépôt) pouvait encore être refusé par un rouage de sécurité oublié dans la réparation précédente. Corrigé : l'ajout et le remplacement de portrait, masqué ou dévoilé, fonctionnent désormais dans tous les cas.",
      "🧪 **397 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.32 - \"Le Cachet du Correspondant 📠✅\"",
    date: "1 Juillet 2026",
    description: "Le Télégraphe reconnaît enfin sa propre écriture. Jusqu'ici, envoyer une missive à un correspondant faisait parfois réapparaître, un instant plus tard, la petite pastille du canal comme si un nouveau message était arrivé — alors qu'il ne s'agissait que de la sienne. Le facteur pneumatique sait désormais reconnaître l'encre de son expéditeur : plus aucune correspondance ne se signale non lue à celui qui vient de l'écrire.",
    changes: [
      "📠 **Fini la fausse pastille :** Un canal de correspondance privée ne se marque plus comme non lu après l'envoi de son propre message — le curseur de lecture suit désormais correctement la dernière missive, qu'elle vienne de soi ou d'un correspondant.",
      "🎫 **Même correction pour les tickets de support :** Un nouveau signalement au Bureau des Anomalies n'apparaît plus non lu pour celui qui vient de le rédiger.",
      "🧪 **397 Sentinelles — toujours en faction, aucune régression (nouveau test de non-régression sur le Télégraphe).**",
    ]
  },
  {
    version: "17.4.31 - \"Le Sceau du Daguerréotypiste 📸🔐\"",
    date: "1 Juillet 2026",
    description: "Depuis le déménagement des archives vers leur nouveau coffre-fort, le daguerréotypiste refusait obstinément tout nouveau portrait — un garde trop zélé, oublié en chemin lors du déménagement, verrouillait la porte à triple tour sans laisser entrer personne, pas même le propriétaire des lieux. Chaque Héritier peut désormais confier son visage, masqué ou dévoilé, au Grimoire sans se heurter à ce mur invisible.",
    changes: [
      "📸 **Le portrait retrouve sa serrure :** Corrigé un verrou de sécurité oublié lors du déménagement des archives vers leur nouveau coffre — plus aucun dépôt de portrait n'était possible depuis le 28 Juin, pour aucun Héritier. Chacun ne peut désormais déposer un portrait que dans son propre coffret, comme prévu à l'origine.",
      "🐛 **Le greffier des anomalies retrouve sa plume :** Le même verrou bloquait aussi l'envoi de captures d'écran lors d'un signalement de bug au Bureau des Anomalies — réparé du même geste.",
      "🧪 **396 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.30 - \"Le Premier Numéro 🗞️🔍\"",
    date: "1 Juillet 2026",
    description: "La Gazette ne commençait plus par le 1er Novembre 1899, mais par... rien, puisqu'elle s'ouvrait toujours sur le 26 Novembre. Désormais, le premier numéro que feuillette l'Héritier est celui de la première date réellement disponible en base — que ce soit un 1er Octobre, un 15 Novembre ou un 3 Décembre. Le calendrier et la navigation respectent cette nouvelle borne, et si la base est vide, la Gazette attend patiemment que l'on dépose les premiers articles avant de dérouler ses pages.",
    changes: [
      "🗞️ **Première date dynamique :** La Gazette ne démarre plus sur le 26 Novembre 1899 figé. Elle interroge la base pour trouver la première date où des articles existent, et pose dessus son regard inaugural.",
      "📅 **Navigation respectueuse des archives :** Les boutons Jour précédent et le calendrier ne permettent plus de remonter avant la première date disponible — fin du message « Les archives débutent en novembre 1899 » quand on avait déjà des pages bien avant.",
      "🔄 **Calendrier synchrone :** Le popover calendrier s'ouvre désormais sur le mois de la première date disponible, et non plus systématiquement sur Novembre 1899.",
      "⏳ **Chargement patient :** Un écran « Chargement de la Gazette... » apparaît le temps d'interroger la base — plus de faux départ sur une date par défaut qui n'existe peut-être pas.",
      "🧪 **396 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.29 - \"L'Étiquette de la Table 🍽️👑\"",
    date: "1 Juillet 2026",
    description: "Le Générateur de Menu apprend les bonnes manières. Un jambon de campagne ou un gratin dauphinois n'ont rien à faire sur la table d'un grand dîner aristocratique — désormais, le tirage en tient compte. Les fromages trop rustiques cèdent leur place aux classiques des salons parisiens, deux grosses pâtisseries ne se bousculent plus dans le même repas, et une table dont l'introduction évoque les armoiries familiales se pare automatiquement des mets les plus nobles. Un détail technique corrigé au passage : le service Légume ne tombe plus jamais vide.",
    changes: [
      "🍽️ **Hors-d'œuvre dignes du rang :** Jambon, rillettes, crudités et harengs cèdent la place aux mets cuisinés (escargots, asperges, pâté en croûte...) lors d'un dîner ou d'un banquet de grande bourgeoisie ou d'aristocratie.",
      "🥔 **Légumes sans rusticité :** Le gratin dauphinois et le pot-au-feu ne sortent plus à une table de haut rang — et le service Légume ne tombe désormais plus jamais vide, quel que soit le croisement saison/niveau demandé.",
      "🧀 **Le plateau des salons parisiens :** Munster, Livarot, Reblochon, Comté et Beaufort s'effacent devant le Brie de Meaux, le Roquefort, le Camembert et le Mont-d'Or pour les tables de grande bourgeoisie et d'aristocratie.",
      "🍰 **Jamais deux grosses pâtisseries :** Si l'entremets tiré est déjà généreux (soufflé, riz à l'impératrice, pudding...), le dessert se fait léger — corbeille de fruits de saison, assortiment de macarons, chocolats fins ou petits fours secs, quatre nouvelles propositions rejoignant le répertoire.",
      "👑 **Le ton donne le rang :** Une introduction évoquant les armoiries ou l'ancienneté de la maison verrouille désormais la table sur l'aristocratie pour le choix des plats, y compris à travers les retirages.",
      "🧪 **396 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.28 - \"Le Festin des Belles Heures 🍽️🕯️\"",
    date: "30 Juin 2026",
    description: "Les Héritiers reçoivent les clés des cuisines de la Belle Époque. Un nouvel outil compose, sur simple demande, un menu complet et cohérent — du petit-déjeuner populaire au grand banquet aristocratique — selon la saison, l'heure du repas, la bourse de la maisonnée et le nombre de convives attablés. Chaque plat peut être tenté au jeu d'un dé, comme un sort de cuisine : succès éclatant, petit ratage sans gravité, ou catastrophe culinaire. Et comme pour le Générateur de PNJ, la communauté est invitée à enrichir le garde-manger commun de ses propres recettes, sous l'œil des Gardiens.",
    changes: [
      "🍽️ **Générateur de Menu :** Nouvel outil accessible depuis la page Outils. Cinq critères — saison, type de repas, niveau financier, nombre de convives, niveau du cuisinier — composent un menu complet tiré d'un répertoire de près de 200 plats et de 43 compositions de repas, du déjeuner populaire au grand dîner d'apparat.",
      "🎲 **Le sort de la cuisine :** Chaque plat peut être soumis à un jet de dé (1d10 + talent du cuisinier) face à sa difficulté. Quatre issues possibles, de la réussite éclatante à la catastrophe en cuisine, chacune contant sa propre petite histoire.",
      "🔄 **Trois niveaux de hasard :** Un nouveau tirage complet, un service entier qu'on recompose, ou un seul plat qu'on retire au sort — le menu se façonne aussi finement qu'on le souhaite.",
      "📜 **Quatre habits pour la table :** Le même menu se présente en simple liste, en carte de restaurant Belle Époque, avec les accords de vin suggérés, ou en récit gourmand pour planter le décor d'une scène.",
      "🖨️ **Copier, imprimer, conserver :** Le menu composé se copie en un clic, s'imprime proprement, ou se range dans ses souvenirs pour le ressortir à l'occasion.",
      "📮 **Le garde-manger s'ouvre à tous :** Comme pour les PNJ, chaque Héritier peut proposer un nouveau plat au corpus commun ; les Gardiens valident depuis un nouvel onglet *Menus* du tableau de bord, avec la possibilité d'ajouter directement une recette de confiance.",
      "🧪 **382 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.27 - \"La Balance des Destins 🎭⚖️\"",
    date: "30 Juin 2026",
    description: "Le Générateur de PNJ apprend à peser les âmes. Chaque entrée reçoit un poids secret, de 1 à 10 : une nationalité française croise plus souvent le chemin qu'une nationalité lointaine, un métier courant pèse plus lourd qu'une rareté. Les Héritiers peuvent désormais enrichir les tables d'identité elles-mêmes — âge, sexe, genre, nationalité, situation matrimoniale et familiale — par le même circuit de propositions que les traits et secrets. Et quand un Gardien juge une évidence, un bouton émeraude lui permet d'ajouter ou corriger sans attendre.",
    changes: [
      "⚖️ **Poids des entrées :** Chaque ligne des tables porte maintenant un poids de 1 à 10. Le tirage aléatoire favorise les entrées les plus lourdes : un métier banal (poids 6) sortira trois fois plus souvent qu'une rareté (poids 2). Les nationalités aussi : française (6) est plus fréquente que japonaise (1).",
      "🎭 **Six nouvelles tables proposables :** Tranches d'âge, sexes, genres, nationalités, situations matrimoniales et familiales quittent le code pour rejoindre la base communautaire. Les Héritiers peuvent en proposer de nouvelles entrées, et les Gardiens les valider depuis l'onglet Tables.",
      "🟢 **Ajout direct des Gardiens :** Les super-administrateurs voient un bouton émeraude ✎ Modifier directement / ✓ Ajouter directement à côté de chaque entrée. Il contourne le circuit de validation et enregistre la modification en un clic dans la base.",
      "🧚 **Type de fée visible :** Dans le bandeau récapitulatif du Générateur, un badge violet ✦ indique maintenant le type de fée quand le mode Merveilleux est actif.",
      "📖 **Encyclopédie enrichie :** Les fiches des PNJ aléatoires affichent désormais leurs champs avec des noms soulignés, et les valeurs longues passent sur deux lignes plutôt que d'être tronquées.",
      "🔤 **Tables triées :** La liste des tables dans l'onglet Tables suit l'ordre alphabétique pour un repérage plus rapide.",
      "🧪 **364 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.26 - \"Le Prisme des Âmes ⚖️✨\"",
    date: "29 Juin 2026",
    description: "Chaque silhouette révèle désormais sa nature profonde. Les tables du Générateur s'ouvrent au masculin comme au féminin d'un simple geste, et chaque entrée porte en secret son poids — lumière ou ombre, d'un point à deux. Au tirage, ces poids se combinent en une jauge de tendance, de 1 à 10 : un personnage tout de bonté frôle le dix, un être de noirceur touche le fond, et la plupart des silhouettes de la Belle Époque se tiennent quelque part entre les deux. Pour affiner le corpus, chaque Héritier peut désormais proposer une correction d'une entrée existante, pré-remplie d'un clic.",
    changes: [
      "⚖️ **Polarité de chaque entrée :** Traits, motivations, secrets et comportements sont désormais codés sur une échelle à cinq niveaux — très positif, positif, neutre, négatif, très négatif. Dans les tables, un ou deux points émeraude à gauche signalent le clair, un ou deux points rose à droite le sombre. Les entrées neutres (la majorité) restent sans signe.",
      "✨ **Jauge de tendance 1-10 :** Après chaque génération, une barre colorée indique la résultante des entrées tirées — du bordeaux sombre au vert lumineux, en passant par l'ambre équilibré. La formule favorise les extrêmes réels : un personnage entièrement positif atteint 10, un personnage entièrement négatif tombe à 1, et le centre (5) correspond à un équilibre parfait.",
      "🌸 **Slider masculin / féminin :** En tête de l'onglet Tables, deux boutons basculent l'affichage de toutes les entrées entre leur forme masculine et féminine. Les 85 traits de caractère, les motivations, les secrets et les comportements ont reçu leurs formes féminines là où elles diffèrent.",
      "✏️ **Corriger une entrée existante :** Un petit bouton d'édition apparaît au survol de chaque entrée. D'un clic, le formulaire se pré-remplit avec le texte et la polarité de l'entrée — la correction suit le même circuit de validation Gardien que les nouvelles propositions.",
      "🎨 **Nouvelle présentation des tables :** La grille numérotée laisse place à deux colonnes avec alternance de fond. Les dots de polarité encadrent chaque entrée, et le survol révèle le bouton de correction.",
      "🧪 **364 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.25 - \"La Bourse des Silhouettes 📮🗳️\"",
    date: "29 Juin 2026",
    description: "Le Générateur de PNJ ouvre ses archives au public. Tout Héritier initié peut désormais proposer une nouvelle entrée dans n'importe quelle table — un trait de caractère inédit, un secret jamais entendu, un métier oublié de la Belle Époque — et les Gardiens valident depuis leur tableau de bord avant que l'entrée rejoigne le corpus commun. Les formes masculines et féminines s'enregistrent séparément quand elles diffèrent, et les propositions refusées restent conservées avec leur motif. À chaque tirage, le générateur pioche désormais dans le corpus collectif autant que dans le corpus fondateur.",
    changes: [
      "📮 **Propositions communautaires :** Tout utilisateur connecté peut proposer une entrée dans les 8 tables du générateur (traits, apparences, motivations, secrets, phobies, hobbies, comportements, métiers). Le formulaire — directement sur /generateur — accepte une forme masculine et, si nécessaire, une forme féminine distincte.",
      "🗳️ **Validation Gardien :** Les propositions soumises restent en attente jusqu'à validation. Les Gardiens approuvent ou refusent depuis un nouvel onglet *Tables PNJ* dans le tableau de bord admin, avec possibilité d'indiquer un motif de refus.",
      "🔀 **Fusion corpus fondateur + corpus communautaire :** À chaque génération ou reroll, les entrées approuvées en base rejoignent le pool hardcodé — pas de remplacement, seulement de l'enrichissement.",
      "📋 **Suivi personnel :** Chaque Héritier voit ses propres propositions (en attente ou refusées) sous le formulaire, avec leur statut.",
      "🔒 **Sécurité RLS :** Les entrées approuvées sont visibles de tous les initiés ; les entrées en attente ne sont visibles que par leur auteur. Seuls les Gardiens peuvent modifier le statut.",
      "🧪 **364 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.24 - \"L'Art de la Rencontre 🎭🎲\"",
    date: "29 Juin 2026",
    description: "Le Générateur de Personnages Non-Joueurs quitte sa chambre d'enfant pour entrer dans la grande salle. Inspiré des tables de Central Casting, il tire ses silhouettes depuis un corpus de 85 traits de caractère, 40 apparences, 27 motivations et 27 secrets — avec une distribution en cloche qui favorise les tempéraments équilibrés sur les extrêmes. Trois nouveaux champs font leur entrée — peur, passion, comportement distinctif — et le secret s'adapte désormais au métier du personnage à travers huit catégories thématiques. Accordé au sexe du PNJ, le générateur ne produira plus jamais un homme nommé \"veuve de haut rang\". La barre de navigation se simplifie : Gazette, Carte et Générateur rejoignent une page hub commune, prête à accueillir de nouveaux outils.",
    changes: [
      "🎭 **Générateur de PNJ enrichi (Central Casting) :** Tables réécrites depuis le supplément Central Casting — 85 traits (contre 30), 40 apparences (contre 16), 27 motivations et 27 secrets (contre 14 chacun). Distribution en cloche sur les traits : les tempéraments équilibrés sont 2-3× plus fréquents que les extrêmes.",
      "🎲 **Trois nouveaux champs :** Peur / Phobie (30 entrées), Passion / Passe-temps (25 entrées), Comportement distinctif (25 entrées) — disponibles en mode Réel, avec reroll individuel pour chacun.",
      "🔗 **Chaînage secret / métier :** Le secret s'adapte au métier tiré — 8 catégories thématiques (médecin, juridique, presse, arts, occultisme, commerce, militaire, religion) avec un pool spécialisé à 60 %, le pool général à 40 % pour éviter la prévisibilité.",
      "⚖️ **Accord grammatical du genre :** Métiers, situations matrimoniales et familiales s'accordent automatiquement avec le sexe du PNJ. Les paires {m, f} sont résolues à la génération et au reroll — plus de \"veuve de haut rang\" pour un personnage masculin.",
      "🗂️ **Page hub Outils :** Gazette, Carte et Générateur PNJ quittent la barre de navigation pour rejoindre une page dédiée /outils — un seul bouton, extensible sans toucher à la barre principale.",
      "🧪 **364 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.23 - \"Le Passeur de Mémoires 📦📊\"",
    date: "28 Juin 2026",
    description: "Les souvenirs retrouvent leur demeure. Soixante-huit portraits et captures, bloqués dans l'ancienne salle des archives depuis que l'egress était épuisé, ont été transbahutés jusqu'à la nouvelle demeure de prod — les visages des Héritiers sont de retour. L'onglet Métriques, muet depuis des semaines, reprend la parole : une clause PostgreSQL ambiguë cassait silencieusement les comptages communautaires. La Carte de Paris gagne en légèreté, et la Féérie comme le Masque affichent enfin leurs boutons d'évolution en toutes circonstances.",
    changes: [
      "📦 **Migration des archives accomplie :** 48 portraits et 20 captures de bugs, immobilisés dans l'ancienne base de données depuis l'épuisement de l'egress, ont été rapatriés dans la base de prod. Les visages des Héritiers sont de retour sur leurs fiches.",
      "📊 **Métriques communautaires restaurées :** L'onglet Métriques était silencieux depuis plusieurs semaines. Cause : une mise à jour PostgreSQL avait durci la résolution d'un alias dans un `GROUP BY`, cassant silencieusement la fonction `get_community_stats_detail`. Distribution des fées, profils majeurs/mineurs et activité récente sont de retour.",
      "🗺️ **Carte de Paris allégée :** Le label « Outils » et le message d'aide ont été supprimés du panneau latéral — moins de bruit visuel, même fonctionnalité.",
      "📍 **Ajout de lieu sans doublon :** Le champ adresse disparaît du formulaire d'ajout (il doublonnait la barre de recherche du haut). L'adresse géocodée reste disponible en mode édition dans la modale.",
      "✨ **Féérie & Masque — boutons toujours visibles :** Les boutons « Améliorer » s'affichent désormais en permanence, simplement désactivés quand l'XP est insuffisant — comme tous les autres boutons de caractéristiques.",
      "🧪 **364 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.22 - \"Le Cartographe Méticuleux 🧭🔍\"",
    date: "18 Juin 2026",
    description: "La Carte de Paris s'aventure au-delà de ses propres frontières : chercher une adresse n'oblige plus à rester dans les murs de la capitale, tout en gardant Paris comme terrain de prédilection par défaut. Et puisque le diable se cache dans les détails, une dizaine d'imperfections discrètes ont été polies : la liste des lieux et les épingles de la carte racontent enfin la même histoire, une suppression demande désormais confirmation, le mode de déplacement personnalisé se laisse enfin découvrir, et le panneau latéral se replie élégamment sur les petits écrans.",
    changes: [
      "🧭 **Recherche d'adresse libérée :** Elle ne se limite plus à Paris intra-muros — toute adresse peut désormais être trouvée, avec une préférence parisienne conservée par défaut quand la ville n'est pas précisée.",
      "🗺️ **Carte et liste enfin synchronisées :** Filtrer la liste des lieux par nom ou par type filtre désormais aussi les épingles affichées sur la carte.",
      "🛑 **Suppression d'un lieu : confirmation requise :** Un second clic est désormais nécessaire pour supprimer un lieu — plus de disparition accidentelle d'un repère précieux.",
      "🚀 **Mode de déplacement personnalisé mis en lumière :** Une astuce apparaît au bon moment pour découvrir qu'on peut configurer son propre moyen de transport (vitesse, vol d'oiseau ou non) sur la Carte.",
      "🔍 **Recherche d'adresse dédoublonnée :** Une seule recherche reste affichée une fois le formulaire d'ajout de lieu ouvert, au lieu de deux quasi identiques.",
      "🧷 **Itinéraire : un clic suffit :** Choisir une adresse dans les résultats de recherche pose désormais directement le point de départ ou d'arrivée d'un itinéraire.",
      "📱 **Panneau latéral repliable :** Sur mobile et tablette, la barre latérale de la Carte se replie en un panneau accessible d'un tap, laissant la carte respirer.",
      "♿ **Accessibilité — cibles, étiquettes et contrastes :** Boutons icône agrandis et nommés pour les lecteurs d'écran, textes secondaires remontés à un contraste conforme aux normes d'accessibilité.",
      "🧪 **364 Sentinelles (+5) — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.21 - \"L'État-Major et le Secret du Docte 🗺️🔐\"",
    date: "17 Juin 2026",
    description: "La Carte de Paris s'enrichit de deux apports restés trop longtemps dans l'ombre. Un véritable fond historique IGN — la Carte de l'État-Major (1820-1866) — s'ajoute aux tuiles modernes, avec un curseur glissant pour comparer les deux époques d'un geste. Et les Doctes gagnent un secret bien gardé : une bascule entre la vue de leur Cercle (ce que voient leurs joueurs) et leur vue Privée, où ne s'affichent que leurs propres repères confidentiels.",
    changes: [
      "🗺️ **Fond historique IGN (Nouveau) :** La Carte de l'État-Major (~1820-1866) de l'IGN Géoportail vient compléter le fond moderne CartoDB — aucune clé API requise. Trois modes : Historique seul, Comparer (slider), Actuelle seule.",
      "↔️ **Slider de comparaison :** Une poignée glissable (souris et tactile) découpe l'écran entre les deux époques, avec des étiquettes flottantes indiquant chaque côté. Un léger filtre sépia habille le fond historique.",
      "🔐 **Vue du Docte — Cercle / Privée (Nouveau) :** Les Doctes (propriétaires d'au moins un cercle) disposent d'une bascule dans la barre latérale. Vue Cercle : les repères publics + ceux du cercle choisi — exactement ce que voient leurs joueurs. Vue Privée : uniquement leurs propres repères confidentiels.",
      "🎯 **Sélecteur de cercle :** Un Docte de plusieurs cercles peut choisir lequel afficher en vue Cercle.",
      "🧪 **359 Sentinelles (+11) — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.20 - \"La Fiche du Docte 📜🔮\"",
    date: "16 Juin 2026",
    description: "L'Encyclopédie révèle ses pages les plus secrètes. Chaque espèce féérique gagne désormais sa propre Fiche du Docte — apparence, taille, reproduction, habitat, caractère, personnages célèbres — rédigée dans le Nuage et consultable par les seuls Initiés. Ces savoirs ne dormaient plus dans un parchemin figé : ils vivent maintenant en base, modifiables comme toute autre entrée de l'Encyclopédie, avec leurs propres propositions de correction.",
    changes: [
      "📜 **Fiche du Docte par espèce :** Sept champs narratifs (apparence, taille, reproduction, habitat, caractère, personnages célèbres, note du Docte) rejoignent chaque type de fée. Visibles uniquement par les Héritiers Initiés, dans la fiche de consultation comme dans le formulaire d'édition.",
      "🗄️ **Migration et backfill :** Les 26 espèces déjà décrites dans l'ancien grimoire statique (`FairyLore.js`) sont basculées en base Supabase — plus aucune dépendance à un fichier figé dans le code.",
      "✍️ **Propositions de correction étendues :** Les sept nouveaux champs lore entrent dans le circuit habituel des propositions de modification de l'Encyclopédie — un Initié qui corrige une Fiche du Docte suit le même chemin de validation que pour les autres savoirs.",
      "🧪 **348 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.19 - \"Le Soin du Détail ♿🧹\"",
    date: "16 Juin 2026",
    description: "Deux chantiers silencieux mais essentiels. L'Atelier referme le Chantier 2 de son grand plan de rangement : la formule alchimique des échanges d'XP est désormais partagée dans les Compétences Utiles. Côté accessibilité, quatre détails que les doigts et les touches perçoivent avant même les yeux — les boutons qui rétrécissaient jusqu'à l'imperceptible gagnent en substance, et les anneaux de focus reprennent leur place visible dans la navigation au clavier.",
    changes: [
      "🧹 **DRY Chantier 2 — xpTransaction clôturé :** `handleRangChange` dans les Compétences Utiles migré vers la formule commune. 6 tests unitaires dédiés. Les deux fonctions d'ajout/suppression de spécialité conservent leur LOG conditionnel — intentionnel, incompatible avec `xpTransaction`.",
      "⌨️ **A11y — Focus clavier (×2) :** Les boutons de navigation par date dans l'Actualité reçoivent un anneau de focus vert visible quel que soit leur état. Le sélecteur de tri des Compétences Utiles reçoit un anneau ambré.",
      "✋ **A11y — Cibles tactiles (×2) :** Le bouton « afficher/masquer mot de passe » passe de ~20×20px à ~28×28px (ajout de `p-1`). Les boutons « Mot de passe oublié » et « Retour à la connexion » gagnent `py-1` — hauteur minimale WCAG 2.5.8 respectée.",
      "🧪 **348 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.18 - \"La Main de l'Artisan 🔧\"",
    date: "16 Juin 2026",
    description: "Session d'artisanat pur. Trois gabarits réutilisables voient le jour dans les ateliers du Manoir — une barre de recherche, un panneau 'vide' et une barre d'onglets — qui viennent remplacer plus d'une centaine de lignes de boiseries identiques éparpillées d'une pièce à l'autre. Six fautes de protocole dans la hiérarchie des titres sont corrigées : les Héritiers naviguant au lecteur d'écran peuvent désormais traverser le Manoir sans perdre le fil. Dix chantiers de refactoring ont été passés en revue ; sept sont clôturés, trois reportés faute d'une convergence suffisante entre les implémentations.",
    changes: [
      "🗃️ **Gabarits UI mutualisés :** Trois composants communs — `SearchBar`, `EmptyState`, `TabBar` — absorbent les duplicatas dans 7 fichiers. Les onglets de l'Encyclopédie et du Suivi de Propositions, les écrans vides du Grimoire et les barres de recherche de l'administration parlent désormais d'une même voix.",
      "♿ **Accessibilité — Hiérarchie des titres :** 6 violations MODERATE résolues dans CharacterCard, Step1, StepCapacites, StepAtouts, StepCompetencesLibres et StepRecapitulatif. Les balises h3 sans parent h2 sont promues h2 — zéro changement visuel, navigation lecteur d'écran réparée.",
      "📋 **Audit DRY complet :** Chantiers 1–10 évalués et documentés. RangStepper, BudgetCounter, Badge/Chip et ButtonGroup jugés 'trop divergents' après examen du code réel. Seul ch.2 (xpTransaction) reste actif.",
      "🧪 **342 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.17 - \"L'Estampe Belle Époque 🗺️🎨\"",
    date: "15 Juin 2026",
    description: "La Carte de Paris revêt enfin les couleurs de son époque. Un filtre sépia enveloppe les tuiles cartographiques d'une patine Belle Époque — chaud, légèrement assombri, comme une photographie ancienne. Un bouton permet d'afficher les rues actuelles en surimpression, pour comparer le Paris de 1900 au tracé moderne. La navigation est libre, sans borne géographique. Sous le capot, le premier chantier DRY se referme : un utilitaire commun absorbe les blocs try/catch/finally disséminés dans les hooks de données.",
    changes: [
      "🗺️ **Carte Belle Époque :** Les tuiles cartographiques s'enveloppent d'un filtre sépia — l'effet d'une estampe ancienne plutôt que d'une carte en couleur.",
      "🔀 **Toggle rues actuelles :** Un bouton dans la barre latérale permet d'afficher ou de masquer les noms de rues contemporains en surimpression, pour comparer le Paris de 1900 au tracé d'aujourd'hui.",
      "🧭 **Navigation libre :** La carte ne se limite plus aux murs de Paris intra-muros — on peut explorer les faubourgs sans être bloqué par une frontière invisible.",
      "🧹 **DRY Chantier 1 — withLoading :** Utilitaire async partagé qui absorbe le pattern setLoading/try/catch/finally dans 5 fonctions (useSnapshots, useEncyclopedia, useTelegraphe). 5 tests dédiés. Zéro régression.",
      "🧪 **342 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: "17.4.16 - \"Le Regard de la Communauté 🌐\"",
    date: "15 Juin 2026",
    description: "La page Communauté & Métriques s'ouvre désormais à tous les Héritiers sans restriction. Les distributions de types de fées, de profils et l'activité de la communauté sont calculées sur l'ensemble du corpus — plus seulement sur ce que chacun peut voir. Une seule requête sécurisée côté serveur bypasse les règles de visibilité et renvoie l'image globale du Manoir. Par ailleurs, Vitest n'inspecte plus les chantiers temporaires ouverts en parallèle.",
    changes: [
      "🌐 **Métriques globales pour tous :** La page Communauté (types de fées, profils majeurs/mineurs, activité des 30 derniers jours) affiche désormais les données de l'ensemble du Manoir pour tout Héritier connecté — et non plus uniquement les personnages visibles selon les droits de chacun.",
      "⚙️ **Nouvelle RPC `get_community_stats_detail` :** Fonction SQL SECURITY DEFINER qui court-circuite la RLS et renvoie les statistiques agrégées en une seule passe serveur.",
      "🧪 **Vitest ne fouille plus les chantiers :** `.claude/**` est exclu de la découverte de tests — plus de faux échecs liés aux worktrees parallèles.",
      "🧪 **337 Sentinelles — toujours en faction, aucune régression.**",
    ]
  },
  {
    version: '17.4.15 - "Le Bon Pas 🚶"',
    date: '14 Juin 2026',
    description: 'Les itinéraires retrouvent leurs justes proportions. Le temps de marche était calculé depuis le serveur OSRM avec une vitesse aberrante (~29 km/h) ; il est désormais déduit de la distance route à 5 km/h — comme tous les autres modes. Un promeneur de 1900 met maintenant 2h 38min pour traverser 13 km de Paris, et non 27 minutes.',
    changes: [
      '🚶 **Temps à pied corrigé :** La durée de marche était calculée par l\'API OSRM à une vitesse incohérente (~29 km/h). Elle est maintenant calculée sur la distance route à 5 km/h, en cohérence avec les autres modes de transport. Les proportions entre la marche, le fiacre, le cheval et le vélo sont désormais sensées.',
      '🧪 **336 Sentinelles — toujours en faction, aucune régression.**',
    ]
  },
  {
    version: '17.4.14 - "La Clé Retrouvée 🗝️"',
    date: '14 Juin 2026',
    description: 'Un héritier ne peut plus se retrouver bloqué devant la porte du Manoir faute de se souvenir de sa clé. Le lien "mot de passe oublié" envoyé par courriel mène désormais directement à un formulaire sécurisé pour en choisir un nouveau — et non plus à la page d\'accueil silencieuse.',
    changes: [
      '🗝️ **Réinitialisation de mot de passe fonctionnelle :** Le lien reçu par courriel ouvre désormais un formulaire dédié permettant de saisir et confirmer un nouveau mot de passe. Une fois validé, la session est refermée proprement et l\'Héritier peut se reconnecter.',
      '🧪 **336 Sentinelles — toujours en faction, aucune régression.**',
    ]
  },
  {
    version: '17.4.13 - "La Carte Vivante 🗺️🎨"',
    date: '14 Juin 2026',
    description: 'La Carte de Paris s\'enrichit dans ses moindres détails. Les épingles parlent désormais d\'elles-mêmes : chaque type de lieu arbore son emoji, sa forme et sa couleur propres — que l\'on peut personnaliser à loisir. Les fiches affichent l\'adresse du lieu, modifiable directement pour déplacer l\'épingle sur la carte. Côté itinéraires, cinq modes de transport de l\'époque s\'offrent en onglets — du promeneur au cavalier, du vélocipédiste au motocycliste — avec la distance à vol d\'oiseau en regard, et la possibilité de définir son propre mode de déplacement.',
    changes: [
      '📍 **Épingles expressives :** Chaque type de POI affiche son emoji (🏛️ lieu, 🎭 événement, 👤 personnage, 🔮 cercle, ⭐ point d\'intérêt) dans une épingle dont on peut choisir la forme (goutte, cercle, étoile, diamant, bouclier) et la couleur librement.',
      '🏠 **Adresse dans la fiche POI :** L\'adresse est affichée dans la carte de détail de chaque lieu. En mode modification, un champ adresse permet de géocoder une nouvelle rue — le résultat déplace automatiquement l\'épingle sur la carte et centre la vue.',
      '🗺️ **Sélection POI depuis la liste en mode Itinéraire :** Les épingles dans la liste latérale agissent comme points de départ (🟢) ou d\'arrivée (🔴) sans avoir à cliquer sur la carte.',
      '🔍 **Résultats de recherche lisibles :** La liste des suggestions défile dans une zone contenue, et chaque adresse s\'affiche en entier (plus de troncature).',
      '🐎 **Cinq modes de transport en onglets :** 🚶 À pied (OSRM) · 🐎 Cheval (17 km/h) · 🐴 Fiacre (12 km/h) · 🚲 Vélo (14 km/h) · 🏍️ Moto (20 km/h, limite Paris 1900). Distance route et distance vol d\'oiseau affichées simultanément.',
      '⚙️ **Mode de déplacement personnalisé :** Chaque joueur peut définir son propre mode (nom, emoji, vitesse en km/h) avec option "En vol" — la durée est alors calculée sur la distance à vol d\'oiseau, pas sur les rues. Sauvegardé en base par utilisateur.',
      '🧪 **336 Sentinelles — toujours en faction, aucune régression.**',
    ]
  },
  {
    version: '17.4.12 - "L\'Arpenteur de Paris 📍🔍"',
    date: '14 Juin 2026',
    description: 'La Carte de Paris gagne en précision et en lisibilité. Le glissement du curseur temporel révèle enfin les rues de 1900 telles qu\'elles étaient — l\'image historique s\'impose tandis que les étiquettes modernes s\'effacent. Les Héritiers épinglent leurs lieux d\'un simple nom de rue, voient la liste s\'organiser en accordéons par catégorie et la filtrent en un mot. La modale de détail surgit devant la carte au lieu de se terrer derrière. Et les itinéraires s\'enchaînent en cliquant directement sur les épingles.',
    changes: [
      '🗺️ **Curseur temporel opérationnel :** Le glissement "Moderne → 1900" affiche désormais de vraies tuiles historiques OpenHistoricalMap (paramètre `date=1900-01-01` manquant corrigé). En parallèle, les noms de rues modernes s\'estompent proportionnellement — à fond "1900", seule la carte d\'époque reste visible.',
      '📍 **Placement POI par adresse :** En mode "Ajouter un lieu", la barre de recherche devient "Adresse du lieu". Taper "38 rue Madame" et cliquer sur le résultat pose l\'épingle aux coordonnées exactes et pré-remplit le nom — numéro + nom de rue extraits automatiquement.',
      '🔵 **Visibilité des POI :** Chaque lieu porte désormais un niveau de visibilité — Public (visible par tous), Cercle (membres du cercle choisi seulement), Privé (créateur seul), Admin (gardiens seuls). RLS Supabase mis à jour. Les POIs existants passent en Admin par précaution. Les doctes de cercle peuvent modifier les POIs de leur cercle.',
      '🪟 **Modale POI au premier plan :** La fenêtre de détail s\'affichait derrière les tuiles (z-index Leaflet > z-50 Tailwind). Rendue via `createPortal` directement dans `document.body` — elle passe désormais au-dessus de tout.',
      '🧭 **Itinéraire via épingles :** En mode Itinéraire, cliquer sur un marqueur existant l\'utilise directement comme point de départ ou d\'arrivée.',
      '🎯 **Centrage automatique :** Cliquer sur un lieu dans la liste ou sur un marqueur centre et zoome la carte sur ce point.',
      '📂 **Accordéons par type :** La liste s\'organise en groupes repliables — Lieux, Événements, Adresses personnages, Cercles, Points d\'intérêt — avec pastille colorée et compteur.',
      '🔍 **Filtre texte + type :** Barre de recherche temps réel sur le nom + sélecteur de type. Les deux filtres se combinent.',
      '🧪 **336 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.4.11 - "Le Plan de Paris 🗺️✨"',
    date: '14 Juin 2026',
    description: 'Paris 1900 s\'ouvre sous les yeux des Héritiers : une carte interactive superpose le tracé historique des rues à une lecture moderne, et permet de planter ses propres repères — lieux de rendez-vous, adresses de personnages, cercles secrets, événements marquants. Deux points posés, et un itinéraire à pied ou en fiacre se dessine, chronométré. En parallèle, les Héritiers qui portent un journal d\'XP incomplet peuvent désormais interpeller l\'Administrateur d\'un simple clic — la demande lui parvient aussitôt, signalée par un compteur orange sur le tableau de bord.',
    changes: [
      '🗺️ **Carte de Paris 1900 (Nouveau) :** Une page dédiée accessible depuis la barre de navigation. Elle superpose les tuiles historiques OpenHistoricalMap (rues de 1900) sur un fond CartoDB lisible, avec un curseur d\'opacité pour doser entre fidélité historique et repérage contemporain.',
      '📍 **Points d\'Intérêt (POI) :** Les Héritiers et les Gardiens peuvent placer des marqueurs sur la carte — Lieux (brun), Événements (rouge), Adresses de personnages (bleu), Cercles (violet), Points d\'intérêt (vert). Chaque POI s\'enregistre en base Supabase, avec nom, description, et liens optionnels vers un personnage ou un cercle.',
      '🧭 **Itinéraires rues à rues :** En mode Itinéraire, deux clics suffisent pour tracer un chemin réel le long des artères parisiennes (OSRM). Le panneau affiche la distance, le temps à pied et le temps en fiacre (12 km/h).',
      '🔍 **Recherche d\'adresse :** Une barre de recherche Nominatim permet de trouver n\'importe quelle adresse parisienne de 1900 et de centrer la carte dessus.',
      '🔴 **Badge "Journal à faire réparer par l\'admin" :** Le badge s\'est métamorphosé — plus grand, bordure épaisse, animation pulsante. Il s\'affiche désormais pour les joueurs non-administrateurs dont le journal XP est détecté incomplet, pas seulement pour les Gardiens.',
      '✉️ **Demande de réparation joueur :** Un clic sur le badge ouvre une modale de confirmation. La demande s\'enregistre en base (`journal_repair_requests`) et déclenche un compteur orange pulsant sur le bouton Communauté du Gardien.',
      '🔕 **Badge "Journal complet" supprimé :** Il ne s\'affichait que pour les admins et n\'apportait aucune valeur — retiré définitivement.',
      '⚙️ **Infrastructure :** Deux nouvelles tables Supabase — `map_points` (POIs de la carte) et `journal_repair_requests` (demandes de réparation joueur) — avec RLS en bonne et due forme. Le bouton "Nouveau" a quitté la barre de navigation surchargée pour rejoindre la rangée des onglets.',
      '🧪 **336 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.4.10 - "La Clé du Casino 🎲🗝️"',
    date: '11 Juin 2026',
    description: 'Le lanceur de dés apprend la politesse. Désormais, la touche Échap referme la table de jeu, le focus reste bien enfermé dans la salle tant qu\'on n\'a pas quitté, et retrouve sagement son chemin vers le bouton des dés une fois la séance terminée. Les oreilles électroniques des lecteurs d\'écran peuvent enfin jouer sans se perdre.',
    changes: [
      '🎲 **DiceRoller — Esc :** La touche Échap ferme maintenant la modale du lanceur de dés.',
      '⌨️ **DiceRoller — focus trap :** La navigation clavier (Tab / Shift+Tab) reste confinée dans la modale tant qu\'elle est ouverte.',
      '🎯 **DiceRoller — retour focus :** À la fermeture, le focus revient automatiquement sur le bouton flottant des dés.',
      '🏷️ **DiceRoller — sémantique :** La modale reçoit `role="dialog"` et `aria-modal="true"`.',
      '🔍 **Audit compatibilité :** Nouveau test Playwright `audit-compat.spec.js` — contraste couleur, simulation daltonisme, navigation clavier, zoom 320px, tailles cibles tactiles. Rapport HTML généré automatiquement.',
    ]
  },
  {
    version: '17.4.9 - "Le Grimoire Sonore 🔊✨"',
    date: '11 Juin 2026',
    description: 'Le Grimoire apprend à parler. Un grand chantier d\'accessibilité ouvre les portes de l\'Atelier aux Héritiers qui naviguent au son plutôt qu\'à la vue : balises ARIA sur tous les boutons d\'icône, noms accessibles sur tous les sélecteurs, landmarks HTML structurant la page, et méta-viewport autorisant enfin le zoom. Sur treize écrans audités, onze affichent désormais zéro violation critique — une réduction de 91 % des infractions relevées.',
    changes: [
      '🔊 **Accessibilité — boutons icône :** Plus de trente boutons ne portant qu\'une icône reçoivent un `aria-label` descriptif — PDF, JSON, visibilité, Grimoire, Dés, Télégraphe, Recadrage portrait, contrôles +/− des caractéristiques et compétences, actions de Vie Sociale.',
      '🏷️ **Accessibilité — sélecteurs nommés :** Neuf éléments `<select>` sans label formel (Compétences Utiles, Futiles, Personnalisation, Langues) reçoivent un `aria-label` contextualisé.',
      '🗺️ **Accessibilité — structure de page :** L\'en-tête devient `<header>`, le contenu principal devient `<main>`. La page de connexion obtient son propre `<main>`. Le `<main>` interne de la Forge est converti en `<section>` pour éviter les doublons.',
      '📐 **Accessibilité — meta-viewport :** Suppression de `maximum-scale=1, user-scalable=no` dans `index.html` — le zoom est désormais libre sur mobile.',
      '🧪 **Tests E2E smoke :** Un test Playwright crée une fée complète de zéro — héritage, capacités, pouvoirs, atouts, caractéristiques, profils, compétences, vie sociale, personnalisation — puis la scelle et la rend publique.',
    ]
  },
  {
    version: '17.4.8 - "L\'Archiviste du Nuage 📚⚡"',
    date: '10 Juin 2026',
    description: 'Le Nuage opère une grande séparation des charges : les Archives de Référence (types de fées, profils, compétences, items sociaux, encyclopédie) quittent le Contexte du Personnage pour rejoindre leur propre Greffe dédié. React Query devient l\'Archiviste officiel, mémorisant les données pendant dix minutes sans interroger Supabase — la première consultation reste la seule nécessaire. Le Contexte du Personnage, allégé de ce fardeau encyclopédique, ne gouverne plus désormais que l\'état mutable du Héritier en cours de forge.',
    changes: [
      '📚 **GameDataContext (Nouveau) :** Les données de jeu statiques — types de fées, profils, compétences, items sociaux, badges, encyclopédie — migrent du CharacterContext vers un contexte dédié. Vingt-six fichiers abandonnent `const { ..., gameData } = useCharacter()` au profit de `const { gameData } = useGameDataContext()` — responsabilités clairement séparées.',
      '⚡ **React Query remplace le cache localStorage artisanal :** Le système maison (`LOCAL_CACHE_KEY`, `CACHE_TTL_MS`, `isCacheFresh`, `loadCoreGameData`, `loadHeavyLoreData`) cède la place à `@tanstack/react-query`. Un seul `Promise.all` charge les sept sources en parallèle. `staleTime: 10 min`, `gcTime: 30 min` — plus besoin de touches manuelles au localStorage.',
      '🔒 **Chargement gardé par l\'authentification :** Le fetch des archives de jeu ne démarre qu\'après connexion. `GameDataProvider` lit le cache React Query sans déclencher de requête — aucun appel RLS avant que le Sceau d\'identité ne soit posé.',
      '🧹 **CharacterContext allégé :** `gameData` et `setGameData` disparaissent entièrement du Contexte du Personnage. Il ne gouverne plus que l\'état mutable : `character`, `dispatchCharacter`, `isReadOnly`.',
      '🧪 **336 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.4.7 - "Le Verrou des Archives 🔒📜"',
    date: '10 Juin 2026',
    description: 'L\'Atelier refusait obstinément de se laisser visiter avant d\'avoir tout rangé — mais ses portes s\'ouvraient trop tôt, laissant entrer les Héritiers alors que les grands registres féeriques n\'étaient pas encore déposés sur les pupitres. Désormais le portail reste clos jusqu\'à ce que la dernière archive soit en place. Un chronomètre discret sur l\'écran d\'attente mesure le temps de déchiffrage, pour que l\'on sache combien de secondes le Nuage a besoin de patience.',
    changes: [
      '🔒 **App verrouillée pendant le déchiffrage complet :** L\'écran de chargement reste affiché jusqu\'à ce que toutes les données féeriques soient prêtes (types, capacités, pouvoirs, compétences, items sociaux). Sur cache frais (< 10 min), l\'ouverture reste instantanée. Sur cache périmé ou premier démarrage, aucune interaction n\'est possible avant que les archives soient pleinement accessibles.',
      '⏱️ **Chronomètre de déchiffrage :** Un compteur en secondes s\'affiche sous le message d\'attente uniquement lors du chargement des données lourdes, pour mesurer le temps réel à l\'usage.',
      '🧪 **345 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.4.6 - "Les Comptes du Mortel 🧍📊"',
    date: '10 Juin 2026',
    description: 'Un double oubli rattrapé : le calculateur de l\'Humain pur écrasait en silence les rangs de compétences futiles qu\'on lui investissait — le bouton + décomptait bien les points, mais le score restait figé à zéro, comme si la dépense avait été avalée par un gouffre invisible. En parallèle, le tableau de bord des votes de numérisation se dépolluait enfin de ses vieilles demandes déjà honorées, et les portes du Nuage — longtemps verrouillées en production depuis la grande migration — ont été rouverts pour de bon.',
    changes: [
      '🧍 **Scores futiles des Humains purs réparés :** Investir des points dans une compétence futile se reflète maintenant dans le score affiché. Le calculateur humain pur écrasait `futilesTotal` avec un objet vide à chaque recalcul — les rangs investis sont désormais lus depuis `competencesFutiles.rangs` et retranscrits fidèlement.',
      '🗳️ **Demandes de vote filtrées automatiquement :** Les journées déjà numérisées disparaissent d\'elles-mêmes du tableau de bord des votes. À chaque rafraîchissement, les dates présentes dans les archives sont exclues de la liste — seules les demandes encore en attente de numérisation restent visibles.',
      '🏗️ **Build Vercel rétabli :** La migration CRA → Vite avait oublié de graver `index.html` et `src/index.jsx` dans le dépôt. Les builds locaux fonctionnaient (Vite lisait le disque), mais Vercel clonait depuis git HEAD et échouait silencieusement depuis cinq commits. Les fichiers d\'entrée sont désormais bien inscrits dans les archives.',
      '🧪 **345 Sentinelles — 3 nouvelles recrues pour les futiles des humains purs.',
    ]
  },
  {
    version: '17.4.5 - "Le Nuage Sans Mirage 🌫️⚡"',
    date: '10 Juin 2026',
    description: 'Le Nuage souffrait de mirages : au premier démarrage, un Héritier pouvait commencer à forger son identité alors même que les données féeriques n\'étaient pas encore déchiffrées, causant des incohérences spectrales. Le Nuage est désormais discipliné — il attend d\'avoir tout son savoir avant d\'ouvrir les portes du créateur, et les quatre grandes Consultations des types de fées partent maintenant en simultané, trois fois plus vite qu\'auparavant.',
    changes: [
      '🌫️ **Plus de mirages au chargement :** Le bouton "Nouveau Héritier" reste voilé tant que les archives féeriques ne sont pas entièrement déchiffrées. Un sceau temporel (TTL 10 min) empêche le Nuage de se re-télécharger inutilement en pleine création, évitant ainsi les perturbations spectrales mid-session.',
      '⚡ **Déchiffrage des fées 3× plus rapide :** Les quatre Consultations du Nuage (Types, Capacités, Pouvoirs, Prédilections) partent maintenant en simultané au lieu de se succéder patiemment. Le rideau se lève bien plus vite au premier démarrage.',
      '⚙️ **Rouages de la Chancellerie huilés :** Les envois de notifications aux Héritiers, la validation des archives en attente et les statistiques du tableau de bord fonctionnent désormais en parallèle — plus d\'attente séquentielle.',
      '🧹 **Ménage de printemps :** Deux parchemins inertes depuis la fondation du projet ont été remis aux archivistes.',
      '🧪 **342 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.4.4 - "Le Mortel a un Sexe 🧍⚤"',
    date: '9 Juin 2026',
    description: 'Un oubli de taille : le créateur de personnage humain ne proposait aucun moyen de choisir le sexe, alors même que le jeu l\'exige pour valider l\'étape. Le sélecteur Homme / Femme fait désormais son apparition dans le panneau de droite, au même style ambré que pour les fées.',
    changes: [
      '⚤ **Sélecteur de sexe pour les humains purs :** Le panneau de création d\'un personnage humain affiche maintenant les boutons Homme / Femme, identiques visuellement à ceux des fées — fond ambré à la sélection, survol ambré au repos. Impossible de passer à l\'étape suivante sans avoir fait son choix.',
      '🧪 **335 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.4.3 - "L\'Humain Parmi les Fées 🧍🌿"',
    date: '9 Juin 2026',
    description: 'Le créateur de personnage s\'ouvre aux mortels : un Héritier peut désormais incarner un Humain pur, sans héritage féérique. Quatre rangs déterminent ses capacités — du Larbin qui fait les courses au Cador qui tire les ficelles — et le créateur adapte automatiquement le parcours : les étapes féeriques sont escamotées, les budgets de points recalculés selon la condition humaine.',
    changes: [
      '🧍 **Humain pur (Nouveau type de personnage) :** Un bouton dédié à l\'Étape 1 permet de créer un personnage entièrement mortel. Le sélecteur de types de fées cède la place au choix du rang, et le panneau de droite affiche le récapitulatif des budgets.',
      '🎖️ **Quatre rangs de condition humaine :** Larbin (8/10/10), Acolyte (10/15/12), Pointure (12/20/14), Cador (14/25/16) — attributs / compétences utiles / compétences futiles. Les rangs croissent strictement, du menu fretin au notable influent.',
      '⏭️ **Étapes féeriques escamotées :** Capacités, Pouvoirs et Atouts sont automatiquement sautés pour les humains. Les boutons de navigation les enjambent, et les pastilles de la barre de progression sont grisées.',
      '📊 **Budgets adaptatifs :** Les attributs, compétences utiles et futiles sont calculés depuis le rang humain. Pas de Féerie, de Masque, ni de Tricherie — juste la chair et l\'ambition.',
      '🗄️ **Base de données enrichie :** Deux nouvelles colonnes — `type_personnage` (défaut `fee`) et `rang_humain` — enregistrent le choix pour chaque personnage.',
      '🧪 **327 Sentinelles (+ 14 nouvelles) — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.4.2 - "Le Millésime Exact 📅🔧"',
    date: '9 Juin 2026',
    description: 'Le panneau de contrôle affichait "15 Avril 1899" pour un vote sur "15 Avril 1900" — l\'année était codée en dur. Elle est maintenant lue depuis la date réelle du vote. Les tests E2E Playwright sont câblés : config, credentials sécurisés, fixture et script npm.',
    changes: [
      '📅 **Fix panneau admin — Année codée en dur :** La colonne des votes de numérisation affichait toujours 1899 comme millésime, quelle que soit l\'année réelle du vote. `dateObj.getFullYear()` remplace le `1899` figé — les votes de 1900 s\'affichent désormais avec le bon millésime.',
      '🎭 **Tests E2E Playwright câblés :** `playwright.config.js` converti en CommonJS, `baseURL` + `webServer` activés, script `test:e2e` ajouté. Credentials déplacés vers `.env` (`E2E_EMAIL`/`E2E_PASSWORD`). Bug `[#1#]` corrigé dans `clonageDeMasse.spec.js`. Fixture `echantillon_heritiers.json` peuplée avec Marie Josèphe Grobis.',
      '🧪 **335 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.4.1 - "Les Points Verts du Grimoire 🟢📆"',
    date: '5 Juin 2026',
    description: 'Le mini calendrier des Actualités retrouve tous ses points verts — la requête était limitée à 3000 lignes, ce qui excluait les 1849 articles les plus récents. Place à une fonction RPC dédiée qui retourne les dates distinctes en un éclair. Les Figures sont désormais opérationnelles avec leur table en base, les données périmées ne s\'affichent plus au changement d\'onglet, et les Gardiens peuvent sceller les entrées des onglets Vie Sociale, Spécialités et Figures.',
    changes: [
      '🟢 **Mini calendrier réparé :** Les points verts manquants (Oct–Dec 1900) réapparaissent — la limite de 3000 articles est remplacée par une fonction SQL `get_article_dates()` qui retourne directement les 129 dates distinctes.',
      '⚡ **Performance :** 4849 lignes chargées → 129 dates. La requête ne sélectionne plus que les dates, pas les articles.',
      '🎭 **Figures en ligne :** Table `figures` créée en base, onglet Encyclopédie pleinement fonctionnel.',
      '🧹 **Affichage nettoyé :** Les données de l\'onglet précédent ne persistent plus quand la requête échoue — `setData([])` au début de chaque chargement.',
      '🔓 **Sceau élargi :** Les Gardiens peuvent désormais sceller les entrées des tables `social_items`, `specialites` et `figures`.',
      '🧪 **335 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.4.0 - "Le Livre des Figures 🎭📜"',
    date: '5 Juin 2026',
    description: 'L\'Encyclopédie s\'enrichit d\'une nouvelle section : les Figures. Chaque personnage notable dispose désormais d\'une fiche dédiée avec son nom, son titre, son clan, son apparence masquée et démasquée, et la possibilité d\'un Faux-Semblant — un type de fée d\'emprunt qui voile sa véritable nature.',
    changes: [
      '🎭 **Figures (Nouvel onglet) :** Un septième onglet dans l\'Encyclopédie pour cataloguer les personnages et entités notables du monde des Héritiers.',
      '📜 **Fiche Figure enrichie :** Chaque Figure peut porter un nom, un titre, un clan, une description narrative, et deux apparences — masquée (publique) et démasquée (véritable).',
      '🐺 **Faux-Semblant intégré :** Une section dédiée permet d\'activer un Faux-Semblant sur une Figure et de choisir son type de fée (parmi les espèces connues ou en saisie libre), avec suggestion automatique.',
      '👁️ **Visibilité dans l\'Encyclopédie :** Comme les autres entités, les Figures sont visibles par tous, modifiables via le système de propositions, et scellables par les Gardiens.',
      '🧪 **335 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.3.0 - "Les Masques du Grimoire 🎭📖"',
    date: '5 Juin 2026',
    description: 'Le Grimoire apprend à percer les masques : les contacts peuvent désormais porter plusieurs relations (Allié, Neutre, Famille, Hostile), chacune avec ses sous-catégories libres et son niveau de visibilité (Privé, Cercle, Public). Les Faux-Semblants permettent d\'afficher une façade publique tout en enregistrant la vérité — seul le Docte voit à travers le voile. La localisation s\'enrichit (ville, pays), et une barre de recherche permet de filtrer les Visages Rencontrés par nom, lieu ou catégorie.',
    changes: [
      '🎭 **Système de Relations (Nouveau) :** Chaque contact peut avoir plusieurs relations avec des catégories libres (Allié, Neutre, Famille, Hostile) et des sous-catégories à profondeur libre (ex: « Cousin > Germain > Issu de germain »). Les catégories connues sont suggérées mais l\'Héritier peut taper librement.',
      '📖 **Faux-semblants :** Une section dédiée dans la fiche contact permet d\'activer un faux-semblant — choisir un type de fée (parmi les espèces connues ou en saisie libre), définir les catégories publiées (visibles par les autres) et les catégories réelles (visibles seulement par soi-même et le Docte). Un icône 🎭 signale subtilement les contacts masqués.',
      '👁️ **Œil du Docte :** Les Doctes disposent d\'un bouton « Voir la réalité » qui révèle les vraies catégories derrière les faux-semblants de tous les contacts du Grimoire.',
      '🛡️ **Visibilité par relation :** Chaque relation peut être marquée Privée (visible seulement par soi), Cercle (visible par les membres du Cercle), ou Publique (visible par tous via le partage du Grimoire).',
      '🗺️ **Localisation structurée :** Les contacts disposent désormais d\'une localisation enrichie avec texte libre, ville et pays — en plus du champ localisation simple existant.',
      '🔍 **Barre de recherche :** Un champ de filtrage en temps réel permet de chercher parmi les contacts par nom, lieu ou catégorie de relation.',
      '🔄 **Migration automatique :** Les 662 contacts existants avec l\'ancien champ `statut_relation` sont automatiquement convertis au nouveau format au chargement — aucune donnée perdue.',
      '🧪 **335 Sentinelles (+22) — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.2.11 - "Le Cache du Phénix 🔥📦"',
    date: '4 Juin 2026',
    description: 'Le Nuage Féérique renaît de ses cendres : les tris de données protégés contre les noms manquants, le cache localStorage refuse les données vides, et les Héritiers bloqués depuis deux jours retrouvent l\'accès à leurs personnages sans manipulation manuelle.',
    changes: [
      '🔥 **Crash du Nuage Féérique corrigé :** Le chargement des types de fées plantait silencieusement sur un `null` dans les tris alphabétiques (assets, pouvoirs, spécialités) — le `try/catch` avalait l\'erreur et retournait des données vides, mises en cache pour l\'éternité.',
      '📦 **Cache vide automatiquement purgé :** Si le cache localStorage contient `fairyTypes: []` (traces du bug), il est détecté et invalidé au démarrage. Le Nuage se recharge à partir de Supabase.',
      '🛡️ **Tris null-safe :** `a.nom || \'\'.localeCompare(b.nom || \'\')` dans les 3 comparateurs de `supabaseGameData.js` — plus aucun crash si une donnée a un nom manquant.',
      '🧪 **291 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.2.9 - "Le Savoir des Spécialistes 🎭💰"',
    date: '4 Juin 2026',
    description: 'Les points de Loisirs ne sont plus les mêmes pour toutes les fées : 10 pour les Révélés, 14 pour les Faux-Semblants enfouis. Le coût d\'élévation de Fortune reconnaît désormais les spécialités Argent (Classe) et Finance (Sciences) pour réduire la note. Un script Python enchaîne les dates manquantes du Petit Parisien sans surveillance, et un Héritier Golem a été rappelé à l\'ordre.',
    changes: [
      '🎭 **Points de Loisirs ajustés par espèce :** Chaque type de fée dispose désormais de son propre budget de Compétences Futiles — 10 points pour toutes, 14 pour le Faux-Semblant enfoui (constante `pointsFutiles` dans `supabaseGameData.js`). Les personnages existants ne perdent rien : seuls les rangs de création comptent.',
      '💰 **Spécialités Argent & Finance réduisent le coût de Fortune :** La formule `getFortuneCost` intègre désormais les spécialités Argent (Classe) et Finance (Sciences). Posséder l\'une d\'elles ajoute +1 au rang de la compétence pour le calcul de la réduction. La nouvelle helper `getFortuneSpecialites` fouille toutes les sources (achats, dons, métier).',
      '🤖 **Batch pipeline pour les dates manquantes :** `batch_missing_dates.py` trouve les 293 trous dans la Gazette et les traite du plus récent au plus ancien. En cas de crise de tokens Gemini, la date est nettoyée de la base et le script s\'arrête proprement pour reprise le lendemain.',
      '🧹 **Emet Elohit (Aimé Éloit) rappelé à l\'ordre :** Le double Golem sans XP a été supprimé de la base. Sa copie (13 pts futiles) a été renommée et conserve son état.',
      '🧪 **291 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.2.8 - "Le Flash-Info de la Belle Époque 📺🗞️"',
    date: '2 Juin 2026',
    description: 'Le Petit Parisien prend la parole : chaque édition se voit désormais dotée d\'un flash-info façon présentateur de journal télévisé 1899 — les gros titres de la une, les faits divers pittoresques, le tout dans la langue des soirées fin-de-siècle. Un nouvel onglet Résumé du Jour dans la Gazette lit le bulletin à la place des Héritiers. Le pipeline a été assaini (plus d\'OCR perdu après un "Tout refaire") et 9 dates de la base ont été nettoyées pour repartir sur des bases saines.',
    changes: [
      '📺 **Flash-info quotidien (Nouveau) :** Le pipeline génère désormais un résumé global façon JT Belle Époque pour chaque édition numérisée. Gemini reçoit la liste des articles (titre, rubrique, résumé) et pond un bulletin de 5 à 8 lignes — ton solennel, vocabulaire 1900, alternance grands sujets et faits divers, le tout gravé dans `journal_daily_info.daily_summary`.',
      '🗞️ **Nouvel onglet "Résumé du Jour" :** Dans le sommaire de la Gazette, entre Lune et Chronique, un bouton 📺 Résumé du Jour affiche le flash-info. Les titres en gras, les lignes en retrait, la signature "Résumé généré par l\'IA — Belle Époque" — comme un vrai téléscripteur.',
      '🔧 **Fix pipeline — OCR après "Tout refaire" :** L\'option 3 (Annuler et tout refaire) déclenchait `run_step_0_cleanup` qui supprimait les fichiers OCR fraîchement téléchargés à l\'étape 1, puis le pipeline tentait l\'étape 2 sans OCR et s\'effondrait. Désormais l\'étape 1 est relancée automatiquement après le nettoyage.',
      '🗄️ **Colonne daily_summary ajoutée :** `journal_daily_info` s\'enrichit d\'un champ `daily_summary text` pour accueillir le flash-info — accessible côté frontend en même temps que la météo et la lune.',
      '🧹 **9 dates purgées de Supabase :** Les articles des éditions 1899-11-27 à 1899-11-30, 1899-12-09, 1899-12-11, 1899-12-23, 1900-02-11 et 1890-01-01 ont été supprimés de la base — les pipelines de regénération peuvent repartir sur une ardoise propre.',
      '🧪 **280 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.2.7 - "Le Sac à Dos du Voyageur 🎒⚡"',
    date: '1 Juin 2026',
    description: 'Le Grimoire ne transporte plus de bagages inutiles : le Casino physique (11 Mo) ne se décharge que quand on lance les dés, le Registre des versions (103 Ko) ne s\'ouvre que quand on le consulte, la Porte des Personnages et Pixie ne lestent plus le chargement initial, la distribution d\'XP dans les Cercles se fait en un éclair, et le Veilleur de Mise à Jour ne réveille plus le Grimoire quand on range l\'écran. 280 Sentinelles, toujours en faction.',
    changes: [
      '🎲 **11 Mo économisés — DiceBox en import différé :** La bibliothèque `@3d-dice/dice-box` (11 Mo) n\'est plus téléchargée au démarrage de l\'application. Elle ne se charge que quand le Héritier ouvre le Casino — un `await import()` dans le `useEffect` d\'initialisation. Un onglet ouvert en arrière-plan ne pompe plus 11 Mo de bande passante.',
      '📜 **103 Ko économisés — Registre des versions différé :** L\'intégralité de l\'historique des mises à jour (`VERSION_HISTORY`, 103 Ko) n\'est plus importé statiquement dans `App.js`. Il se charge dynamiquement à l\'ouverture de la modale. Le bundle critique perd 103 Ko, le temps avant premier affichage diminue d\'autant.',
      '🚪 **CharacterList (42 Ko) + PixieAssistant (23 Ko) passent en React.lazy :** Ces deux composants étaient importés statiquement dans le routeur. Désormais comme tous les autres, ils sont découpés en chunks séparés et chargés uniquement quand la route `/` est visitée.',
      '⚡ **Distribution XP dans les Cercles parallélisée :** `executeDistributeXp` exécutait une RPC `award_xp` par membre en séquence — une file d\'attente de 10 Héritiers = 10 appels à la suite. Les appels sont désormais lancés en parallèle via `Promise.all` : 10 appels simultanés au lieu de 10 séquentiels.',
      '💤 **Veilleur de mise à jour assagi :** `useAutoUpdate` interrogeait `/version.json` toutes les 60 secondes, même quand l\'onglet était caché dans un coin du navigateur. Il met désormais l\'horloge en pause quand le document est masqué (`visibilitychange`), et la relance au retour — zéro requête inutile.',
      '🧪 **280 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.2.6 - "La File d\'Attente Domptée 🐉📦"',
    date: '1 Juin 2026',
    description: 'Le Grimoire cesse de supplier Supabase à chaque contact ajouté : la file de synchronisation parle désormais en un seul échange, et les missives du Télégraphe ne s\'effondrent plus sur les canaux bavards. 280 Sentinelles en faction.',
    changes: [
      '🐉 **N+1 terrassé dans la synchronisation du Grimoire :** `flushContactsToGrimoire` exécutait 2 requêtes `SELECT…INSERT` ou `SELECT…DELETE` par contact — une par item dans la file d\'attente. Ajouter 5 contacts à la fois déclenchait 10 requêtes. Désormais : un seul `SELECT … IN(noms)` pour détecter les doublons, un seul `INSERT` en rafale pour les ajouts, et une requête par type pour les suppressions — 2 à 4 requêtes au total, quel que soit le nombre d\'actions.',
      '📦 **100+ missives par canal ne font plus tomber le Télégraphe :** La requête `.in(\'message_id\', ids)` sur `chat_message_reads` passait tous les IDs en une seule clause URL. Pour un canal avec 500 messages, l\'URL dépassait la limite PostgREST et la requête échouait silencieusement. Les IDs sont désormais découpés en paquets de 100 et requêtés en parallèle via `Promise.all` — canaux bavards, canaux chargés d\'histoire, le Télégraphe ne bronche plus.',
      '🧪 **280 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.2.5 - "Le Souffle du Forgeron 🔥⚡"',
    date: '1 Juin 2026',
    description: 'Le Grimoire prend un bain de performance : animations réelles (plus de classes Tailwind fantômes), providers stabilisés (fin des re-rendus en cascade), 43 Mo de bundle envolés (imports wildcard Lucide remplacés), et le battement d\'ailes de Pixie ralenti pour ne plus vider les batteries. 280 Sentinelles veillent, aucune régression.',
    changes: [
      '🔥 **Animations `fade-in*` ressuscitées :** 124 classes Tailwind `*` flottaient dans le vide — aucune keyframes définie. Les transitions d\'entrée de tous les composants sont désormais réelles : fondu, glissement vers le haut et vers le bas fonctionnent enfin.',
      '⚡ **Providers stabilisés (CharacterContext + ForgeContext) :** Les valeurs des providers sont désormais wrappées dans `useMemo`, et les 7 fonctions de la Forge dans `useCallback`. Fini les re-rendus en cascade qui redessinaient toute l\'arborescence au moindre changement.',
      '📦 **43 Mo retirés du bundle :** 4 fichiers (AccountSettings, ChangeCard, TabForgeTitres, TabUsers) importaient `* as LucideIcons` — la bibliothèque entière à chaque fois. Un `iconMap` centralisé dans `icons.js` ne référence que les icônes réellement utilisées (98 vs 1000+).',
      '🃏 **React.memo(CharacterCard) redevient efficace :** `commonCardProps` créait un nouvel objet à chaque render, brisant le memo. Désormais stabilisé par `useMemo`, et `onRepairRequest` n\'est plus une fonction inline par carte.',
      '🦋 **Ailes de Pixie ralenties :** Le battement passait de 0.05s (20 Hz — aussi rapide qu\'un ventilateur d\'ordinateur) à 0.3s (3 Hz). Ajout du respect de `prefers-reduced-motion` pour les utilisateurs sensibles.',
      '🧪 **280 Sentinelles — toujours en faction, aucune régression.',
    ]
  },
  {
    version: '17.2.4 - "Le Journal sans An 🗞️✂️"',
    date: '1 Juin 2026',
    description: 'Le Petit Parisien perd son millésime — le composant Actualite1899 devient simplement Actualite. Le Faux-Semblant enfoui était commité partiellement : ses capacités, ses 19 points de caractéristiques, son bonus de tricherie et son enregistrement encyclopedia sont maintenant au complet. Les tests Supabase ont leur MockChain unifiée, et le mode sombre peut être activé par classe CSS — prêt pour une future bascule nuit.',
    changes: [
      '✂️ **Actualite1899 → Actualite :** Le composant de la Gazette perd son millésime. Fichier renommé, imports, tests, et routage mis à jour — zéro occurrence de l\'ancien nom dans le code source.',
      '🎭 **Faux-Semblant enfoui au complet :** Capacités, caractéristiques (19 points au lieu de 10), bonus de Tricherie pour Féérie < 3, et enregistrement encyclopedia — tous les fichiers de support enfoui précédemment oubliés sont maintenant commités.',
      '🧪 **MockChain unifiée dans les tests :** Le mock Supabase utilise désormais une classe MockChain complète avec toutes les méthodes (neq, in, limit, gte, lte...) — fin des TypeError silencieux dans les tests.',
      '🌙 **darkMode: class dans Tailwind :** Le mode sombre peut être activé par la classe CSS `dark` sur un élément parent, au lieu du media query automatique — prêt pour le bouton de bascule.',
      '🧪 **280 Sentinelles — toujours en faction.',
    ]
  },
  {
    version: '17.2.2 - "L\'Almanach sans Doublon ✝️🌿🌑"',
    date: '31 Mai 2026',
    description: 'Le calendrier des fêtes perd ses doublons (fin des Immaculée Conception en double le 8 décembre !), le filtre Toutes/Chrétiennes/Celtiques migre dans le titre de Fêtes & Traditions où il est toujours visible. Quand on cherche une fête celtique et qu\'il n\'y en a pas ce jour-là, le Petit Parisien annonce la prochaine avec sa date. Et dans Influence Lunaire, les éclipses de 1899 à 1914 défilent — solaires et lunaires, avec leur visibilité géographique.',
    changes: [
      '✝️ **304 doublons supprimés du calendrier :** 19 fêtes chrétiennes fixes étaient en double avec les saints du jour (Épiphanie, Toussaint, Immaculée Conception, Noël, etc.). Le seed passe de 6 595 à 6 291 entrées — plus aucune redite, chaque fête apparaît une seule fois par an.',
      '🌿 **Filtre déplacé dans le titre :** Le sélecteur Toutes/Chrétiennes/Celtiques est désormais toujours visible, intégré à l\'en-tête de Fêtes & Traditions. Plus besoin d\'attendre qu\'il y ait plusieurs fêtes pour filtrer.',
      '📅 **Prochaine fête celtique :** Quand le filtre Celtiques est actif mais qu\'aucune fête n\'a lieu ce jour, le bloc affiche la prochaine fête celtique à venir — nom, date et description — dans un encart vert bien visible.',
      '🌑 **Éclipses 1899-1914 dans Influence Lunaire :** Les 48 éclipses (solaires et lunaires) de toute la période sont listées sous la chronique lunaire — nature (totale, partielle, annulaire, hybride) et visibilité géographique.',
      '🧪 **280 Sentinelles — toujours en faction.',
    ]
  },
  {
    version: '17.2.1 - "Les Saints du Calendrier ✝️📅"',
    date: '31 Mai 2026',
    description: 'Le Petit Parisien s\'enrichit d\'un véritable almanach : les 365 saints du calendrier romain (nom, domaine, petite histoire) accompagnent désormais chaque jour de l\'année, de 1899 à 1914. En ouvrant Fêtes & Traditions, les Héritiers découvrent le saint du jour — Sylvestre, Catherine, Nicolas, Éloi, et tous leurs compagnons — exactement comme dans les almanachs de la Belle Époque.',
    changes: [
      '✝️ **365 saints du calendrier romain :** Chaque jour de l\'année a désormais son saint — prénoms, domaines de patronage (abbés, évêques, martyrs, vierges, docteurs), et une courte notice biographique. Calendrier complet et historiquement fidèle au rit romain français de 1899.',
      '📅 **Almanach perpétuel :** Les saints sont générés pour chaque année de 1899 à 1914, y compris le 29 février pour les années bissextiles. Le saint du jour s\'affiche dans Fêtes & Traditions aux côtés des autres fêtes chrétiennes et celtiques.',
      '🗄️ **6 595 entrées en base :** Le seed passe de 752 à 6 595 fêtes dans `journal_holidays` — un almanach complet peuplé en une seule commande.',
      '🧪 **280 Sentinelles — toujours en faction, toujours vigilantes.',
    ]
  },
  {
    version: '17.2.0 - "Le Ciel Révélé ☀️🌙"',
    date: '30 Mai 2026',
    description: 'La météo déterministe à 4 options et la lune cyclique laissent place à de véritables données astronomiques : lever/coucher du soleil calculé par la librairie Astral, phase lunaire réelle, et conditions météo historiques. Un nouveau script Python, une table dédiée en base, et une étape 7 dans le pipeline automatisent le tout. 38 jours déjà peuplés, les suivants le seront à la création.',
    changes: [
      '☀️ **Soleil réel (Astral) :** Le lever et le coucher du soleil sont désormais calculés par la librairie Python `astral` pour les coordonnées de Paris en 1899. Fin du déterminisme — l\'astre du jour se lève et se couche aux vraies heures de l\'époque.',
      '🌙 **Lune réelle :** La phase lunaire n\'est plus une rotation sur 4 options. Le calcul astronomique (âge de la lune, cycle de 29.5 jours) donne la vraie phase pour chaque date de 1899 — Nouvelle Lune, Premier Croissant, Pleine Lune, etc.',
      '🌤️ **Météo historique :** Les conditions météo sont générées par `daily_info.py` avec scraping de données réelles (températures, précipitations, vent) et une description narrative enrichie.',
      '🗄️ **Nouvelle table `journal_daily_info` :** Les données météo, soleil et lune sont stockées dans une table Supabase dédiée avec upsert — levée du soleil, coucher, phase lunaire, icône, description, et toutes les données météo structurées.',
      '⚙️ **Pipeline étape 7 :** Le pipeline journalier intègre désormais une étape 7 qui génère et insère automatiquement les données de `journal_daily_info` après l\'upload des articles. Également nettoyée lors de l\'option "Annuler et tout refaire".',
      '📜 **Backfill 38 jours :** Les 38 dates déjà en base (26 novembre → 2 janvier) ont été rétroactivement peuplées avec leurs données météo, soleil et lune.',
      '🧪 **272 Sentinelles** — toujours en faction.',
    ]
  },
  {
    version: '17.1.2 - "Le Résumé Honnête 🗞️🩺"',
    date: '30 Mai 2026',
    description: 'Les jours sans résumé de la Gazette disparaissent au lieu d\'afficher un message trompeur. Le pipeline sait désormais tout effacer et recommencer une journée depuis zéro. Le max-rows PostgREST est passé de 1000 à 5000 — tout décembre verdit enfin.',
    changes: [
      '🩺 **Résumé masqué quand absent :** Fini le "Résumé en cours de chargement..." mensonger. Si un article n\'a pas de résumé en base, le bloc beige ne s\'affiche tout simplement pas. Si aucun article du jour n\'a de résumé, la journée est considérée comme non chargée — le bouton de vote réapparaît.',
      '🗑️ **Pipeline : option "Annuler et tout refaire" :** Nouvelle option 3 dans le menu des dates déjà traitées. Supprime les articles en base (`DELETE`), efface les fichiers générés (OCR, journal_data, events), puis relance le pipeline complet depuis l\'étape 1.',
      '🟢 **Limite PostgREST repoussée à 5000 :** Le `max-rows` du projet Supabase est passé de 1000 à 5000. Les 1554 articles sont désormais tous chargés. Tout décembre 1899 verdit dans le calendrier — fin du "trou" à partir du 17.',
      '🧪 **272 Sentinelles** — toujours en faction.',
    ]
  },
  {
    version: '17.1.1 - "L\'Article sans Page 🗞️✂️"',
    date: '30 Mai 2026',
    description: 'Le numéro de page qui alourdissait chaque article de la Gazette disparaît. Le titre rétrécit juste assez pour que le badge et le nom tiennent toujours sur une seule ligne, même sur les écrans les plus étroits.',
    changes: [
      '🗞️ **Page de l\'article supprimée :** Le petit "Page X" en italique à droite du titre a été retiré. L\'article respire mieux, le regard ne part plus en diagonale.',
      '🔤 **Titre réduit (`text-base md:text-lg`) :** Le titre passait de `text-lg` (18px) à `md:text-xl` (20px). Il est maintenant en `text-base` (16px) / `md:text-lg` (18px). Juste ce qu\'il faut pour que le badge catégorie et le titre restent côte à côte sans casser à la ligne.',
      '🧹 **Header simplifié :** Plus besoin du `flex sm:flex-row justify-between` qui alignait le titre à gauche et la page à droite. Le header est maintenant un simple `mb-4` — moins de layout, plus de lisibilité.',
      '🧪 **272 Sentinelles** — toujours en faction.',
    ]
  },
  {
    version: '17.1.0 - "La Gazette Apprivoisée 📰✨"',
    date: '30 Mai 2026',
    description: 'Les articles regagnent de l\'air : le badge catégorie monte sur la ligne du titre, le lourd "RÉSUMÉ RESTAURÉ" disparaît, le bouton s\'allège, le sélecteur en double est retiré. La lecture de la Gazette gagne en clarté et en compacité.',
    changes: [
      '📰 **Badge catégorie sur la ligne du titre :** Le badge "Politique", "Feuilleton", etc. remonte sur la même ligne que le titre de l\'article — `flex flex-wrap items-center gap-2`. Une ligne entière de gagnée par article.',
      '✂️ **"RÉSUMÉ RESTAURÉ" supprimé :** L\'en-tête `📝 RÉSUMÉ RESTAURÉ :` ne s\'affichait que par habitude technique — le résumé se suffit à lui-même. Une ligne de gagnée.',
      '📖 **Bouton allégé :** "Lire l\'article complet restauré" → "Lire l\'article complet". 3 mots de moins, même clarté.',
      '🗑️ **Sélecteur de date retiré :** La combo liste déroulante des dates doublonnait le calendrier popover. Supprimée.',
      '🧹 **Double icône calendrier retirée :** L\'icône Lucide `<Calendar>` doublonnait l\'emoji 📅 dans le texte "DATE ARCHIVÉE". L\'import a été nettoyé.',
      '🧪 **272 Sentinelles** — toujours en faction.',
    ]
  },
  {
    version: '17.0.9 - "Le Treizième au Grand Jour 🟢📅"',
    date: '30 Mai 2026',
    description: 'Le 13 décembre 1899 refusait obstinément de verdir. La cause : PostgREST limite les requêtes à 1000 lignes, et sans `ORDER BY`, le découpage aléatoire excluait certaines dates. Désormais le tri est déterministe et la limite repoussée à 3000.',
    changes: [
      '📅 **Fix racine — limite PostgREST 1000 lignes :** `fetchAvailableArticleDates()` appelait `.select(\'date, category\')` sans `.order()` ni `.limit()`. PostgREST impose une limite par défaut de 1000 lignes. Avec 1159 articles en base, les 159 dernières lignes étaient aléatoirement coupées. Le 13 décembre (43 articles) tombait parfois dans la partie tronquée. Ajout de `.order(\'date\', { ascending: true }).limit(3000)`.',
      '🔄 **Re-fetch sur dateStr supprimé :** Le `useEffect` qui re-déclenchait `fetchAvailableArticleDates()` à chaque changement de date créait une race condition avec l\'ajout atomique de `fetchArticlesForDate`. Le re-fetch replaçait le Set entier depuis Supabase, écrasant l\'ajout frais. Désormais seul l\'appel initial (avec order + limit) peuple le Set ; l\'ajout atomique le maintient à jour.',
      '🧪 **272 Sentinelles** — toujours en faction.',
    ]
  },
  {
    version: '17.0.8 - "Le Point Vert du Jour Actif 🟢🎯"',
    date: '30 Mai 2026',
    description: 'Quand on ouvrait le calendrier sur le 13 décembre, cette date était la sélectionnée — et le style brun de sélection écrasait tout signe vert. Le point vert est désormais visible même sur la date active.',
    changes: [
      '🎯 **Point vert sur la date sélectionnée :** Le point vert (`!isSelected`) était masqué pour la date active. Résultat : le 13 décembre — pourtant bien chargé — semblait gris dans le calendrier parce qu\'il était la date sélectionnée. Le point s\'affiche maintenant sur toutes les dates avec articles, sélectionnée ou non. La couleur s\'adapte : `bg-emerald-300` (plus clair) sur fond brun sélectionné, `bg-emerald-500` (vif) sur les autres.',
      '🧪 **272 Sentinelles** — toujours en faction.',
    ]
  },
  {
    version: '17.0.7 - "Le Vert Visible 🟢✨"',
    date: '30 Mai 2026',
    description: 'Le point vert était bien là, mais le fond des cases du calendrier restait désespérément pâle — `bg-emerald-50`, quasi blanc, noyait la couleur. Les dates archivées brillent désormais d\'un vert franc et lisible.',
    changes: [
      '🎨 **Vert visible (fix CSS calendrier) :** `bg-emerald-50` était si pâle (`#ecfdf5`) qu\'il se confondait avec le fond blanc. Et `border-emerald-250` n\'existant pas dans Tailwind standard, la bordure était absente. Remplacé par `bg-emerald-200/70` avec `border-emerald-400` — un vert soutenu mais élégant, visible au premier coup d\'œil. En mode sombre, le fond passe de `bg-emerald-950/45` à `/60` et la bordure à `emerald-700`.',
      '🧪 **272 Sentinelles** — toujours en faction.',
    ]
  },
  {
    version: '17.0.6 - "Le Point Vert Émeraude 🟢"',
    date: '30 Mai 2026',
    description: 'Les dates chargées dans la Gazette brillent désormais d\'un vert émeraude dans le calendrier, même si elles ont été insérées après l\'ouverture du journal. Plus aucune date ne reste grise alors qu\'elle recèle des articles.',
    changes: [
      '🟢 **Point vert enfin fidèle (fix calendrier) :** `fetchAvailableArticleDates()` n\'était appelée qu\'au montage du composant. Si un Héritier insérait des articles en base pendant sa consultation, le calendrier restait aveugle — la date apparaissait grise alors que la gazette était bien là. Désormais la liste des dates disponibles se rafraîchit à chaque changement de jour, et s\'enrichit instantanément dès que le chargement confirme la présence d\'articles.',
      '🔄 **Réactivité accrue :** Deux mécanismes se relaient : un `useEffect` sur `dateStr` relance la requête complète à chaque navigation, et un ajout atomique au Set dès que `fetchArticlesForDate` réussit. Le point vert et le badge "Gazette en base" apparaissent sans attendre le prochain rechargement.',
      '🏗️ **Code extrait du `useEffect` de montée :** La fonction `fetchAvailableArticleDates` a été promue au rang de `useCallback` au niveau du composant, libérée de son carcan initial. Elle peut désormais être invoquée depuis n\'importe quel effet.',
      '🧪 **272 Sentinelles** — toujours en faction, toujours vigilantes.',
    ]
  },
  {
    version: '17.0.4 - "Le Ciseau du Portraitiste ✂️"',
    date: '26 Mai 2026',
    description: 'Le Daguerréotype s\'affine : les Héritiers peuvent désormais recadrer leur portrait avant de le graver dans le Grimoire. Plus besoin d\'un logiciel externe — un simple coup de ciseau visuel, avec zoom et ajustement, directement dans la modale de personnalisation. Le résultat s\'applique aux deux masques comme au médaillon du Cercle.',
    changes: [
      '✂️ **Recadrage intégré (Nouveau) :** Après avoir choisi une photo, une modale de recadrage s\'ouvre avec un ratio 3:4 (format portrait). L\'utilisateur ajuste la zone visible et le zoom (×1 à ×3) avant de confirmer.',
      '🖼️ **Propagation automatique :** Le portrait recadré remplace l\'original dans le bucket `portraits`. Toutes les zones d\'affichage bénéficient du nouveau cadre — le masque humain, la forme féérique, et le petit médaillon rond du Cercle.',
      '🔧 **Moteur canvas pur :** Le recadrage utilise `react-easy-crop` pour l\'interface tactile, et un canvas natif (`getCroppedBlob`) pour produire le fichier final — zéro dépendance lourde, zéro envoi réseau inutile.',
      '🧪 **272 Sentinelles** veillent toujours au grain.',
    ]
  },
  {
    version: '17.0.3 - "La Fenêtre de la Forge 🖼️"',
    date: '26 Mai 2026',
    description: 'La Forge s\'ouvre sur le monde : plus besoin de glisser-déposer pour joindre une capture à son rapport — un simple clic suffit, depuis un téléphone comme depuis un ordinateur. Un aperçu s\'affiche avant la gravure, et le tout est gardé par les mêmes garde-fous que le Grimoire des portraits.',
    changes: [
      '🖼️ **Clic pour joindre (Mobile + Desktop) :** La zone de dépôt de la Forge est désormais cliquable. Un simple tap ouvre la galerie ou le dossier. Les Héritiers nomades ne sont plus condamnés au silence faute de glisser-déposer.',
      '👁️ **Aperçu avant gravure :** L\'image sélectionnée s\'affiche en direct dans la modale. On peut la retirer d\'un clic (corbeille) sans perdre le formulaire rempli.',
      '🛡️ **Garde-fous :** Mêmes règles que les portraits — validation taille (10 Mo max) et formats (JPEG, PNG, WebP, GIF) avec message d\'erreur clair.',
    ]
  },
  {
    version: '17.0.2 - "Le Sceau du Secret 🔐"',
    date: '26 Mai 2026',
    description: 'Le Grimoire renforce ses portes : les Héritiers peuvent désormais sceller leur propre accès d\'un mot de passe robuste, les curieux ne devinent plus si une adresse est déjà gravée dans nos registres, et un automate Turnstile veille à l\'entrée de l\'inscription. Le Grand Livre crée aussi un profil par défaut si l\'encre du nouveau venu venait à manquer.',
    changes: [
      '🔐 **Sceau d\'Argent (Nouveau) :** Chaque Héritier peut modifier son mot de passe depuis ses Préférences. Le formulaire vérifie l\'ancien sceau avant d\'en graver un nouveau, avec les mêmes exigences que l\'inscription : 8 caractères, une majuscule, un chiffre.',
      '🤫 **Anti-Énumération (Sécurité) :** Fini les "User already registered" qui trahissaient les adresses existantes. Qu\'un email soit nouveau ou déjà gravé dans nos registres, le Grimoire répond toujours d\'un seul message : "Missive expédiée !".',
      '🛡️ **Mot de passe renforcé :** Les nouveaux Héritiers doivent choisir un mot de passe d\'au moins 8 caractères, avec une majuscule et un chiffre — barrière supplémentaire contre les chasseurs d\'identités.',
      '🌀 **Automate Turnstile (Anti-Bot) :** Un gardien invisible (Cloudflare Turnstile) veille à la porte de l\'inscription et bloque les automates malveillants sans déranger les Héritiers légitimes.',
      '📜 **Profil de secours :** Si le déclencheur automatique de création de profil vient à faillir, le Grimoire crée lui-même un profil de base pour le nouvel arrivant — plus d\'Héritiers orphelins errant dans les limbes.',
      '🧪 **272 Sentinelles montent la garde (+29) :** 11 tests sur l\'inscription (validation, anti-énumération, connexion, mot de passe oublié), 3 tests sur le fallback de profil, et 3 tests sur le changement de mot de passe.',
    ]
  },
  {
    version: '17.0.0 - "La Gazette Mécanique 📰"',
    date: '24 Mai 2026',
    description: 'Le Petit Parisien s\'émancipe de son carcan de papier : toutes les archives quotidiennes sont migrées en base de données Supabase, et un magnifique calendrier interactif permet de naviguer de 1899 à 1914. Les Héritiers peuvent désormais voter pour numériser leurs journées préférées, et les Gardiens piloter la Forge.',
    changes: [
      '📰 **Migration vers Supabase :** Les articles et les événements historiques du sous-projet `/1899` ne dépendent plus de fichiers statiques volumineux. Ils sont récupérés de façon dynamique et optimale en base de données Supabase depuis les tables `journal_articles` et `historical_events`.',
      '📅 **Calendrier Interactif Popover (1899 - 1914) :** Remplacement du sélecteur de date natif du navigateur par un calendrier sur-mesure en pur React/CSS. Il permet de naviguer à travers un siècle naissant (de novembre 1899 à décembre 1914) et de visualiser l\'état des archives.',
      '💚 **Mise en surbrillance stricte des articles :** Le calendrier mensuel et l\'indicateur d\'état allument en vert *uniquement* les dates pour lesquelles de vrais articles de presse sont chargés en base. Les données de météo et d\'influence lunaire (générées à la volée côté client) sont sagement exclues du calcul.',
      '🗳️ **Démocratie Féérique & Votes :** Les Héritiers standards disposent désormais d\'un bouton de vote persistant dans le cache local (anti-double-vote) pour demander la numérisation des dates non encore archivées.',
      '👑 **Pupitre d\'Administration :** Les administrateurs visualisent les commandes exactes de génération (`python pipeline_journalier.py --date AAAA-MM-JJ`) et disposent d\'un onglet exclusif classant les requêtes des joueurs par popularité.',
      '⚙️ **Pipeline automatisé :** Le pipeline en Python et le script d\'importation Node (`insert_journal_day.js`) ont été harmonisés pour supporter l\'extraction et l\'insertion quotidienne unitaire par fichiers JSON de manière isolée.',
    ]
  },
  {
    version: '16.0.3 - "Le Tarif du Solitaire 🗡️"',
    date: '24 Mai 2026',
    description: 'Les remises accordées par les items de vie sociale prenaient la poussière — le moteur ne les lisait jamais. Le Membre solo des Sicaires peut enfin négocier ses contacts au juste prix.',
    changes: [
      '🗡️ **Fix — Réductions de prix des items de vie sociale ignorées :** Les `price_modifiers` définis dans les `effets_techniques` d\'un item de vie sociale (statut, titre, métier…) n\'étaient jamais lus par le moteur. `characterEngine.js` n\'extrayait ces modificateurs que depuis les atouts. Corrigé : les items de vis sociale achetés sont désormais parcourus de la même manière. Les 3 personnages portant "Membre solo des Sicaires" (Sicaire Ogre, Gabriel Sabran de Pontavès, Olivia Tradan) voient leurs réductions appliquées correctement.',
      '🧹 **Fix données — Tiburce Froidefond :** L\'espace parasite en tête du nom du contact `" Tiburce Froidefond"` a été retiré, ainsi que la clé correspondante dans les `price_modifiers` de "Membre solo des Sicaires".',
    ]
  },
  {
    version: '16.0.2 - "Le Puits Libéré 💧"',
    date: '24 Mai 2026',
    description: 'Les Âmes retrouvent leur chemin : le Puits des Âmes était scellé pour tous les Héritiers, même propriétaires. Un champ mal nommé retenait les XP prisonniers.',
    changes: [
      '💧 **Fix — Puits des Âmes bloqué pour tous :** Les boutons `−1`, `+1` et `+5` du Puits des Âmes étaient grisés en permanence, même pour le propriétaire du personnage. Cause racine : la vérification d\'appartenance utilisait `character.user_id` (snake_case, nom de colonne Supabase) alors que le mappage client transforme ce champ en `character.userId` (camelCase). Résultat : `character.user_id` était toujours `undefined`, la condition échouait toujours, et le Puits restait verrouillé pour tous les Héritiers. Corrigé sur les 4 occurrences dans `CharacterCreator.jsx`.',
      '🧪 **237 Sentinelles (dont 3 nouvelles) :** 3 tests de non-régression postés pour verrouiller le guard d\'appartenance : `userId` = propriétaire → autorisé, `user_id` (l\'ancien bug) → bloqué, `userId` différent → bloqué. 237 gardiens veillent.',
    ]
  },
  {
    version: '16.0.1 - "Le Soufflet du Forgeron 🔧"',
    date: '17 Mai 2026',
    description: 'La Forge ne s\'emballe plus : le Registre arrête de clignoter comme un feu follet par une nuit de tempête.',
    changes: [
      '🔧 **Fix — Boucle infinie du Registre de la Forge :** La page clignotait sans fin (loading → chargé → loading → ...). Cause : `fetchForge` n\'était pas stabilisée (`useCallback`), chaque render créait une nouvelle référence, ce qui redéclenchait le `useEffect` de `RegistrePage`. Le forgeron souffle désormais une seule fois sur le brasier, pas en continu.',
      '🧪 **243 Sentinelles — Toujours en faction :** Aucune régression.',
    ]
  },
  {
    version: '16.0.0 - "L\'Ère des Faux-Semblants 👥📚"',
    date: '17 Mai 2026',
    description: 'Le Grimoire entre dans une nouvelle ère : les archives officielles et les créations communautaires cohabitent désormais sous un même toit. Chaque fiche porte son sceau, chaque item s\'affiche, chaque Héritier choisit en connaissance de cause. 243 Gardiens veillent.',
    changes: [
      '👥 **Sceau d\'Officialité (Fonctionnalité Majeure) :** Badge 📚 Officiel / 👥 Communautaire sur chaque carte de l\'Encyclopédie, dans la vue détaillée, et dans le formulaire d\'édition. Les nouvelles fiches sont Communautaires par défaut. Un slider permet aux Gardiens de basculer le statut.',
      '🐛 **Fix création d\'items :** Le bug du UPDATE silencieux (INSERT jamais exécuté) est définitivement enterré. L\'ID est désormais injecté dans le diff chirurgical.',
      '🗺️ **Deux fiches ressuscitées :** "Architecte restaurateur" et "Ecrivain célèbre" repêchés dans les archives oubliées.',
      '🛒 **Boutique inclusive :** Les items Communautaires apparaissent dans la Vie Sociale aux côtés des officiels.',
      '⚠️ **Protection des Héritiers :** Confirmation obligatoire à la sélection de tout item non-officiel (spécialité, pouvoir, capacité, atout, item social) — 7 composants de sélection couverts.',
      '🧪 **243 Sentinelles — Aucune régression :** La couverture de tests est maintenue à 100% sur les 18 suites. Le socle est solide.',
    ]
  },
  {
    version: '15.19.9 - "Les Sceaux de la Communauté 👥📚"',
    date: '17 Mai 2026',
    description: 'Les Gardiens distinguent désormais les archives officielles des créations communautaires. Le Sceau d\'Officialité s\'affiche sur chaque fiche, se règle d\'un clic, et prévient les Héritiers qui sélectionnent un savoir non-officiel. Le bug de création d\'items est terrassé, deux fiches perdues ont été ressuscitées.',
    changes: [
      '👥 **Statut Officiel / Communautaire :** Chaque fiche de l\'Encyclopédie arbore désormais un badge 📚 Officiel ou 👥 Communautaire visible sur la carte et dans la consultation détaillée. Un nouveau slider dans le formulaire d\'édition permet aux Gardiens de basculer le statut. Les nouvelles créations sont par défaut Communautaires.',
      '🐛 **Fix — Les nouveaux items ne disparaissent plus :** Le moteur de proposition ne transmettait pas l\'ID dans les données chirurgicales pour les créations. La fonction Edge exécutait un UPDATE silencieux sur une ligne inexistante — rien n\'était jamais persistant. Corrigé : l\'ID est désormais injecté dans le diff, et l\'INSERT s\'exécute correctement.',
      '🗺️ **Résurrection de deux items sociaux :** "Architecte restaurateur" et "Ecrivain célèbre" ont été retrouvés dans les archives des `data_change_requests` et réinsérés dans la table `social_items`.',
      '🛒 **Tous les items visibles dans la boutique :** Le filtre `is_official = true` a été retiré du chargement des items sociaux. Les créations Communautaires apparaissent désormais aux côtés des archives Officielles.',
      '⚠️ **Avertissement à la sélection d\'un item Communautaire :** Quand un Héritier sélectionne une spécialité, un pouvoir, une capacité, un atout ou un item social non-officiel, une fenêtre de confirmation s\'affiche avec le nom et le type exact de l\'item — il choisit en connaissance de cause. Implémenté dans les 7 composants de sélection.',
      '🧪 **243 Sentinelles toujours en faction :** Aucune régression. Tous les Gardiens du Code veillent.',
    ]
  },
  {
    version: '15.19.8 - "Le Bureau des Correspondances 🕊️"',
    date: '17 Mai 2026',
    description: 'Les Gardiens peuvent désormais écrire aux Héritiers d\'un clic depuis l\'atelier de réparation XP. Les compteurs de la Vigie tiennent en une ligne, et les Sentinelles montent à 250.',
    changes: [
      '🕊️ **Bulle de Message Pneumatique :** Chaque personnage listé dans l\'onglet Réparation XP affiche désormais une petite icône MessageCircle. Un clic ouvre le Télégraphe en conversation privée avec le propriétaire — fini les allers-retours entre onglets pour prévenir un Héritier que son journal a été réparé ou que son plancher a besoin d\'attention.',
      '📋 **Compteurs de la Vigile sur une ligne :** Les 6 statuts (À réparer, Complet, Réparé, Sans plancher, Plancher restauré, Erreur) tiennent désormais en une seule rangée — plus de débordement sur deux lignes qui cassait la lecture.',
      '🔍 **Filtre par défaut « Tous » :** L\'onglet Réparation affiche désormais tous les personnages dès l\'ouverture, pas seulement ceux en attente. Le Gardien voit immédiatement l\'état complet de la flotte sans avoir à cliquer « Tous » à chaque visite.',
      '🕰️ **La Forge n\'oublie plus le passé :** Correction d\'un bug où le Registre de la Forge s\'affichait vide au premier clic sur le bouton Anomalies. La cause : le provider chargeait les données à l\'initialisation de l\'application, avant que le Sceau d\'authentification ne soit posé. Le registre appelle désormais la forge à chaque ouverture de page — les anomalies et les idées apparaissent sans nécessiter un F5.',
      '🧪 **250 Sentinelles (+7) :** 3 tests d\'intégration ajoutés pour la bulle de message et les compteurs sur une ligne. 250 gardiens veillent désormais sur le Grimoire.',
    ]
  },
  {
    version: '15.19.7 - "La Vigie Renforcée 🧪"',
    date: '17 Mai 2026',
    description: '243 Sentinelles montent désormais la garde : revue complète des 18 suites de tests, 19 nouveaux gardiens postés aux angles morts, et le Tribunal des Ombres juge désormais le vrai code plutôt que des pantins.',
    changes: [
      '🧪 **243 Sentinelles (contre 224) :** Revue systématique des 18 suites de tests — 19 nouveaux gardiens postés aux angles morts : chaîne vide `statut: ""`, personnage vide `{}` dans la validation, `caracteristiques` partielles, valeurs négatives dans les coûts XP, chaînes de version malformées, et réduction Fortune qui dépasse le coût brut.',
      '⚖️ **Le Tribunal des Ombres juge le vrai code :** `handleAdjustXP.test.js` ne teste plus une réimplémentation locale du reducer, mais le vrai `characterReducer` du moteur de jeu. Les transactions REMBOURSEMENT et GAIN négatif sont vérifiées sur la mécanique réelle, pas sur un simulacre.',
      '🧹 **Nettoyage des artéfacts :** Le test no-op `expect(true).toBe(true)` a été exhumé des catacombes et réduit en poussière. 7 tests `isSuperAdmin` redondants ont été fondus en un seul `it.each` élégant. Les badges de l\'onglet Réparation sont désormais sélectionnés par leur nom plutôt que par leur position fragile dans le DOM.',
      '🏷️ **« Communauté & Métriques » sur une seule ligne :** Le titre du tableau de bord ne se brise plus en deux sur les écrans étroits — un sort `whitespace-nowrap` maintient l\'unité du nom.',
    ]
  },
  {
    version: '15.19.5 - "Le Parchemin à l\'Épreuve du Vide 🛡️"',
    date: '17 Mai 2026',
    description: 'Les Gardiens du Nuage veillent désormais sur chaque fiche : plus aucun Héritier ne verra « null is not an object » en ouvrant son parchemin, même si les données féériques tardent à charger.',
    changes: [
      '🛡️ **4 Gardiens postés aux portes des Étapes :** `StepCapacites`, `StepCompetencesFutiles`, `useCompetencesLibres` et `pixieBrain.js` accédaient à `fairyData[typeFee]` sans vérifier que le Nuage féérique était bien arrivé. Si les données du Grimoire n\'étaient pas encore chargées, le parchemin explosait en « null is not an object ». Chaque accès est désormais protégé par une garde ternaire ou un optional chaining, comme `StepAtouts` et `StepPouvoirs` le faisaient déjà.',
      '🧪 **224 Sentinelles toujours en faction :** Aucune régression. Tous les sorts du moteur, du Cerbère et de la validation continuent de fonctionner.',
    ]
  },
  {
    version: '15.19.4 - "Le Sceau de l\'Architecte 🛡️"',
    date: '17 Mai 2026',
    description: 'Le Super Admin peut enfin restaurer durablement le Plancher de Verre : le Sceau d\'Architecte perce le voile du RLS, et le Scribe vérifie que l\'écriture tienne.',
    changes: [
      '🛡️ **RLS — Le Sceau de l\'Architecte perce le voile :** Nouvelle politique de sécurité (`Super admin can update all characters`) permettant au Super Admin de modifier les personnages de tous les Héritiers. Une fonction `get_user_role()` lit le rôle depuis le Grand Livre des Profils. Trois politiques couvrent UPDATE, DELETE et SELECT.',
      '🔧 **Onglet Réparation — Le Scribe vérifie son encre :** `executeRestoreFloor` et `executeRepair` utilisent désormais `.select(\'id\')` après chaque `.update()` pour s\'assurer que l\'écriture a bien touché le parchemin. Si le RLS bloque (0 lignes affectées), une erreur explicite « Aucune ligne modifiée » est levée au lieu d\'un silence trompeur.',
      '🧪 **7 nouvelles Sentinelles montent la garde :** Tests unitaires (chaîne update + select("id"), détection RLS bloqué) et tests d\'intégration (rendu, badges « Sans plancher », compteurs). 224 sentinelles veillent désormais.',
      '📜 **Procédure /version enrichie (étape 7) :** Un REX de session est désormais rédigé dans `REX.md` à chaque livraison, pour graver les leçons dans le marbre.',
    ]
  },
  {
    version: '15.19.2 - "Le Plancher sous le Sceau 🏗️"',
    date: '16 Mai 2026',
    description: 'Le Plancher de Verre n\'est plus un songe : les Héritiers scellés conservent désormais leur socle dans la Base de Données. Adieu le « Sans plancher ».',
    changes: [
      '🏗️ **Fix — Le Plancher enfin gravé dans le marbre :** Quand on apposait le Sceau, la sauvegarde partait bien vers Supabase… mais sans le socle scellé (`stats_scellees`). Le Plancher de Verre — caractéristiques, atouts, compétences, fortune, pouvoirs au moment du scellement — n\'était posé qu\'en mémoire locale. Résultat : au rechargement, Aristide Robelin et ses pairs apparaissaient « Sans plancher ». Cause racine : `executeSeal()` appelait `saveCharacterToSupabase` avant que `SEAL_CHARACTER` n\'ait figé le snapshot. Corrigé — le socle est désormais construit atomiquement avant la sauvegarde, et le Plancher est persistant dès l\'apposition du Sceau.',
      '🧪 **172 Sentinelles toujours en faction :** La Vigie du Code veille. Aucune sentinelle n\'a été blessée durant cette opération.',
    ]
  },
  {
    version: '15.19.1 - "Le Sceau Réparé 🔐"',
    date: '16 Mai 2026',
    description: 'Le Sceau d\'Aristide Robelin n\'est plus un vœu pieux : la sauvegarde vers Supabase précède désormais le verrouillage. 172 Sentinelles Automates montent la garde.',
    changes: [
      '🔐 **Fix Sceau — Aristide Robelin enfin protégé :** Quand on apposait le Sceau, le personnage passait bien en "scellé" en mémoire… mais la sauvegarde vers Supabase n\'était jamais déclenchée. Résultat : au prochain rechargement, le sceau s\'évanouissait comme une illusion. Cause racine : `executeSeal()` dispatchait `SEAL_CHARACTER` sans appeler `saveCharacterToSupabase`. Corrigé — la sauvegarde est désormais atomique et le Sceau est persistant.',
      '🧪 **172 Sentinelles Automates (Tests) :** La Vigie du Code compte désormais 172 gardiens (contre 167 précédemment). 5 nouvelles sentinelles veillent sur le mécanisme de scellement : validation pré-scellement, rejet des personnages temporaires (`temp_`), sauvegarde réussie, échec réseau avec fallback local, et mise à jour d\'identifiant.',
      '📦 **Couverture des Hooks :** Première vague de tests pour les Crochets Magiques (`useCerbere`) — les interactions entre le Cerveau Central, les notifications et la Base de Données sont désormais sous surveillance.',
    ]
  },
  {
    version: '15.18.3 - "La Lettre Scellée 📨"',
    date: '16 Mai 2026',
    description: 'Le système de notifications de mises à jour est pleinement opérationnel : emails envoyés via Mailjet, template redesigné, et corrections de parcours.',
    changes: [
      '📨 **Notifications opérationnelles :** Les emails de mise à jour partent réellement. Le blocage venait de clés Mailjet incorrectes côté serveur — corrigé.',
      '🎨 **Nouveau template email :** Mise en page responsive avec en-tête dégradé, bloc version en vert, changelog en liste propre. Les balises markdown (`**`, backticks) sont converties en HTML.',
      '🔐 **Auth Edge Function simplifiée :** La vérification JWT (`verify_jwt`) est incompatible avec les nouvelles clés `sb_publishable_` (ES256). Remplacée par une vérification de la clé anon côté fonction.',
    ]
  },
  {
    version: '15.18.2 - "Le Facteur des Ombres 📬"',
    date: '16 Mai 2026',
    description: 'L\'envoi d\'emails de notification passe par Gmail SMTP — aucun service tiers ni domaine personnalisé requis.',
    changes: [
      '📬 **Envoi d\'emails via Gmail :** La Edge Function abandonne Resend (qui exigeait un domaine vérifié) au profit de Gmail SMTP via nodemailer. Les notifications partent désormais depuis `azghal.les.heritiers@gmail.com`, sans aucun abonnement payant ni domaine à configurer.',
    ]
  },
  {
    version: '15.18.1 - "Le Recenseur Fidèle 📊"',
    date: '16 Mai 2026',
    description: 'Le système de notifications de mises à jour est désormais pleinement opérationnel : envoi d\'emails réels via Resend, onglet admin dédié, et statistiques d\'abonnement corrigées.',
    changes: [
      '📧 **Système d\'emails opérationnel :** L\'Edge Function `send-email` est déployée sur Supabase et utilise Resend pour l\'envoi réel. Seul le super_admin peut la déclencher. L\'URL de l\'application dans les emails et l\'endpoint appelé par le frontend étaient des placeholders — corrigés.',
      '🔔 **Onglet Notifications dans l\'admin :** Un nouvel onglet (super_admin uniquement) centralise les statistiques d\'abonnement, un formulaire d\'envoi avec détection majeure/mineure, et l\'historique des notifications envoyées.',
      '🐛 **Fix — `getVersionType()` :** La fonction retournait toujours "mineure" à cause d\'indices de tableau incorrects. Corrigé : une version en `.0` est désormais classée majeure, les autres mineures.',
      '📊 **Fix — Statistiques d\'abonnement :** Le panneau affichait "1 abonné" au lieu des vrais chiffres (6 abonnés réels). Le RLS bloquait la lecture — corrigé via une fonction SQL SECURITY DEFINER.',
    ]
  },
  {
    version: '15.18.0 - "Le Veilleur des Portes 🔐"',
    date: '16 Mai 2026',
    description: 'Audit de sécurité complet : les portes du Registre de la Forge et des Profils sont désormais gardées. Les artefacts de débogage ont été retirés des archives publiques.',
    changes: [
      '🔐 **RLS renforcé sur le Registre de la Forge :** Les entrées masquées et les missives réservées aux Initiés ne sont plus lisibles par les Héritiers non qualifiés — ni par les visiteurs anonymes. Les Gardiens et Super Admins conservent une vision complète.',
      '🔐 **RLS renforcé sur les Profils :** La lecture publique (sans authentification) a été révoquée. Seuls les Héritiers connectés peuvent consulter les profils.',
      '🛡️ **Contrôle de rôle côté application :** Les actions de rejet, d\'archivage et de restriction aux Initiés vérifient désormais explicitement que l\'opérateur est Gardien ou Super Admin avant d\'agir.',
      '🧹 **Nettoyage des traces de débogage :** Les empreintes de la clé API, l\'exposition globale du client Supabase (`window.__supabase__`), la purge automatique du localStorage en développement et une vingtaine de `console.log` intempestifs ont été supprimés.',
      '⚠️ **Alerte sauvegarde hors-ligne :** L\'application signale désormais explicitement quand une sauvegarde a échoué côté serveur et n\'existe qu\'en cache local — au lieu d\'afficher un faux succès.',
      '🔗 **URL de notification corrigée :** L\'endpoint d\'envoi d\'emails pointait vers un placeholder non résolu — il lit désormais la variable d\'environnement `REACT_APP_SUPABASE_URL`.',
    ]
  },
  {
    version: '15.17.9 - "Le Cabinet des Merveilles 📦"',
    date: '16 Mai 2026',
    description: 'Les Grimoires s\'enrichissent d\'un troisième registre : les Trésors & Possessions, alimentés directement depuis les achats de la Vie Sociale. Les doublons sont effacés, les badges intempestifs disparaissent.',
    changes: [
      '📦 **Trésors & Possessions (Nouveau) :** Un troisième onglet fait son entrée dans le Grimoire Personnel. Chaque objet acheté dans la Vie Sociale — arme ancestrale, fiacre personnel, bibliothèque occulte — y est désormais consigné automatiquement à la sauvegarde. Les 433 possessions des Héritiers existants ont été rétroactivement archivées.',
      '🔄 **Synchronisation en temps réel :** Acheter ou retirer un objet dans la Vie Sociale met à jour le Grimoire à la prochaine sauvegarde, sans doublon ni perte. La mécanique est identique à celle des Contacts.',
      '🧹 **Assainissement des Grimoires :** 210 contacts en double ont été supprimés. Un bug du contrôle anti-doublon (lecture du mauvais champ) était la cause — corrigé définitivement.',
      '🏷️ **Suppression du badge "Partagé par le Cercle" :** Cette mention apparaissait par erreur sur toutes les entrées des Grimoires consultés en mode Admin. Le Grimoire d\'un Héritier vous appartient — inutile de vous le rappeler à chaque ligne.',
    ]
  },
  {
    version: '15.17.8 - "L\'Œil Omniscient 👁️"',
    date: '15 Mai 2026',
    description: 'Le Super Admin accède à tous les Grimoires, les contacts s\'inscrivent automatiquement, et les entrées sont modifiables.',
    changes: [
      '👁️ **Vision du Super Admin :** Les administrateurs peuvent désormais consulter l\'intégralité des Grimoires Personnels de tous les Héritiers, sans restriction de propriété. L\'icône 📖 apparaît sur les cartes des autres joueurs (onglets Publics et Admin).',
      '📓 **Synchronisation Contacts → Grimoire :** Les contacts achetés dans la Vie Sociale sont automatiquement inscrits dans le Grimoire Personnel à la sauvegarde du personnage. Un système de file d\'attente évite les doublons et s\'efface si le joueur quitte sans sauvegarder.',
      '✏️ **Édition & Suppression des entrées :** Chaque note et contact du Grimoire peut désormais être modifié ou supprimé. Une confirmation est demandée, avec avertissement spécial pour les contacts liés à un achat de la Vie Sociale.',
    ]
  },
  {
    version: '15.17.7 - "La Fortune des Métiers 💰"',
    date: '15 Mai 2026',
    description: 'Les fiches de métiers de l\'Encyclopédie révèlent désormais leur influence sur la Fortune des Héritiers.',
    changes: [
      '💰 **Fortune visible dans l\'Encyclopédie :** Les fiches de métiers affichent désormais leur impact sur la Fortune — rang de base pour les métiers principaux, bonus pour les métiers secondaires. Ces informations apparaissent sous forme de badges élégants dans la vue détaillée.',
      '👑 **Distinction Principal / Secondaire :** Le formulaire d\'édition des métiers propose un sélecteur clair entre "Métier Principal" (qui définit un rang de Fortune de base) et "Métier Secondaire" (qui accorde un bonus à la Fortune existante).',
      '🔧 **Fix — Sauvegarde des champs Fortune :** Les modifications de `fortune_score`, `fortune_bonus` et `is_secondaire` sont désormais correctement capturées lors de la soumission d\'une proposition dans l\'Encyclopédie.',
    ]
  },
  {
    version: '15.17.6 - "Le Puits Visible 🔮"',
    date: '14 Mai 2026',
    description: 'Le Puits des Âmes est désormais visible en consultation mais verrouillé : les boutons +/− sont désactivés, seul le Registre reste accessible.',
    changes: [
      '🔮 **Puits des Âmes visible en lecture seule :** Le bandeau apparaît pour tous les observateurs d\'un personnage scellé, mais les boutons d\'ajustement (`−1`, `+1`, `+5`) sont désactivés avec un curseur "interdit" et une opacité réduite.',
      '📖 **Registre toujours accessible :** Le bouton "Registre" (Journal des Flux de l\'Âme) reste cliquable en consultation — chacun peut consulter l\'historique des XP.',
      '🛡️ **Double garde :** Les boutons sont protégés côté UI (`disabled`) et côté logique (`return` silencieux dans `handleAdjustXP`) pour empêcher toute modification en lecture seule.',
    ]
  },  {
    version: '15.17.5 - "Le Grand Livre des Comptes 📖"',
    date: '14 Mai 2026',
    description: 'Correction de deux bugs bloquants sur les boutons − XP : le retrait n\'atteignait jamais le négatif et le −1 dans l\'éditeur augmentait les XP disponibles.',
    changes: [
      '🐛 **Bug `||` vs `??` (Cercle) :** Le bouton `−` dans le panneau de distribution remontait à `xpDefault-1` au lieu de descendre sous zéro, rendant tout retrait d\'XP impossible. Corrigé par le remplacement de `||` par `??` (nullish coalescing).',
      '🐛 **Bug `REMBOURSEMENT` → `GAIN` négatif (Éditeur) :** Cliquer `−1` dans l\'éditeur de personnage créait un `REMBOURSEMENT` qui diminuait `xp_depense` au lieu de `xp_total`, ce qui **augmentait** les XP disponibles au lieu de les réduire. Désormais un `GAIN` avec valeur négative est émis, et `xp_total` diminue correctement.',
      '🧪 **Tests de non-régression :** 8 tests ajoutés pour verrouiller les deux corrections.',
    ]
  },  {
    version: '15.17.4 - "La Balance du Docte ⚖️"',
    date: '14 Mai 2026',
    description: 'Retrait d\'XP par le Docte, confirmation modale pour les montants négatifs, correction du compteur de Cercles dans les Métriques.',
    changes: [
      '⚖️ **Retrait d\'XP (Nouveau) :** Le Docte peut désormais retirer des XP à un Héritier en cliquant sur le bouton `−` pour passer en négatif. Une modale de confirmation s\'affiche avant validation.',
      '🔢 **Compteur de Cercles corrigé :** Les Métriques affichaient 3 Cercles au lieu de 14 à cause du RLS. Une nouvelle RPC `get_admin_stats` en `SECURITY DEFINER` contourne le filtrage et retourne le vrai total.',
    ]
  },  {
    version: '15.17.3 - "Le Sceau du Docte 🔍"',
    date: '14 Mai 2026',
    description: 'Visibilité du statut de scellement dans les Cercles, notification XP pour les non scellés.',
    changes: [
      '🔍 **Visibilité du statut dans les Cercles :** Le Docte voit désormais si un Héritier n\'est pas scellé (badge "Non scellé" dans le panneau XP et sur la carte), avec un avertissement clair : "XP reçus mais non dépensables".',
      '📡 **RPC `get_cercle_members` enrichi :** Retourne maintenant `statut`, `xp_total` et `xp_depense` pour chaque personnage, permettant à l\'interface d\'afficher ces informations sans requête supplémentaire.',
      '📢 **Notification de distribution :** Le toast de fin précise quels personnages ne pourront pas dépenser leurs XP tant qu\'ils ne sont pas scellés.',
    ]
  },  {
    version: '15.17.2 - "Le Nom Retrouvé 🏷️"',
    date: '13 Mai 2026',
    description: 'Correction de l\'affichage des UUIDs dans Capacités & Atouts, résolution des noms dans tout le moteur.',
    changes: [
      '🏷️ **Fix — UUIDs apparents dans Capacités & Atouts :** Les identifiants bruts (ex: `067035cc-...`) qui s\'affichaient par erreur dans la fiche bilan sont désormais résolus en noms lisibles via les données de l\'Encyclopédie. Le correctif couvre la fiche (`FicheParchemin`), le sélecteur d\'atouts (`StepAtouts` — qui ne stocke plus jamais d\'UUID), et le moteur de bonus (`bonusCalculator` — qui cherchait par nom uniquement).',
    ]
  },  {
    version: '15.17.1 - "Les Archives du Monde 📊"',
    date: '13 Mai 2026',
    description: 'Métriques publiques enrichies : types de fées, profils, graphiques et compteurs globaux.',
    changes: [
      '📊 **Métriques Publiques Enrichies (Communauté) :** L\'onglet "Métriques" a été entièrement réécrit avec 4 compteurs globaux (Héritiers, Personnages, Scellés, Cercles), la répartition des types de fées (tableau + barres horizontales), la répartition des profils majeurs et mineurs, et l\'activité quotidienne.',
      '🎚️ **Slider Tableau / Graphiques :** Chaque section peut être visualisée en tableau (chiffres précis) ou en graphique (barres CSS proportionnelles) via un sélecteur élégant.',
      '🗑️ **Période simplifiée :** Le sélecteur 30 jours / Globale a été retiré. Les métriques de répartition sont toujours globales, l\'activité reste sur 30 jours.',
    ]
  },  {
    version: '15.17.0 - "La Main du Docte 🎁"',
    date: '13 Mai 2026',
    description: 'Attribution d\'XP par le Docte dans les Cercles, avec traçabilité et sécurité.',
    changes: [
      '🎁 **Attribution d\'XP dans les Cercles (Nouvelle Fonctionnalité) :** Le Docte peut désormais distribuer des Points d\'Expérience depuis sa Table Virtuelle. Un panneau dédié lui permet de choisir un montant (presets 3/5/10/15/20 ou saisie libre), d\'ajuster individu chaque membre avec des boutons −/+, et de préciser un motif (ex: "Scénario : Le Secret du Lac").',
      '🛡️ **Sort `award_xp` inscrit dans le Grand Livre :** La fonction magique vérifie que seul le Docte du Cercle peut attribuer des XP à un Héritier de sa table. Les XP sont ajoutés au total du personnage et tracés dans le Registre des Transactions avec le code `REWARD`.',
      '📜 **Script SQL créé :** `scripts/create_rpc_award_xp.sql` documente la fonction pour toute réinstallation future.',
      '🔑 **Mot de passe de la Source Originelle mis à jour :** Le nouveau sceau d\'accès à la Base de Données et le port du connecteur (6543) ont été enregistrés dans le Coffre aux Archives (`.env`).',
    ]
  },  {
    version: '15.16.47 - "Les Sceaux Purifiés et la Vigie 🔐"',
    date: '13 Mai 2026',
    description: 'Secrets retirés du code, sauvegarde universelle, et fondations de test posées sous le moteur de jeu.',
    changes: [
      '🔐 **Secrets retirés du Grimoire :** La clé de service (service_role) et le mot de passe de la Base de Données ont été extraits des parchemins (`scripts/backup_supabase.js`, `db-schema-dump.sh`) et placés dans le Coffre aux Archives (`.env`). Les scripts lisent désormais les sceaux depuis l\'environnement.',
      '📚 **Sauvegarde Universelle :** Le Grand Archiviste recouvre désormais l\'intégralité des 39 tables du monde visible — des fiches des espèces féériques (`fairy_types`, `fairy_capacites`, `fairy_powers`, `fairy_assets`) aux registres de compétences (`competences`, `competences_futiles`, `specialites`, `profils`, `social_items`), en passant par les messageries du Télégraphe (`support_tickets`, `support_messages`, `chat_message_reads`). Plus rien n\'est laissé à la merci du temps.',
      '⚙️ **Fondations de la Vigie (Tests) :** 27 nouvelles Sentinelles Automates ont été postées pour surveiller le Moteur de Jeu : 12 gardent les formules de coûts XP (`xpCalculator`) et 15 veillent sur les calculs de combat et de compétences (`rulesEngine`). Chaque formule est vérifiée — coûts minimums, plafonds, bonus de profil, prédilections, bonus magiques, modificateurs de taille, bonus de Masque.',
      '📜 **Parchemin d\'exemple créé :** `.env.example` liste désormais toutes les variables requises, servant de guide aux nouveaux Archivistes qui voudraient déployer leur propre Grimoire.',
    ]
  },  {
    version: '15.16.46 - "L\'Album des Souvenirs 📸"',
    date: '13 Mai 2026',
    description: 'Album Photo restauré, résurrection des archives temporelles, et ménage des alertes automatiques.',
    changes: [
      '📸 **Album Photo de l\'Héritier restauré :** Le bouton "Prendre une photo" et la galerie des archives temporelles refont leur apparition sur la page Récapitulatif. On peut désormais immortaliser l\'état de son Héritier à tout moment et le ressusciter plus tard.',
      '🔧 **Fonction de Résurrection créée :** Le sort `clone_snapshot_to_character` a été inscrit dans le Grand Livre des Sortilèges. Il permet de cloner un personnage à partir d\'une archive temporelle, préservant l\'intégralité de ses caractéristiques, pouvoirs, atouts et biens.',
      '🐛 **Fix colonne d\'archivage :** Correction d\'un Sortilège défaillant — le hook écrivait dans `data_snapshot` (coline inexistante) au lieu de `character_data`. Les archives se gravent désormais dans le marbre sans erreur.',
      '🗑️ **Silence des Gardiens :** Le système d\'auto-détection des anomalies (FairyLore) a été désactivé. Les personnages dont l\'espèce féérique n\'est pas encore référencée dans la Bibliothèque des Espèces ne déclenchent plus d\'alerte intempestive. Le Docte conserve la main pour signaler manuellement ce qui doit l\'être.',
      '🩺 **Remède au "Sans plancher" :** Le socle scellé (`stats_scellees`) de Siobhan McTir, qui manquait à l\'appel, a été reconstruit depuis ses mémoires éparses. Son Héritier n\'est plus en errance.',
      '✏️ **Fix nom dans les alertes :** Les messages de correction utilisaient le type de fée ("Kelpie") au lieu du nom du personnage ("Siobhan McTir"). Le grimoire invoque désormais le bon prénom.',
    ]
  },  {
    version: '15.16.45 - "Le Grand Sceau des Gardiens 🛡️"',
    date: '13 Mai 2026',
    description: 'Rempart de sécurité : RLS activé, permissions verrouillées, rôle-checks ajoutés, et premières sentinelles de test.',
    changes: [
      '🛡️ **RLS activé sur 3 tables exposées :** Les Archives du Télégraphe (`chat_channels`, `chat_messages`) et le Registre des Anomalies (`bug_reports`) sont désormais protégés par la Loi du Silence. Seuls les Héritiers concernés peuvent lire leurs propres missives et signalements.',
      '🔒 **Permissions révoquées aux Égarés (anon) :** 11 sortilèges de la Bibliothèque Centrale ne sont plus accessibles aux simples visiteurs non-enregistrés. Les fonctions de don de personnage, de consultation des Cercles, de validation d\'identité et de gestion des Archives sont désormais réservées aux Faux-Semblants dûment inscrits au Grand Registre.',
      '⚔️ **Verrouillage de "Magie Noire" (`execute_dynamic_sql`) :** Le redoutable sort d\'exécution dynamique a été scellé sous plusieurs sceaux — plus aucun Héritier, même connecté, ne peut l\'invoquer. Seuls les Architectes du Monde (postgres, service_role) en conservent la clé.',
      '👑 **Rôle-checks sur les Sorts des Gardiens :** `purge_encyclopedia_entity` et `toggle_item_seal` vérifient désormais que l\'appelant est bien un Gardien du Savoir ou un Super Admin avant d\'exécuter leurs puissants effets. Les simples curieux essuieront un refus catégorique.',
      '🧪 **Premières Sentinelles de Test :** 10 gardiens automates ont été postés aux portes des Archives, du Registre des Héritiers et de la Console d\'Administration pour surveiller le bon fonctionnement des nouveaux sceaux.',
      '📜 **Nettoyage des Parchemins obsolètes :** Le sort `handle_new_user` (création de profil à l\'enrôlement) a été retiré de la vue publique — bien qu\'inaccessible par les artères classiques du Grimoire, sa simple évocation était signalée par les Gardiens de la Vigie.',
    ]
  },  {
    version: '15.16.44 - "La Duplicité Révélée 🔴"',
    date: '13 Mai 2026',
    description: 'Stats de combat démasquées : bonus capacité inclus, refonte du bloc Combat & Santé.',
    changes: [
      '🔴 **Esquive Démasquée (fix) :** L\'esquive sous forme démasquée inclut désormais le bonus de capacité féérique (le +1 vert de la feuille), qui était ignoré — elle prenait la même valeur que l\'esquive masquée.',
      '📊 **Moteur de combat (rulesEngine) :** `calculateFullCombatStats` distingue désormais les bonus permanents (atouts/pouvoirs) des bonus de capacité (uniquement actifs en forme démasquée). Tous les états de combat existent en deux versions : masquée et démasquée (parade, rés. phys., rés. psych., PV max).',
      '📜 **Refonte du bloc Combat & Santé (FicheParchemin) :** Le tableau de combat affiche désormais deux rangées complètes : masquée (haut) et démasquée (bas, en rouge). Passage de 6 à 5 colonnes pour une meilleure lisibilité.',
    ]
  },  {
    version: '15.16.43 - "Le Comptoir des Contacts Libres 🎯"',
    date: '13 Mai 2026',
    description: 'Contacts gratuits : allocation manuelle aux profils, budget réservé aux contacts.',
    changes: [
      '🎯 **Contacts Gratuits (Widget) :** Les points de contacts gratuits (Entregent/Prestance) s\'allouent désormais manuellement via un widget dédié. On peut les distribuer sur n\'importe quel profil, même avec 0 PP de budget de base.',
      '🔒 **Consacrés aux Contacts :** Ces points ne peuvent être dépensés que pour des contacts (pas pour métiers/objets/langues/titres). Ils s\'additionnent au budget du profil pour permettre d\'acheter des contacts plus chers que le PP disponible.',
      '🧮 **Budget séparé (useVieSociale) :** Le moteur de budget distingue désormais le budget de base (`budgetsBase`) du budget gonflé par les contacts gratuits (`budgets`), pour contrôler strictement leur usage.',
      '🐛 **Fix `rests` vs `restes` :** Correction d\'une faute de frappe de variable qui empêchait le rendu des catalogues de la Vie Sociale.',
    ]
  },  {
    version: '15.16.42 - "L\'Éclair Pneumatique ⚡"',
    date: '11 Mai 2026',
    description: 'Hotfix de la réactivité du Télégraphe (pastille rouge).',
    changes: [
      '⚡ **Réactivité Instantanée :** Correction d\'un conflit de vitesse (Race Condition) qui empêchait la pastille rouge de notification du Télégraphe de s\'allumer avant un rafraîchissement manuel de la page. Les nouveaux messages mettent désormais à jour la liste instantanément de manière "optimiste", sans attendre les validations de la base de données.'
    ]
  },  {
    version: '15.16.41 - "L\'Aiguilleur Précis 🧭"',
    date: '11 Mai 2026',
    description: 'Refonte intégrale de la mémoire des messages non-lus du Télégraphe.',
    changes: [
      '🧭 **Pastille Rouge par Canal (Télégraphe) :** Le système de notification a été entièrement réécrit pour mémoriser votre lecture *canal par canal*. Ouvrir l\'interface du Télégraphe n\'efface plus aveuglément les notifications de vos conversations privées si vous ne les avez pas consultées.',
      '🔴 **Indicateur Visuel Intra-Liste :** Une nouvelle puce rouge clignotante apparaît désormais directement sur l\'onglet et à côté du nom de la conversation qui contient les messages non lus.',
      '💾 **Curseur Temporel Multiples :** Le `localStorage` sauvegarde désormais la date précise de dernière ouverture de chaque salon de discussion individuellement, garantissant une remontée d\'information parfaite au redémarrage du Grimoire, sans alourdir les requêtes de la base de données.'
    ]
  },    {
    version: '15.16.40 - "Le Voyant Rouge 🔴"',
    date: '10 Mai 2026',
    description: 'Fix de la pastille de notification du Télégraphe.',
    changes: [
      '🔴 **Pastille de Notification (Télégraphe) :** Le voyant d\'alerte de l\'icône du Télégraphe signale désormais tous les messages privés ou de cercle en attente, et n\'est plus limité aux seuls tickets de support de l\'administration.',
      '💾 **Curseur Temporel Hors-Ligne :** Le système mémorise intelligemment le moment exact de votre dernière lecture (via `localStorage`) pour réafficher la pastille rouge lors de votre prochaine connexion si un message a été reçu pendant votre absence (sans surcharger Supabase).'
    ]
  },{
        version: '15.16.39 - "Le Daguerréotype Fidèle 📸"',
        date: '2026-05-08',
        description: 'Fix : changement de portrait impossible après 1er upload',
        changes: [
            '🐛 **Fix changement de portrait bloqué (La Nature Profonde & L\'Apparence Sociale) :** Une fois un portrait chargé, il était impossible d\'en sélectionner un nouveau — le premier restait figé. Deux causes combinées : le champ de fichier HTML conservait la valeur de la sélection précédente (empêchant le déclenchement de l\'événement si on re-sélectionnait le même fichier), et l\'URL Supabase étant identique après remplacement, le navigateur affichait son cache sans recharger. Corrigé via reset du champ après chaque sélection + cache-busting `?t=timestamp` sur l\'URL stockée.',
        ]
    },
    {
        version: '15.16.38 - "Le Filtre du Marchande 🪙"',
        date: '2026-05-08',
        description: 'Vie sociale : filtre par budget PP restant',
        changes: [
            '🪙 **Filtre "budget restant" dans la boutique :** Un bouton compact (≤ PP) s\'affiche désormais sur la même ligne que la barre de recherche dans chaque boutique de vie sociale. Actif, il masque tous les items que tu ne peux pas te payer avec tes PP restants. Le chiffre exact de PP disponibles s\'affiche dans le bouton quand le filtre est actif.',
        ]
    },
    {
        version: '15.16.37 - "La Brique Noire 🖤"',
        date: '2026-05-08',
        description: 'Brique noire : coût affiché, chargement effets, homonymes',
        changes: [
            '🏷️ **Coût affiché dans la liste déroulante :** La brique noire du constructeur affiche désormais le prix de base à côté de chaque item dans la liste déroulante (ex : "Capitaine d\'industrie (5 PP)"). Le prix proposé s\'initialise automatiquement avec ce coût de base dès la sélection.',
            '🔑 **Items homonymes avec prix différents :** Deux items portant le même nom mais avec des coûts différents sont maintenant distingués par leur prix dans la clé de stockage ("Nom (X PP)"). Le moteur de jeu supporte les deux formats (nouveau + legacy) pour la rétrocompatibilité.',
            '🐛 **Fix chargement des effets techniques :** Quand on revenait éditer un item existant dans l\'Encyclopédie, les effets compilés n\'apparaissaient plus dans le BonusBuilder. Le formulaire lisait `techData` (absent de la DB) au lieu de `effets_techniques`. Corrigé avec un fallback `techData ?? effets_techniques` dans `EncyclopediaModal`, `SocialItemForm` et `EntityForm`.',
        ]
    },
    {
        version: '15.16.36 - "La Plume du Docte 🖋️"',
        date: '2026-05-08',
        description: 'Fix notification correction joueur + CheckCheck icône',
        changes: [
            '🔔 **Notification de correction au joueur :** Quand le Docte marque un personnage comme "Corrigé", le joueur reçoit désormais un toast de succès au prochain login (✨ "Bonne nouvelle ! X a été corrigé par le Docte."). La notification est consommée automatiquement après affichage.',
            '🔁 **Fix re-détection après correction :** Un flag `correction_done` empêche l\'auto-détection de re-signaler indéfiniment les mêmes personnages après qu\'ils ont été traités par le Docte.',
            '🔧 **Fix icône CheckCheck manquante :** L\'icône de double coche du Télégraphe (`CheckCheck`) était absente du hub d\'icônes centralisé — ajoutée dans `config/icons.js`, la compilation ne plante plus.',
        ]
    },
    {
        version: '15.16.35 - "Le Sceau des Lectures ✉️"',
        date: '2026-05-08',
        description: 'Read receipts, corrections, filtres, bug XP repair',
        changes: [
            '✅ **Coches de lecture (Télégraphe) :** Les messages privés et de groupe affichent désormais des accusés de réception style WhatsApp — ✓ gris = envoyé, ✓✓ amber = lu. Pour les salons de groupe, un compteur indique combien de membres ont lu. Désactivé sur le salon public global.',
            '🛠️ **Système de correction de personnages :** Quand un personnage présente un problème (fée sans fiche Docte, données incohérentes), le joueur voit une modale au login demandant l\'autorisation de corriger. Le Docte reçoit une notification avec la liste des personnages autorisés à corriger.',
            '🔧 **Correction filtre Communauté & Métriques :** Les filtres par type d\'utilisateur (Super Admin, Gardien, Initié, Héritier) dans l\'onglet Utilisateurs fonctionnent à nouveau — le code traitait un ancien mode "staff" qui n\'existait plus dans le menu.',
            '⚡ **Fix crash réparation XP :** La reconstruction du journal ne plante plus avec l\'erreur `check_xp_coherence`. Quand les dépenses reconstruites dépassent le XP total enregistré, le total est automatiquement relevé — affiché clairement dans la modale de confirmation.',
            '✨ **Fiches Docte dans la Galerie des Fées :** Les Initiés voient maintenant la fiche complète (apparence, caractère, capacités, pouvoirs, atouts) de chaque type de fée directement dans l\'étape 1 de création.',
        ]
    },
    {
        version: '15.16.34 - "Le Grimoire du Docte 📖"',
        date: '2026-05-08',
        description: 'Indexation du Manuel du Joueur — lore & règles documentés',
        changes: [
            '📖 **Lecture complète du Manuel du Joueur (280 p.) :** Le PDF a été extrait et indexé en intégralité — 26 types de fées, 6 étapes de création, toutes les formules de jeu.',
            '📋 **REGLES_INDEX.md :** Fichier mémoire technique créé : types de fées, coûts XP, formules de combat, vérification de l\'implémentation code vs règles.',
            '🌿 **LORE_HERITIERS.md :** Fichier mémoire lore créé : univers Belle Époque, vocabulaire féérique, personnalités par type de fée, formules de messages suggérées.',
            '✅ **Vérification implémentation :** Toutes les formules XP, combat et stats ont été comparées au manuel — conformité 100% confirmée (xpCalculator.js, rulesEngine.js).',
        ]
    },
    {
        version: '15.16.33 - "La Vitrine de l\'Héritier 🃏"',
        date: '2026-05-08',
        description: 'Cartes personnages : réparation XP, télégraphe, filtre, XP lisibles',
        changes: [
            '🔧 **Badges réparation XP sur les cartes :** Le statut du journal XP (⏳ À réparer, ✅ Complet, ✨ Réparé…) est affiché directement sur chaque carte, visible uniquement par l\'admin. Le badge est cliquable pour lancer la reconstruction, avec modale de confirmation avant/après.',
            '🗑️ **Suppression du bouton "Reconstruire" redondant :** La puce de statut devient elle-même le déclencheur — plus économe en espace.',
            '💬 **Bouton Télégraphe dans le footer des cartes :** Une icône MessageCircle discrète apparaît à côté du pseudo du joueur sur les cartes qui ne m\'appartiennent pas, pour ouvrir une missive privée directement.',
            '🔍 **Filtre de recherche par onglet :** Un champ de recherche persiste entre les onglets (Mes personnages / Publics / Admin) et filtre par nom, nature féerique ou pseudo du joueur. Le compteur d\'onglet reflète les résultats filtrés.',
            '✨ **XP lisible sur les cartes :** Le badge XP affiche désormais `✨ restants / total XP` en un seul badge bicolore — les XP disponibles en amber, le total acquis en vert.',
        ]
    },
    {
        version: '15.16.32 - "L\'Œil du Docte 🔍"',
        date: '7 Mai 2026',
        changes: [
            '🐛 **Fix — Fiche inconnue dans les Cercles :** Un joueur qui crée un personnage après avoir rejoint un cercle voyait sa fiche affichée comme "Inconnue" pour le Docte, qui ne pouvait pas l\'ouvrir. Cause : `cercle_membres.character_id` pointait vers l\'ancien perso. Fix en deux volets : UI défensive (carte orange + badge "Fiche non liée" + bouton "En attente…" désactivé côté Docte) et nouvelle feature permettant au joueur de changer son Héritier directement depuis la table virtuelle via un sélecteur.',
            '✨ **Changer d\'Héritier dans un Cercle :** Sur sa propre carte, un joueur voit maintenant "Mon Héritier : [nom]" et un menu déroulant "Changer d\'Héritier…" qui met à jour `cercle_membres` en un clic et recharge la vue.',
            '📊 **Audit des index BDD :** Analyse complète des 32 tables — identification de 2 doublons d\'index (admin_settings, cercle_membres), 3 index GIN lourds inutiles sur characters (data, caracteristiques, competences_libres), et ~15 FK sans index (character_snapshots, chat_messages, chat_channels, heritier_notes, registre_forge…). Migration recommandée prête à appliquer.',
            '🚨 **Alerte sécurité identifiée :** RLS désactivé sur chat_channels, chat_messages et bug_reports — exposées publiquement. SQL de remédiation préparé, en attente de validation des politiques.',
        ]
    },
    {
        version: '15.16.31 - "Le Gardien du Seuil 🛡️"',
        date: '7 Mai 2026',
        changes: [
            '🛡️ **Validation pré-scellage complète :** `sealValidation.js` introduit un système de gardes multicouches avant l\'apposition du Sceau. Erreurs bloquantes (A→F) : type féérique reconnu, caractéristiques complètes, profils majeur ET mineur définis, 2 atouts féériques choisis, capacité féérique sélectionnée, pouvoirs = rang de Féérie (1 par rang), toutes les prédilections utiles/futiles au choix remplies.',
            '⚠️ **Avertissements non-bloquants (G) :** Si des points restent non dépensés à la création (utiles verts, rangs gratuits Esprit 🧠, loisirs futiles), le joueur en est averti dans la modale de confirmation — il peut quand même sceller en connaissance de cause.',
            '🎨 **ConfirmModal enrichie :** Nouvelle prop `errors[]` (liste rouge, bouton Confirmer masqué) et `warnings[]` (encart jaune, confirmation toujours possible). En-tête rouge si erreurs bloquantes, amber sinon. Rétrocompatible — aucun autre usage impacté.',
            '🔧 **Fix — Atouts indépendants de Féérie :** La validation atouts utilise le constant `MAX_ATOUTS = 2` (fixe), sans lien avec le rang de Féérie. La Féérie détermine uniquement le nombre de Pouvoirs.',
        ]
    },
    {
        version: '15.16.30 - "L\'Archiviste du Passé 🔧"',
        date: '7 Mai 2026',
        changes: [
            '🧠 **Bonus Esprit post-scellage :** Les points d\'Esprit achetés avec des XP après le scellage débloquent désormais des rangs gratuits dans les compétences d\'Érudit et de Savant (comme à la création). Le calcul compare `esprit_actuel` vs `esprit_scellé` et attribue les rangs via `bonusEspritXP` − `investPost`.',
            '📓 **Journalisation des rangs gratuits (Esprit) :** Chaque rang gratuit est tracé dans le journal avec le nouveau code `ESPRIT_BONUS_UTILE` et `valeur: 0`. Affichage "🧠 Gratuit" dans le Journal des Flux de l\'Âme au lieu d\'une valeur XP nulle invisible.',
            '👁️ **Fix — Journal incomplet en lecture seule :** Quand un personnage scellé est ouvert en lecture seule (par un autre joueur ou depuis les Cercles), le journal était tronqué si `historique_xp` en base était partiel (condition `length === 0` jamais déclenchée). On force désormais la reconstruction client-side avant le `LOAD_CHARACTER`, comme le fait `handleAppropriate`.',
            '📜 **Nouveau — `CHARACTER_SCHEMA.md` :** Document vivant décrivant l\'intégralité du schéma personnage : colonnes Supabase, structure JSONB `data{}`, sous-schémas (`caracteristiques`, `competencesLibres`, `vieSociale`, `stats_scellees`, `computedStats`), tableau des origines de spécialités, flow de chargement, pièges connus.',
            '🔒 **Refactor — Action `SEAL_CHARACTER` :** Le scellage est désormais une action dédiée dans `characterReducer` (remplace l\'intercept `UPDATE_FIELD`). Capture atomique et exhaustive de `stats_scellees` : caractéristiques, atouts, compétences libres, futiles, fortune, pouvoirs.',
            '🛠️ **Nouveau — Outil admin de reconstruction des journaux :** `TabRepairJournaux` (super_admin uniquement) liste tous les personnages scellés, détecte les journaux incomplets, et permet de reconstruire les `DEPENSE` depuis `stats_scellees` — tout en préservant les `GAIN` existants. Recherche par nom, filtre "À réparer / Tous", et modale de confirmation avec tableau avant/après.',
            '🔍 **Audit Supabase — 20 personnages identifiés :** Requête SQL d\'analyse sur l\'intégralité des personnages scellés : classification en "journal vide", "GAIN uniquement", "partiel" et "complet". Emet, Alafard, Louise Dubois, Maudierne, Una et ~15 autres bénéficieront de la reconstruction.',
        ]
    },
    {
        version: '15.16.29 - "Le Parchemin Complet 📜"',
        date: '7 Mai 2026',
        changes: [
            '🐛 **Fix critique — Fiches des autres joueurs incomplètes :** Les onglets "Public" et "Admin" de `CharacterList` passaient le personnage light (13 colonnes) à `onSelectCharacter` au lieu de charger la fiche complète via `getFullCharacter()`. Résultat : compétences, atouts, pouvoirs, data et stats manquaient dans le récap et le PDF. Corrigé en routant ces deux onglets via `handleSelectCharacter` comme l\'onglet "Mes personnages".',
            '✨ **Fix — Détail futiles (bonus magique) :** `getFutileBreakdown` ne comptabilisait pas les bonus magiques issus d\'atouts/pouvoirs sur les compétences futiles, causant un écart entre la valeur affichée et la somme de la décomposition. Ajout de `bonusMagique` et `bonusMagLabel` dans le breakdown.',
            '✨ **Fix — Origines des spécialités en mode détaillé :** `allSpecialties` stocke désormais des objets `{nom, origine}` au lieu de simples strings. Les spécialités sont taguées Créa / XP / Métier / Inné / magique avec les couleurs correspondantes dans la vue détaillée.',
            '🔒 **Fix — Snapshot scellage (futiles + fortune) :** Le reducer `UPDATE_FIELD` intercepte désormais le premier scellage pour capturer `competencesFutiles.rangs` et `fortune` dans `stats_scellees`. Les anciens personnages d\'Emet ont été corrigés rétroactivement en base.',
            '🔍 **Fix — Ressort:1 d\'Emet à la création :** Preuve mathématique via XP_SOLDE, puis correction SQL de `stats_scellees.competencesLibres.rangs.Ressort` pour les copies d\'Emet.',
            '🔙 **Fix — Retour aux Cercles :** Depuis un profil vu dans un Cercle, le bouton "Retour" ramène maintenant au Cercle (via `location.state.from`) au lieu des Archives. Le libellé s\'adapte dynamiquement.',
        ]
    },
    {
        version: '15.16.28 - "La Source Unique 🏛️"',
        date: '7 Mai 2026',
        changes: [
            '🏛️ **Refactor — Source unique de vérité (XP) :** `getXpState()` calcule désormais `xp_depense` depuis `historique_xp` (somme algébrique du journal) au lieu de lire le champ `xp_depense` en base. Le journal fait foi ; le champ DB n\'est plus qu\'un cache dérivé mis à jour à chaque sauvegarde.',
            '🔕 **Refactor — Fin de la double-écriture :** `LOG_XP_TRANSACTION` dans le moteur ne mute plus `xp_depense` en mémoire. Un seul save → un seul calcul → une valeur cohérente.',
            '🏷️ **Nouvelle fonctionnalité — Codes canoniques XP :** Chaque transaction possède désormais un champ `code` (ex: `CARAC_AUGMENTATION`, `FORTUNE_ELEVATION`, `ATOUT_ACQUISITION`…) permettant un filtrage programmatique sans fragile correspondance de strings. 15 codes définis dans `XP_CODES`.',
            '📊 **Nouveau — Table SQL `xp_transactions` :** Miroir queryable de `historique_xp` (JSONB) synchronisé à chaque sauvegarde. Permet analytics cross-personnages, filtrage SQL par code/type, vues de synthèse (`xp_summary`). Architecture write-to-both : le JSONB reste source primaire.',
            '🔧 **Nouveau — `adminMigration.js` :** Utilitaire one-shot `migrateXpHistories(gameData)` pour peupler `historique_xp` en base pour tous les anciens personnages scellés qui n\'en ont pas encore. Supporte mode `dryRun` et callbacks de progression.',
            '🧹 **Nettoyage — Consumers XP :** `CharacterCreator.jsx`, `FortuneController.js` et `pixieBrain.js` utilisent maintenant `getXpState()` au lieu de calculer `(xp_total - xp_depense)` manuellement.'
        ]
    },
    {
        version: '15.16.27 - "Le Grand Livre des Âmes 📒"',
        date: '7 Mai 2026',
        changes: [
            '🏗️ **Refactor majeur — Journal des Âmes (XP) :** Toutes les dépenses et remboursements d\'XP passent désormais par `LOG_XP_TRANSACTION` au lieu de muter `xp_depense` directement. 6 composants migrés : `StepPouvoirs`, `StepAtouts`, `AnomalieFeeriqueWidget`, `useCompetencesLibres`, `StepCompetencesFutiles`, `useVieSociale`. Le journal peut désormais reconstituer fidèlement l\'historique complet d\'un personnage.',
            '🐛 **Fix — historyReconstructor (Fortune fantôme) :** La Fortune accordée par le métier/la Vie Sociale ne génère plus de fausses entrées XP dans le journal. Le plancher de Fortune est maintenant calculé depuis les achats réels (`fortune_score` + `fortune_bonus` des items).',
            '🐛 **Fix — historyReconstructor (Fortune coût) :** Remplacement du coût fixe `10 XP` par la vraie formule `getFortuneCost()` (tenant compte des rangs Classe et Sciences).',
            '🐛 **Fix — historyReconstructor (Futiles .rangs) :** La reconstruction lisait `competencesFutiles` (objet parent) au lieu de `competencesFutiles.rangs`, ce qui produisait un écart d\'1 XP. Corrigé avec `?.rangs`.',
            '✨ **Fix — Journal des Âmes (Groupement) :** Les entrées consécutives de même nature dans le journal sont désormais fusionnées en une seule ligne avec un badge `×N`, pour une lecture plus claire.',
            '🔒 **Fix — Dupliquer / Adopter un héritage :** Ces deux actions préservent maintenant le statut `scellé` d\'un personnage si l\'original l\'était. L\'historique XP est également forcé en reconstruction complète pour garantir un journal cohérent.',
            '🎨 **Fix — Paramètres (Notifications) :** Suppression du décalage visuel (`ml-8`) sur les boîtes de réglages de notifications dans `AccountSettings.js`.'
        ]
    },
    {
        version: '15.16.26 - "Le Polyglotte Corrigé 🌍"',
        date: '6 Mai 2026',
        changes: [
            '🐛 **Fix — Érudition & Langues (PDF & Fiche) :** Correction d\'un bug dans `WidgetLangues.js` où la suppression de la langue maternelle stockait le tableau entier `["Français","Anglais","Italien"]` au lieu d\'une string. Résultat visible : `FrançaisAnglaisItalien (Maternelle) • Français • Anglais • Italien` sur la fiche et le PDF. Fix : `newLangues[0]` au lieu de `newLangues`. Requête SQL de migration fournie pour corriger les personnages déjà corrompus en base.'
        ]
    },
    {
        version: '15.16.25 - "Le Grand Ménage de Printemps 🧹"',
        date: '6 Mai 2026',
        changes: [
            '🗂️ **Refactoring — Extraction de sous-composants :** Trois composants enfants colocalisés avec leur parent ont été extraits dans leurs propres fichiers : `CharacterCard` (depuis `CharacterList`), `ChangeCard` (depuis `ValidationsPendantes`), `ActiveCercleView` (depuis `CerclesDashboard`). Les fichiers passent de 534–666 lignes à ~350–390 lignes chacun.',
            '📜 **Refactoring — Archivage du changelog :** Les entrées historiques de `version.js` (versions 2.x à 15.11.x) ont été déplacées dans `version.legacy.js`, non importé par l\'application. Le fichier principal passe de 1639 à 162 lignes — économie directe de tokens à chaque session.',
            '🗺️ **Infrastructure — Carte du projet :** Création de `PROJECT_MAP.md` dans le dossier mémoire de l\'assistant : architecture par zones, responsabilités des fichiers clés, et catalogue des pièges non-évidents. Mise à jour de `MEMORY.md` pour le référencer en premier.'
        ]
    },
    {
        version: '15.16.24 - "Le Grimoire Illustré 📖"',
        date: '6 Mai 2026',
        changes: [
            '🖼️ **Parchemin PDF — Portraits :** Les deux portraits du personnage (masqué et démasqué) apparaissent désormais sur le PDF exporté. Le portrait masqué orne l\'en-tête de la page 1, le portrait féérique s\'affiche en haut de la page 2.',
            '⚔️ **Parchemin PDF — Stats de combat :** Les statistiques de combat affichées sur le PDF sont maintenant calculées en temps réel via le moteur de règles, garantissant une cohérence parfaite avec le Bilan. Compétences futiles, équipement et contacts s\'affichent correctement (ils étaient vides auparavant).',
            '📐 **Parchemin PDF — Compression A4 :** La page 1 du PDF a été resserrée (tailles de police, marges, espacements) pour tenir confortablement sur une feuille A4 à l\'impression.',
            '🎛️ **Encyclopédie — Spécialités (UI) :** Le bouton "Vue groupée" est remplacé par un élégant slider CSS sans texte. Le bouton "Catalogue de référence" est remplacé par le bouton standard "Suggérer une modification".',
            '✏️ **Encyclopédie — Spécialités (Édition) :** Les spécialités sont désormais éditables ! La modale de proposition s\'ouvre correctement, avec un formulaire adapté : nom, description, et sélecteur de compétence parente (BonusBuilder et sélecteur de fées masqués, non pertinents ici).',
            '🔧 **Refactoring DRY — Icônes :** Migration de 39 fichiers depuis les imports directs `lucide-react` vers le hub centralisé `src/config/icons.js`. Correction des erreurs ESLint associées (icône `Print` inexistante, BOM Unicode, imports inutilisés).'
        ]
    },
    {
        version: '15.16.23 - "Le Daguerréotype Double 🖼️"',
        date: '5 Mai 2026',
        changes: [
            '🖼️ **Personnalisation du Masque (Nouvelle Fonctionnalité) :** L\'étape 10 de création de personnage dispose désormais d\'un encart "Le Daguerréotype Double". Deux zones d\'import d\'image distinctes permettent d\'associer un portrait humain (L\'Apparence Sociale) et un portrait féérique (La Nature Profonde) à chaque Héritier.',
            '👁️ **Loi du Silence :** Un bouton de bascule permet au joueur de choisir si sa véritable nature féérique est visible par les autres membres du Cercle, ou gardée secrète.',
            '🗄️ **Architecture (Migration DB) :** Trois nouvelles colonnes dédiées sur la table `characters` (`portrait_masked_url`, `portrait_unmasked_url`, `is_unmasked_revealed`) et un bucket Supabase Storage sécurisé (`portraits`) accueillent désormais les images. Les RLS protègent les uploads de chaque joueur.'
        ]
    },
    {
        version: '15.16.22 - "Le Notaire Réparé 📜"',
        date: '5 Mai 2026',
        changes: [
            '🐛 **Don de personnage (Bloquant) :** Correction d\'un bug introduit lors d\'une refonte antérieure — le code de don était écrit uniquement dans le JSONB `data`, alors que la RPC `claim_character_by_code` le cherche dans la colonne dédiée `transfer_code`. Le code est désormais écrit dans les deux emplacements simultanément. Les dons fonctionnent à nouveau normalement.'
        ]
    },
    {
        version: '15.16.21 - "Le Voile Levé 👁️"',
        date: '4 Mai 2026',
        changes: [
            '👁️ **Connexion (UX) :** Le formulaire d\'authentification dispose désormais d\'un bouton Œil permettant de révéler ou masquer le mot de passe saisi. Fonctionne en mode Connexion comme en mode Inscription.'
        ]
    },    {
        version: '15.16.20 - "Le Filtre du Marchand 🔍"',
        date: '4 Mai 2026',
        changes: [
            '🔍 **Vie Sociale & Équipement (UX) :** La boutique d\'équipement dispose désormais d\'un champ de recherche instantané. Tapez quelques lettres pour filtrer dynamiquement l\'ensemble du catalogue du profil actif, toutes catégories confondues. Une croix de réinitialisation apparaît dès qu\'un filtre est actif.'
        ]
    },    {
        version: '15.16.19 - "L\'Ombre des Sicaires 🗡️"',
        date: '2 Mai 2026',
        changes: [
            '🗡️ **Vie Sociale & Équipement (Hotfix) :** L\'algorithme de la boutique lit désormais parfaitement la nouvelle architecture de la base de données permettant à un Contact (ou un objet) d\'appartenir à de multiples Profils professionnels. Les réductions octroyées par vos statuts secrets (comme Membre des Sicaires) s\'appliquent désormais avec une tolérance intelligente, même si le nom de l\'objet diffère légèrement selon votre métier.',
            '🧠 **Forge (Constructeur Visuel) :** Le champ "Ajustement Prix Boutique" bénéficie dorénavant d\'un système d\'autocomplétion natif. Les Gardiens du Savoir peuvent désormais rechercher dynamiquement un objet ou un contact existant au fur et à mesure de leur frappe, éradiquant les erreurs d\'orthographe.'
        ]
    },    {
        version: '15.16.18 - "L\'Inquisiteur et le Masque 🎭"',
        date: '1 Mai 2026',
        changes: [
            '🎭 **Attributs & Parchemins (Évolution) :** Suite au signalement de Chninkel, la caractéristique "Masque" possède désormais son propre contrôleur d\'expérience à l\'Étape 3 (Pouvoirs). De plus, le triptyque magique sacré (Féérie, Masque, Tricherie) s\'imprime enfin fièrement au sommet de la deuxième page de vos fiches PDF.',
            '👻 **Purification du Code (Architecture) :** Une immense traque des fantômes algorithmiques a été menée par notre Inquisiteur syntaxique sur l\'ensemble du Grimoire. Les mémoires orphelines, imports inutilisés et dépendances asynchrones ont été purgés. Bonus : Le Grimoire Personnel profite désormais d\'un écran de déchiffrage fluide et immersif à son ouverture.'
        ]
    },    {
        version: '15.16.16 - "Le Sang Bleu Révélé 🩸"',
        date: '1 Mai 2026',
        changes: [
            '👑 **Parchemins (PDF & Bilan) :** L\'encart des titres honorifiques s\'intitule désormais "Familles, Titres & Statuts" pour correspondre scrupuleusement à la terminologie officielle du Livre de Base.',
            '🧠 **Cerveau Central (Filtre d\'Export) :** L\'algorithme de génération de la Bible Autonome capture désormais correctement les objets sociaux de catégorie "statut". Vos appartenances aux sociétés secrètes et vos ascendances nobles ne seront plus jamais noyées au milieu de l\'équipement matériel commun.'
        ]
    },    {
        version: '15.16.15 - "La Douane Linguistique 🌍"',
        date: '1 Mai 2026',
        changes: [
            '🌍 **Langues & Érudition (Hotfix) :** L\'Étape 10 de personnalisation scanne de nouveau correctement l\'intégralité des achats multiples effectués dans la boutique. Il est dorénavant possible de débloquer plusieurs dialectes rares ou européens sans que le système n\'en compte qu\'un seul.'
        ]
    },    {
        version: '15.16.14 - "La Diète de l\'Imprimeur 🖨️"',
        date: '30 Avril 2026',
        changes: [
            '🖨️ **Imprimerie (PDF) :** Résolution des sauts de page disgracieux sur la fiche de personnage exportée. Le bloc "Combat & Santé" a été rendu techniquement insécable, garantissant que son titre ne se retrouve plus jamais séparé de ses cercles de statistiques.',
            '📏 **Mise en page (CSS) :** Application d\'une cure d\'amaigrissement stricte sur les marges d\'impression de la première page. Cette récupération de quelques millimètres précieux permet d\'aspirer le bloc de combat vers le haut et d\'éviter la création intempestive d\'une page blanche.'
        ]
    },    {
        version: '15.16.13 - "L\'Inventaire Déployé 🎒"',
        date: '30 Avril 2026',
        changes: [
            '📄 **Parchemins (Bilan & PDF) :** Le bloc fourre-tout "Détails & Inventaire" a été entièrement démantelé. Les Compétences Futiles, l\'Équipement, les Contacts, les Langues et les Titres disposent désormais chacun de leur propre encart dédié.',
            '📏 **Mise en page (UX) :** Ces nouveaux encarts s\'étendent désormais sur toute la largeur de la feuille de personnage, offrant une bien meilleure lisibilité et résolvant les problèmes de textes tronqués pour les Héritiers possédant de vastes inventaires.'
        ]
    },    {
        version: '15.16.12 - "L\'Héritage Révélé 🧬"',
        date: '30 Avril 2026',
        changes: [
            '👁️ **Encyclopédie (Consultation) :** Résolution de l\'anomalie rendant invisible la Magie et l\'Héritage Inné des espèces féériques lors de leur simple consultation dans la base de données.',
            '🧠 **Cerveau Séparé (Hook) :** Alignement strict des alias de la requête SQL du composant `useEncyclopedia` sur ceux du moteur central (`supabaseGameData`). L\'interface visuelle parvient désormais à lire et afficher correctement les Capacités, Pouvoirs et Atouts de chaque fée explorée.'
        ]
    },    {
        version: '15.16.11 - "La Vitrine aux Trophées 🏆"',
        date: '30 Avril 2026',
        changes: [
            '🏆 **Communauté (Forge des Titres) :** La section d\'édition des badges honorifiques est dorénavant protégée par le sceau de l\'Architecte. Les joueurs peuvent y admirer l\'ensemble des trophées existants pour connaître les accomplissements à débloquer, mais l\'enclume de création et les pouvoirs de destruction restent l\'apanage exclusif du Super Administrateur.'
        ]
    },    {
        version: '15.16.10 - "L\'Échelle de l\'Évolution 🪜"',
        date: '30 Avril 2026',
        changes: [
            '📈 **Moteur de Jeu (Évolution) :** Application stricte de la règle du Livre de Base sur la progression des Profils. Lors d\'une dépense d\'expérience, l\'augmentation du Rang de Profil n\'octroie plus une simple addition linéaire, mais un cumul dynamique (le passage au Rang 3 offre 3 PP, et le passage ultérieur au Rang 4 offre 4 PP additionnels).',
            '🧠 **Cerveau Central (Conscience Temporelle) :** Le super-calculateur a été doté d\'une mémoire absolue. Il analyse la photographie de votre Héritier au moment exact de son scellage (`stats_scellees`), puis la compare avec son niveau de maîtrise actuel post-dépenses d\'XP pour calculer et distribuer les budgets de Points de Personnage sans la moindre erreur.'
        ]
    },    {
        version: '15.16.7 - "Le Carrefour des Spécialités 🛤️"',
        date: '29 Avril 2026',
        changes: [
            '🛤️ **Forge (BonusBuilder) :** La brique rose "Choix de Spécialité" a été totalement refondue. Les Gardiens peuvent désormais proposer un choix entre des spécialités appartenant à des compétences mères totalement différentes (ex: *Mêlée: Épée* OU *Tir: Pistolet*). La migration des anciennes briques vers le nouveau format se fait automatiquement à l\'ouverture de l\'outil.',
            '🧠 **Cerveau Central (Cerbère) :** Le moteur d\'analyse du personnage a appris à scinder dynamiquement les chaînes composites (grâce au séparateur `:`) pour affecter la spécialité choisie à la bonne compétence de base dans le Bilan.',
            '🖨️ **Parchemins (PDF & JSON) :** La Bible Autonome et le générateur PDF ont été recâblés sur ce nouveau format universel, garantissant que ces choix croisés s\'impriment correctement sur la feuille de personnage finale.'
        ]
    },    {
        version: '15.16.1 - "Le Tri Social 👔"',
        date: '29 Avril 2026',
        changes: [
            '👔 **Ergonomie (Vie Sociale) :** Remplacement intelligent du filtre de l\'Encyclopédie. L\'onglet de Vie Sociale et d\'Équipement ne propose plus de filtrer par Espèce Féérique, mais propose dorénavant un tri logique par "Profils Autorisés" (Aventurier, Savant, Gentleman...).',
            '🧠 **Cerveau Séparé :** Optimisation du hook `useEncyclopedia`. Le moteur de recherche (useMemo) englobe désormais la matrice de filtrage des profils, et nettoie automatiquement les listes affichées à l\'écran sans le moindre temps de latence.'
        ]
    },    {
        version: '15.15.0 - "La Fée Indépendante 🧚‍♀️"',
        date: '27 Avril 2026',
        changes: [
            '✂️ **Architecture (Découpage) :** Exorcisme majeur de l\'Étape 1. Le panneau des détails de la fée a été extrait vers un composant visuel autonome (`FairyDetailsPanel.js`), allégeant drastiquement le chef d\'orchestre principal.',
            '🧹 **Purification (Code Mort) :** Nettoyage par le vide des variables orphelines, des imports d\'icônes inutilisés et de l\'ancien code de bascule pour le sexe biologique de la fée.',
            '🧠 **Performances (React) :** Sécurisation absolue des Hooks (`useCallback`, `useEffect`) sur l\'assistant Pixie et sur la piste de dés tridimensionnelle pour éviter les re-rendus infinis et satisfaire les règles strictes de compilation.'
        ]
    },
    {
        version: '15.14.0 - "La Magie Décomposée 🔮"',
        date: '27 Avril 2026',
        changes: [
            '🔮 **Lisibilité (Magie) :** Le statut des Pouvoirs n\'est plus résumé sur une seule étiquette étouffante. Chaque pouvoir affiche désormais fièrement deux sceaux distincts : son Niveau (Standard, Profond, Légendaire) et sa Visibilité (Masqué, Démasqué).',
            '♻️ **Architecture (DRY) :** Centralisation du moteur de badges magiques dans le Dictionnaire du Jeu. Les composants de l\'Encyclopédie et de la Création de personnage se délestent de dizaines de lignes de code redondantes.',
            '🎨 **Design System :** Application d\'une charte colorimétrique claire pour les nouveaux doubles badges : Émeraude pour le Standard, Indigo pour le Profond, et Doré pour le Légendaire.'
        ]
    },    {
        version: '15.13.0 - "La Mémoire Intacte 🧠"',
        date: '27 Avril 2026',
        changes: [
            '🛡️ **Stabilité Temporelle (Anti-Amnésie) :** Vos brouillons de personnages et signalements de bugs sont désormais en sécurité. Le noyau du jeu ne se réinitialise plus inutilement lorsque vous basculez d\'un onglet à l\'autre (ex: pour lire vos PDF).',
            '🧠 **Architecture (Cerveau Séparé) :** Exorcisme majeur de la Modale de l\'Encyclopédie. Toute l\'énorme machinerie traduisant les données brutes de la base de données vers l\'interface visuelle a été isolée dans un Hook autonome (`useEncyclopediaModal`).',
            '🧲 **Ergonomie (Tri Magnétique) :** Lors de l\'édition d\'une Fée, les Atouts, Pouvoirs et Capacités déjà acquis sont dorénavant aimantés au sommet de la liste, classés par ordre alphabétique, évitant de longues recherches.',
            '✨ **Éditeur Narratif (Auto-Formateur) :** Finies les longues lignes condensées et illisibles ! Les Avantages et Désavantages s\'affichent sous forme de puces élégantes, et l\'éditeur ajoute dynamiquement la puce suivante via la touche Entrée.',
            '🧹 **Nettoyage (Console) :** Purge des fonctions génératrices de clés (UUID) obsolètes dans le moteur de l\'Encyclopédie pour apaiser le compilateur.'
        ]
    },    {
        version: '15.12.0 - "La Fontaine du DRY ⛲"',
        date: '26 Avril 2026',
        changes: [
            '🧠 **Architecture (Cerveau Centralisé) :** Éradication totale des calculs de combat en doublon. Le moteur central (Reducer) compile désormais de manière autonome l\'Esquive, la Parade et les Points de Vie dès qu\'une compétence évolue, devenant l\'unique dépositaire de la Vérité Absolue.',
            '☁️ **Base de Données (Purge) :** Le compacteur de sauvegarde vers Supabase a été allégé de ses redondances mathématiques. Il photographie dorénavant l\'état exact du Cerveau sans recalculer le combat, garantissant une intégrité absolue des données JSONB.',
            '📜 **Parchemin (Pureté Front-End) :** La page du Bilan Visuel a été délestée de son usine à gaz algorithmique. Elle redevient une interface React pure (JSX/Tailwind) qui se contente d\'afficher les statistiques pré-calculées, supprimant toute divergence entre l\'affichage à l\'écran et le PDF imprimé.'
        ]
    },
    // ============================================================================
    // 🧠 REX — Mémoire de l\'Assistant (ne pas supprimer, ne pas afficher dans l\'UI)
    // ============================================================================
    // Session du 16 Mai 2026 — Bug « Sans plancher » + Procédure admin
    //
    // Ce qui a été appris :
    //   1. Ne JAMAIS mocker `bonusCalculator` dans les tests hooks — `jest.mock`
    //      avec `jest.fn()` dans la factory produit silencieusement un mock cassé
    //      qui retourne `undefined`. Utiliser le module réel (pur, sans effets de bord).
    //
    //   2. Pour déboguer un mock suspect : ajouter un test `it('debug')` qui
    //      `require()` le module et appelle la fonction directement — ça évite
    //      de tourner en rond 30 minutes.
    //
    //   3. Message aux Héritiers : le rédiger AVANT le commit, il fait partie
    //      intégrante de la procédure `/version`.
    //
    //   4. Ne pas hésiter à lancer `node scripts/backup_supabase.js` dès l\'ouverture
    //      de session — déjà dans les règles, gratuit, 2 secondes.
    //
    //   5. Quand on ajoute une fonctionnalité admin (restauration de plancher),
    //      prévoir des tests de non-régression sur TabRepairJournaux pour couvrir
    //      les cas : validation échouée, restauration réussie, mise à jour du statut.
    //
    // Tests de non-régression à créer (TODO) :
    //   - TabRepairJournaux.restoreFloor : validation OK → stats_scellees en base
    //   - TabRepairJournaux.restoreFloor : validation échoue → rien n\'est persisté
    //   - TabRepairJournaux.restoreFloor : plancher restauré + journal OK → statut OK
    //   - TabRepairJournaux.restoreFloor : plancher restauré + journal incomplet → statut PENDING
    // ============================================================================
];

// ✨ EXTRACTION DYNAMIQUE (Le Parseur est sécurisé !)
// On coupe la chaîne sur le tiret pour récupérer juste le numéro pour l'UI,
// tout en conservant le nom complet dans la modale des archives.
export const APP_VERSION = VERSION_HISTORY[0].version.split(' - ')[0] || VERSION_HISTORY[0].version;
export const BUILD_DATE = VERSION_HISTORY[0].date;

