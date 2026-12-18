import { existsSync } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import nodemailer from "nodemailer";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envPath = path.join(rootDir, ".env");

if (existsSync(envPath) && typeof process.loadEnvFile === "function") {
  process.loadEnvFile(envPath);
}

const PORT = Number(process.env.API_PORT || 3001);
const MAX_BODY_BYTES = 64 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let bytes = 0;
    const chunks = [];

    req.on("data", (chunk) => {
      bytes += chunk.length;
      if (bytes > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("Request body too large."), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8").trim();
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(Object.assign(new Error("Invalid JSON payload."), { statusCode: 400 }));
      }
    });

    req.on("error", reject);
  });
}

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("Missing SMTP configuration in .env.");
  }

  const port = Number(SMTP_PORT || 587);
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

export async function sendContactEmail({ name, email, service, details }) {
  const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER;
  const fromAddress = process.env.EMAIL_FROM || process.env.SMTP_USER;

  if (!adminEmail || !fromAddress) {
    throw new Error("Missing ADMIN_EMAIL or EMAIL_FROM configuration.");
  }

  const transporter = createTransporter();
  const cleanService = service || "General enquiry";

  const text = [
    "New project enquiry — Cyrus Web Services (cyruswebservices.com)",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Service: ${cleanService}`,
    "",
    "Project details:",
    details,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; color: #07143b; line-height: 1.6; max-width: 600px;">
      <h2 style="margin: 0 0 16px; color: #0867f2;">New Project Enquiry — Cyrus Web Services</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
        <tr><td style="padding: 8px 0; font-weight: bold; width: 110px;">Name:</td><td style="padding: 8px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Service:</td><td style="padding: 8px 0;">${escapeHtml(cleanService)}</td></tr>
      </table>
      <div style="padding: 14px 16px; background: #f2f8ff; border: 1px solid #d9e8f8; border-radius: 10px;">
        <div style="font-size: 12px; font-weight: bold; text-transform: uppercase; color: #43516d; margin-bottom: 6px;">Project details</div>
        <div style="white-space: pre-wrap;">${escapeHtml(details)}</div>
      </div>
      <p style="margin: 16px 0 0; font-size: 12px; color: #66738b;">Submitted via cyruswebservices.com</p>
    </div>
  `;

  const info = await transporter.sendMail({
    from: fromAddress,
    to: adminEmail,
    replyTo: `${name.replace(/[\r\n"]/g, "")} <${email}>`,
    subject: `Cyrus Web Services Enquiry: ${cleanService} — ${name.replace(/[\r\n]/g, " ")}`,
    text,
    html,
  });

  console.log("[contact-api] mail accepted", {
    to: info.accepted,
    rejected: info.rejected,
    messageId: info.messageId,
    response: info.response,
  });

  return info;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/health") {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/contact") {
    try {
      const body = await readJsonBody(req);
      const name = String(body.name || "").trim();
      const email = String(body.email || "").trim();
      const service = String(body.service || "").trim();
      const details = String(body.details || "").trim();

      if (!name || !email || !details) {
        sendJson(res, 400, { ok: false, error: "Please fill in your name, email, and project details." });
        return;
      }

      if (!EMAIL_RE.test(email)) {
        sendJson(res, 400, { ok: false, error: "Please enter a valid email address." });
        return;
      }

      const info = await sendContactEmail({ name, email, service, details });
      sendJson(res, 200, {
        ok: true,
        message: "Project brief sent successfully.",
        messageId: info.messageId,
      });
    } catch (error) {
      const statusCode = error?.statusCode || 500;
      const message = statusCode < 500 ? error.message : "Could not send your message right now. Please try again.";
      console.error("[contact-api]", error?.message || error);
      sendJson(res, statusCode, { ok: false, error: message });
    }
    return;
  }

  sendJson(res, 404, { ok: false, error: "Not found." });
});

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  server.listen(PORT, "127.0.0.1", () => {
    console.log(`Contact API listening on http://127.0.0.1:${PORT}`);
  });
}

export { server };
