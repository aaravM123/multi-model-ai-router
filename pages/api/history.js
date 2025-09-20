import fs from "fs";
import path from "path";

export const config = {
  runtime: 'nodejs', // Not edge — needed for fs
};

export default async function handler(req, res) {
  const logFilePath = path.resolve("logs/history.json");

  try {
    const file = fs.readFileSync(logFilePath, "utf-8");
    const logs = JSON.parse(file);

    // 🗓️ Filter logs from today
    const today = new Date().toISOString().split("T")[0];
    const todayLogs = logs.filter(entry => entry.timestamp.startsWith(today));

    const total = todayLogs.length;
    const successes = todayLogs.filter(l => l.success).length;
    const fails = total - successes;

    const modelCounts = {
      openai: 0,
      llama: 0,
      claude: 0,
    };

    todayLogs.forEach(l => {
      if (modelCounts[l.model] !== undefined) {
        modelCounts[l.model]++;
      }
    });

    const summaryHTML = `
      <div style="font-family:sans-serif;margin-bottom:20px;">
        <h2>📊 Daily Usage Summary (${today})</h2>
        <p><strong>Total Requests:</strong> ${total}</p>
        <p><strong>Success Rate:</strong> ${successes}/${total} (${Math.round((successes / total) * 100 || 0)}%)</p>
        <p><strong>Model Usage:</strong></p>
        <ul>
          <li>OpenAI: ${modelCounts.openai}</li>
          <li>LLaMA: ${modelCounts.llama}</li>
          <li>Claude: ${modelCounts.claude}</li>
        </ul>
      </div>
    `;

    const tableHTML = logs.map(log => `
      <tr>
        <td>${log.prompt}</td>
        <td>${log.model}</td>
        <td style="color: ${log.success ? 'green' : 'red'};">
          ${log.success ? '✅' : '❌'}
        </td>
        <td>${new Date(log.timestamp).toLocaleString()}</td>
      </tr>
    `).join('');

    const html = `
      <html>
        <head>
          <title>Interaction History</title>
          <style>
            body { font-family: sans-serif; padding: 20px; background: #f9f9f9; }
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; }
            th { background-color: #f2f2f2; }
            tr:nth-child(even) { background-color: #f9f9f9; }
          </style>
        </head>
        <body>
          <h1>📁 AI Model Interaction Logs</h1>
          ${summaryHTML}
          <table>
            <thead>
              <tr>
                <th>Prompt</th>
                <th>Model</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              ${tableHTML}
            </tbody>
          </table>
        </body>
      </html>
    `;

    res.setHeader("Content-Type", "text/html");
    res.status(200).send(html);
  } catch (err) {
    res.status(500).send(`<p>Error reading history log: ${err.message}</p>`);
  }
} 