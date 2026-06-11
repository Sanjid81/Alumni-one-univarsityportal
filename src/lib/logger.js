/**
 * @typedef {"debug" | "info" | "warn" | "error"} LogLevel
 */

function log(level, message, meta) {
    if (process.env.NODE_ENV === "production" && level === "debug") {
        return;
    }
    const payload = meta === undefined ? message : { message, meta };
    switch (level) {
        case "debug":
            console.debug(payload);
            break;
        case "info":
            console.info(payload);
            break;
        case "warn":
            console.warn(payload);
            break;
        case "error":
            console.error(payload);
            break;
    }
}
export const logger = {
    debug: (message, meta) => log("debug", message, meta),
    info: (message, meta) => log("info", message, meta),
    warn: (message, meta) => log("warn", message, meta),
    error: (message, meta) => log("error", message, meta),
};
