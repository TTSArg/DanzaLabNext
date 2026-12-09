import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const notificationAddress = "ttservicios.arg@gmail.com";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cleanText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text && text.length <= maxLength ? text : null;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) {
    return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  }

  try {
    if (new URL(origin).origin !== new URL(request.url).origin) {
      return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
    }
  } catch {
    return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  }

  try {
    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
    }

    let subject: string;
    let details: string;

    if (body.type === "space" && isRecord(body.space)) {
      const name = cleanText(body.space.name, 120);
      const email = cleanText(body.space.email, 254);
      const phone = cleanText(body.space.phone, 80);

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone) {
        return NextResponse.json({ error: "Datos de sala inválidos." }, { status: 400 });
      }

      const contact = cleanText(body.space.contact, 120);
      const neighborhood = cleanText(body.space.neighborhood, 120);
      const serviceType = cleanText(body.space.serviceType, 120);
      subject = `Danza Lab: sala pendiente de aprobación — ${name}`;
      details = `
        <p><strong>Espacio:</strong> ${escapeHtml(name)}</p>
        <p><strong>Contacto:</strong> ${escapeHtml(contact || "No indicado")}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>WhatsApp:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Barrio:</strong> ${escapeHtml(neighborhood || "No indicado")}</p>
        <p><strong>Tipo:</strong> ${escapeHtml(serviceType || "No indicado")}</p>
      `;
    } else if (body.type === "comment" && isRecord(body.comment)) {
      const name = cleanText(body.comment.name, 80);
      const slug = cleanText(body.comment.slug, 100);
      const text = cleanText(body.comment.body, 2000);

      if (!name || !slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !text) {
        return NextResponse.json({ error: "Datos de comentario inválidos." }, { status: 400 });
      }

      subject = `Danza Lab: comentario pendiente de aprobación — ${slug}`;
      details = `
        <p><strong>Entrada:</strong> ${escapeHtml(slug)}</p>
        <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
        <p><strong>Comentario:</strong></p>
        <p style="white-space: pre-wrap;">${escapeHtml(text)}</p>
      `;
    } else {
      return NextResponse.json({ error: "Tipo de aviso inválido." }, { status: 400 });
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT ?? 587);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const fromAddress = process.env.SMTP_FROM || "noreply@danzalab.com";

    if (!smtpHost || !smtpUser || !smtpPass) {
      return NextResponse.json(
        { error: "Faltan variables de entorno SMTP: SMTP_HOST, SMTP_USER, SMTP_PASS." },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });

    await transporter.sendMail({
      from: fromAddress,
      to: notificationAddress,
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2>Hay una nueva publicación pendiente de aprobación</h2>
          ${details}
          <p>Revisala desde el panel de administración de Danza Lab.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Pending review notification error:", error);
    return NextResponse.json({ error: "No se pudo enviar el aviso." }, { status: 500 });
  }
}
