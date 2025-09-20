import fs from "fs";
import path from "path";

const logFilePath = path.resolve("logs/history.json");

export async function logInteraction({ prompt, model, success = true }) {
  try {
    const timestamp = new Date().toISOString();
    const entry = { prompt, model, success, timestamp };

    let logs = [];
    if (fs.existsSync(logFilePath)) {
      const file = fs.readFileSync(logFilePath, "utf-8");
      logs = JSON.parse(file);
    }

    logs.push(entry);
    fs.writeFileSync(logFilePath, JSON.stringify(logs, null, 2));
  } catch (err) {
    console.error("❌ Failed to log interaction:", err);
  }
}
