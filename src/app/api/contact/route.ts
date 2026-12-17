import { NextRequest, NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import os from "os";
import nodemailer from "nodemailer";

interface EnquiryRecord {
  id: string;
  submittedAt: string;
  source: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function saveEnquiryToSecretFile(record: EnquiryRecord): Promise<string> {
  const localDir = path.join(process.cwd(), "private-data");
  const localFile = path.join(localDir, "enquiries.json");
  const tmpFile = path.join(os.tmpdir(), "mystudio52-enquiries.json");

  const appendToFile = async (filePath: string) => {
    await mkdir(path.dirname(filePath), { recursive: true });
    let list: EnquiryRecord[] = [];
    try {
      const existing = await readFile(filePath, "utf8");
      const parsed = JSON.parse(existing);
      if (Array.isArray(parsed)) list = parsed;
    } catch {
      // First write or missing file
    }
    list.push(record);
    await writeFile(filePath, JSON.stringify(list, null, 2), "utf8");
    return filePath;
  };

  try {
    return await appendToFile(localFile);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      return await appendToFile(tmpFile);
    }
    throw err;
  }
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = sanitizeText(body.name, 120);
  const email = sanitizeText(body.email, 160);
  const phone = sanitizeText(body.phone, 40);
  const message = sanitizeText(body.message, 4000);
  const source = sanitizeText(body.source, 60) || "Website Form";

  if (!name || !email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid name and email address." },
      { status: 400 }
    );
  }

  const record: EnquiryRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    submittedAt: new Date().toISOString(),
    source,
    name,
    email,
    phone,
    message,
  };

  try {
    await saveEnquiryToSecretFile(record);
  } catch (err) {
    console.error("Failed to save enquiry to secret file:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to record your enquiry right now." },
      { status: 500 }
    );
  }

  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL?.trim();
  const smtpUser = process.env.SMTP_USER?.trim() || receiverEmail;
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  if (!receiverEmail || !smtpUser || !smtpPass) {
    console.warn(
      "[contact] Enquiry saved locally to secret file, but email was not sent because SMTP_PASS (or CONTACT_RECEIVER_EMAIL) is not configured in .env."
    );
    return NextResponse.json({
      ok: true,
      savedToFile: true,
      emailSent: false,
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Mystudio52 Website" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: email,
      subject: `New Framing Enquiry (${source}) — ${name}`,
      text: [
        `New enquiry from Mystudio52 (${source})`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Submitted: ${record.submittedAt}`,
        ``,
        `Message:`,
        message || "(No message entered)",
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; color: #1b1b19; max-width: 600px;">
          <h2 style="margin: 0 0 12px; border-bottom: 1px solid #e8e4dc; padding-bottom: 8px;">
            New Enquiry — Mystudio52 (${escapeHtml(source)})
          </h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
          <p><strong>Submitted:</strong> ${escapeHtml(record.submittedAt)}</p>
          <div style="margin-top: 16px; padding: 14px; background: #f4f3f0; border: 1px solid #e8e4dc;">
            <strong>Message:</strong><br/>
            <p style="white-space: pre-wrap; margin: 8px 0 0;">${escapeHtml(message || "(No message entered)")}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({
      ok: true,
      savedToFile: true,
      emailSent: true,
    });
  } catch (err) {
    console.error("Failed to send enquiry email via SMTP:", err);
    return NextResponse.json(
      {
        ok: false,
        savedToFile: true,
        emailSent: false,
        error: "Your enquiry was saved, but email delivery failed. Please check SMTP credentials in .env.",
      },
      { status: 502 }
    );
  }
}
