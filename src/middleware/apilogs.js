const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const db = require("../../config/db")
const dbPath = path.join(__dirname, "apilogs.db");


const apiLogger = (req, res, next) => {
  const start = Date.now();

  let oldSend = res.send;
  let responseBody;

  res.send = function (body) {
    responseBody = body;
    return oldSend.apply(res, arguments);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;

    const logEntry = {
      method: req.method,
      endpoint: req.originalUrl,
      request_body: JSON.stringify(req.body || {}),
      response_body: typeof responseBody === "object" ? JSON.stringify(responseBody) : responseBody || null,
      status_code: res.statusCode,
      ip_address: req.ip,
      user_agent: req.headers["user-agent"],
      duration_ms: duration,
    };

    db.run(
      `INSERT INTO api_logs 
      (method, endpoint, request_body, response_body, status_code, ip_address, user_agent) 
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        logEntry.method,
        logEntry.endpoint,
        logEntry.request_body,
        logEntry.response_body,
        logEntry.status_code,
        logEntry.ip_address,
        logEntry.user_agent,
      ],
      (err) => {
        if (err) {
          console.error("Error inserting API log:", err.message);
        }
      }
    );
  });

  next();
};

module.exports = apiLogger;
