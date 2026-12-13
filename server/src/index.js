import { createApp } from "./app.js";
import { loadConfig } from "./config.js";
import { createMailer } from "./mailer.js";

const config = loadConfig();
const server = createApp({ sendMail: createMailer(config.mail), trustProxy: config.trustProxy });

server.listen(config.port, () => console.log(`API contact à l'écoute sur le port ${config.port}`));
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => server.close(() => process.exit(0)));
