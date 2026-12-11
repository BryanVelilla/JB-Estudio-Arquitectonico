import { NextRequest, NextResponse } from "next/server";
import { getResendClient, RECIPIENT_EMAIL, FROM_EMAIL } from "@/lib/resend";
import { formatDate } from "@/lib/helpers";
import type { ContactFormData } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const body: ContactFormData = await req.json();
    const {
      name,
      email,
      phone,
      projectLocation,
      establishmentType,
      objectives,
      budget,
      message,
    } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Campos requeridos incompletos." },
        { status: 400 }
      );
    }

    const now = formatDate(new Date());

    const html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Georgia, serif; background: #F2E9DA; color: #1A1410; margin: 0; padding: 0; }
          .wrapper { max-width: 600px; margin: 40px auto; background: #FFF8EC; border: 1px solid rgba(26,20,16,0.12); }
          .header { background: #7B0205; padding: 40px; text-align: center; }
          .header h1 { font-size: 28px; font-weight: 300; letter-spacing: 0.3em; margin: 0; color: #F2E9DA; text-transform: uppercase; }
          .header p { color: rgba(242,233,218,0.72); margin: 8px 0 0; font-size: 12px; letter-spacing: 0.2em; }
          .body { padding: 40px; }
          .field { margin-bottom: 28px; border-bottom: 1px solid rgba(26,20,16,0.08); padding-bottom: 24px; }
          .field:last-child { border-bottom: none; }
          .label { font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase; color: #7B0205; margin-bottom: 8px; }
          .value { font-size: 16px; color: #1A1410; line-height: 1.6; }
          .footer { background: #E7D8C2; padding: 24px; text-align: center; font-size: 11px; color: #5E5348; letter-spacing: 0.15em; }
          .divider { height: 1px; background: rgba(123,2,5,0.3); margin: 0; }
        </style>
      </head>
      <body>
        <div class="wrapper">
          <div class="header">
            <h1>Estudio Vértice</h1>
            <p>Nueva Consulta de Proyecto — ${now}</p>
          </div>
          <div class="body">
            <div class="field">
              <div class="label">Cliente</div>
              <div class="value">${name}</div>
            </div>
            <div class="field">
              <div class="label">Correo Electrónico</div>
              <div class="value">${email}</div>
            </div>
            <div class="field">
              <div class="label">Teléfono</div>
              <div class="value">${phone || "—"}</div>
            </div>
            <div class="field">
              <div class="label">Ubicación del Proyecto</div>
              <div class="value">${projectLocation || "—"}</div>
            </div>
            <div class="field">
              <div class="label">Tipo de Establecimiento</div>
              <div class="value">${establishmentType || "—"}</div>
            </div>
            <div class="field">
              <div class="label">Objetivos del Proyecto</div>
              <div class="value">${objectives || "—"}</div>
            </div>
            <div class="field">
              <div class="label">Presupuesto Estimado</div>
              <div class="value">${budget || "—"}</div>
            </div>
            <div class="field">
              <div class="label">Mensaje</div>
              <div class="value">${message}</div>
            </div>
          </div>
          <div class="footer">
            ESTUDIO VÉRTICE · ARQUITECTURA DE ALTA GAMA · COLOMBIA
          </div>
        </div>
      </body>
      </html>
    `;

    const resend = getResendClient();
    if (!resend) {
      return NextResponse.json(
        { error: "El servicio de correo no está configurado." },
        { status: 503 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: RECIPIENT_EMAIL,
      reply_to: email,
      subject: `Nueva consulta de proyecto — ${name} | Estudio Vértice`,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Error al enviar el correo." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id }, { status: 200 });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json(
      { error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}
