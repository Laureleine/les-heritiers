import { logError } from './errorLogger';

let initialized = false;

function isExtensionError(stack) {
    return !!(stack && (stack.includes('chrome-extension://') || stack.includes('moz-extension://') || stack.includes('safari-extension://')));
}

export function initErrorMonitor() {
    if (initialized) return;
    initialized = true;

    const serializeArg = (a) => {
        if (a instanceof Error) return a.message;
        if (a !== null && typeof a === 'object') return a.message ? String(a.message) : JSON.stringify(a);
        return String(a);
    };

    // Override console.error
    const originalError = console.error.bind(console);
    console.error = (...args) => {
        originalError(...args);
        const stack = args.find(a => a instanceof Error)?.stack;
        if (isExtensionError(stack)) return;
        const message = args.map(serializeArg).join(' ');
        logError({ type: 'error', message, stack });
    };

    // Override console.warn
    const originalWarn = console.warn.bind(console);
    console.warn = (...args) => {
        originalWarn(...args);
        const message = args.map(serializeArg).join(' ');
        logError({ type: 'warn', message });
    };

    // Erreurs JS non rattrapées
    window.onerror = (message, source, lineno, colno, error) => {
        if (isExtensionError(source) || isExtensionError(error?.stack)) return;
        logError({
            type: 'error',
            message: String(message),
            stack: error?.stack || `${source}:${lineno}:${colno}`,
        });
    };

    // Promesses rejetées non rattrapées
    window.addEventListener('unhandledrejection', (event) => {
        const reason = event.reason;
        const stack = reason instanceof Error ? reason.stack : null;
        if (isExtensionError(stack)) return;
        const message = reason instanceof Error ? reason.message : String(reason);
        logError({ type: 'unhandled_promise', message, stack });
    });
}
