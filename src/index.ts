import { config } from "./config/index.js";
import { redact } from "./config/redact.js";

console.log("Application starting...");

const shutdown = (signal: string) => {
  console.log(`Received ${signal}, shutting down gracefully...`);
  process.exit(0);
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

// 秘密情報をログに残さないため、値は伏せ字にする
console.log("Config loaded:", redact(config));
