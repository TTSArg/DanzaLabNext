import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const to = String(body.to ?? "").trim();
    const spaceName = String(body.spaceName ?? "").replace(/[\r\n]+/g, " ").trim();
    const contactName = String(body.contactName ?? "").replace(/[\r\n]+/g, " ").trim();
    const spaceId =
      typeof body.spaceId === "string" || typeof body.spaceId === "number"
        ? String(body.spaceId).trim()
        : "";

    if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
      return NextResponse.json({ error: "Email inválido." }, { status: 400 });
    }
    if (!spaceName || spaceName.length > 120) {
      return NextResponse.json({ error: "Nombre de sala inválido." }, { status: 400 });
    }
    if (!/^[a-zA-Z0-9_-]{1,128}$/.test(spaceId)) {
      return NextResponse.json({ error: "Identificador de sala inválido." }, { status: 400 });
    }

    const spaceUrl = new URL(`/ensaya/salas/${encodeURIComponent(spaceId)}`, request.url).toString();
    const safeSpaceName = escapeHtml(spaceName);
    const safeContactName = escapeHtml(contactName);

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT ?? 587);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const fromAddress = process.env.SMTP_FROM || "noreply@danzalab.com";

    if (!smtpHost || !smtpUser || !smtpPass) {
      return NextResponse.json(
        { error: "Faltan variables de entorno SMTP: SMTP_HOST, SMTP_USER, SMTP_PASS." },
        { status: 500 }
      );
    }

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
      from: fromAddress,
      to,
      subject: `¡${spaceName} ya está publicada en AppEnsaya!`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2 style="margin-bottom: 12px;">¡Bienvenido${contactName ? `, ${safeContactName}` : ""}!</h2>
          <p>Tu sala <strong>${safeSpaceName}</strong> fue aprobada y ya está publicada en AppEnsaya.</p>
          <p><a href="${escapeHtml(spaceUrl)}">Ver mi sala publicada</a></p>
          <p>Gracias por sumar tu espacio a Danza Lab.</p>
          <p>Saludos,<br />Danza Lab</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Approval notification error:", error);
    return NextResponse.json({ error: "No se pudo enviar la notificación." }, { status: 500 });
  }
}
