import { Resend } from 'resend';
import { env } from '../env';

function getResendClient(): Resend | null {
  if (!env.RESEND_API_KEY) return null;
  return new Resend(env.RESEND_API_KEY);
}

type SendEmailOptions = {
  to: string | string[];
  subject: string;
  html: string;
};

export async function sendEmail(opts: SendEmailOptions): Promise<void> {
  const client = getResendClient();
  if (!client || !env.RESEND_FROM_EMAIL) return;

  await client.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to: opts.to,
    subject: opts.subject,
    html: opts.html,
  });
}

export function formatCents(cents: number): string {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(cents / 100);
}

// ─── Shared template shell ────────────────────────────────────────────────────

function emailShell(content: string): string {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background:#f0ebe4;font-family:Georgia,'Times New Roman',serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0ebe4;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">

          <!-- Header -->
          <tr>
            <td style="background:#5a0f0f;padding:32px 40px;text-align:center;">
              <p style="margin:0;font-size:11px;letter-spacing:4px;color:#c8952a;text-transform:uppercase;">Soy</p>
              <h1 style="margin:4px 0 0;font-size:38px;font-weight:normal;color:#f8f4ee;letter-spacing:2px;font-style:italic;">Mestiza</h1>
              <p style="margin:8px 0 0;font-size:10px;letter-spacing:3px;color:#c8952a;text-transform:uppercase;">Vinos de altura del corazón de Cuyo</p>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="background:#ffffff;padding:40px;">
              ${content}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#1a1010;padding:24px 40px;text-align:center;">
              <p style="margin:0 0 8px;font-size:11px;letter-spacing:3px;color:#c8952a;text-transform:uppercase;">Soy Mestiza — Como el vino</p>
              <p style="margin:0;font-size:11px;color:#888;line-height:1.6;">
                Valle de Calingasta, San Juan, Argentina<br />
                <a href="mailto:hola@soymestiza.com.ar" style="color:#c8952a;text-decoration:none;">hola@soymestiza.com.ar</a>
                &nbsp;·&nbsp;
                <a href="https://www.soymestiza.com.ar" style="color:#c8952a;text-decoration:none;">soymestiza.com.ar</a>
              </p>
              <p style="margin:12px 0 0;font-size:10px;color:#555;">Beber con moderación. Prohibida su venta a menores de 18 años.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function divider(): string {
  return `<tr><td style="padding:0;"><hr style="border:none;border-top:1px solid #e8e0d0;margin:24px 0;" /></td></tr>`;
}

// ─── Order item table ─────────────────────────────────────────────────────────

type OrderItem = {
  productName: string;
  variantName: string;
  quantity: number;
  unitPriceCents: number;
};

function orderItemsTable(items: OrderItem[]): string {
  const rows = items
    .map(
      (i) => `<tr>
        <td style="padding:10px 0;border-bottom:1px solid #f0ebe4;font-size:14px;color:#1a1010;line-height:1.4;">
          ${i.productName}<br/>
          <span style="font-size:12px;color:#888;">${i.variantName}</span>
        </td>
        <td style="padding:10px 0;border-bottom:1px solid #f0ebe4;font-size:14px;color:#1a1010;text-align:center;">×${i.quantity}</td>
        <td style="padding:10px 0;border-bottom:1px solid #f0ebe4;font-size:14px;color:#1a1010;text-align:right;">${formatCents(i.unitPriceCents * i.quantity)}</td>
      </tr>`,
    )
    .join('');

  return `<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:16px 0;">
    <thead>
      <tr style="border-bottom:2px solid #5a0f0f;">
        <th style="padding:8px 0;font-size:11px;letter-spacing:2px;color:#5a0f0f;text-transform:uppercase;text-align:left;font-weight:normal;">Producto</th>
        <th style="padding:8px 0;font-size:11px;letter-spacing:2px;color:#5a0f0f;text-transform:uppercase;text-align:center;font-weight:normal;">Cant.</th>
        <th style="padding:8px 0;font-size:11px;letter-spacing:2px;color:#5a0f0f;text-transform:uppercase;text-align:right;font-weight:normal;">Subtotal</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>`;
}

function totalBlock(
  subtotalCents: number,
  shippingCents: number,
  totalCents: number,
  shippingMethod: string,
): string {
  return `<table width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;">
    <tr>
      <td style="font-size:13px;color:#888;padding:4px 0;">Subtotal</td>
      <td style="font-size:13px;color:#1a1010;text-align:right;padding:4px 0;">${formatCents(subtotalCents)}</td>
    </tr>
    <tr>
      <td style="font-size:13px;color:#888;padding:4px 0;">${shippingMethod}</td>
      <td style="font-size:13px;color:#1a1010;text-align:right;padding:4px 0;">${shippingCents === 0 ? 'Gratis' : formatCents(shippingCents)}</td>
    </tr>
    <tr style="border-top:2px solid #5a0f0f;">
      <td style="font-size:16px;font-weight:bold;color:#5a0f0f;padding:12px 0 4px;">Total</td>
      <td style="font-size:16px;font-weight:bold;color:#5a0f0f;text-align:right;padding:12px 0 4px;">${formatCents(totalCents)}</td>
    </tr>
  </table>`;
}

// ─── Email: pedido recibido (cliente) ─────────────────────────────────────────

type OrderEmailData = {
  orderNumber: string;
  firstName: string;
  email: string;
  items: OrderItem[];
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  shippingMethod: string;
};

export async function sendOrderReceivedEmail(data: OrderEmailData): Promise<void> {
  const content = `
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td style="padding-bottom:24px;">
          <p style="margin:0 0 8px;font-size:13px;letter-spacing:2px;color:#c8952a;text-transform:uppercase;">Pedido #${data.orderNumber}</p>
          <h2 style="margin:0;font-size:26px;font-weight:normal;color:#1a1010;">Gracias, ${data.firstName}.</h2>
          <p style="margin:12px 0 0;font-size:14px;color:#555;line-height:1.6;">
            Recibimos tu pedido y está siendo procesado.<br/>
            Te avisaremos cuando el pago sea acreditado.
          </p>
        </td>
      </tr>
      ${divider()}
      <tr><td>${orderItemsTable(data.items)}</td></tr>
      <tr><td>${totalBlock(data.subtotalCents, data.shippingCents, data.totalCents, data.shippingMethod)}</td></tr>
      ${divider()}
      <tr>
        <td style="padding-top:8px;">
          <p style="margin:0;font-size:13px;color:#555;line-height:1.6;">
            ¿Tenés alguna consulta? Escribinos a
            <a href="mailto:hola@soymestiza.com.ar" style="color:#5a0f0f;">hola@soymestiza.com.ar</a>
            con el número de pedido.
          </p>
        </td>
      </tr>
    </table>`;

  await sendEmail({
    to: data.email,
    subject: `Pedido #${data.orderNumber} recibido — Soy Mestiza`,
    html: emailShell(content),
  });
}

// ─── Email: nuevo pedido (admin) ──────────────────────────────────────────────

export async function sendNewOrderAdminEmail(
  data: OrderEmailData & { adminEmail: string | string[] },
): Promise<void> {
  const content = `
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td style="padding-bottom:24px;">
          <p style="margin:0 0 8px;font-size:13px;letter-spacing:2px;color:#c8952a;text-transform:uppercase;">Nuevo pedido</p>
          <h2 style="margin:0;font-size:26px;font-weight:normal;color:#1a1010;">#${data.orderNumber}</h2>
          <p style="margin:12px 0 0;font-size:14px;color:#555;">
            <strong>${data.firstName}</strong> — ${data.email}<br/>
            Envío: ${data.shippingMethod}
          </p>
        </td>
      </tr>
      ${divider()}
      <tr><td>${orderItemsTable(data.items)}</td></tr>
      <tr><td>${totalBlock(data.subtotalCents, data.shippingCents, data.totalCents, data.shippingMethod)}</td></tr>
    </table>`;

  await sendEmail({
    to: data.adminEmail,
    subject: `🛍 Nuevo pedido #${data.orderNumber} — Soy Mestiza`,
    html: emailShell(content),
  });
}

// ─── Email: pago aprobado (cliente) ──────────────────────────────────────────

export async function sendPaymentApprovedEmail(data: {
  orderNumber: string;
  firstName: string;
  email: string;
  totalCents: number;
}): Promise<void> {
  const content = `
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td style="padding-bottom:24px;text-align:center;">
          <div style="font-size:48px;margin-bottom:16px;">🍷</div>
          <p style="margin:0 0 8px;font-size:13px;letter-spacing:2px;color:#c8952a;text-transform:uppercase;">Pedido #${data.orderNumber}</p>
          <h2 style="margin:0;font-size:26px;font-weight:normal;color:#1a1010;">¡Tu pago fue acreditado!</h2>
          <p style="margin:16px 0 0;font-size:14px;color:#555;line-height:1.6;">
            Confirmamos el pago de <strong>${formatCents(data.totalCents)}</strong>.<br/>
            Estamos preparando tu pedido con cuidado.
          </p>
        </td>
      </tr>
      ${divider()}
      <tr>
        <td style="padding-top:8px;">
          <p style="margin:0;font-size:13px;color:#555;line-height:1.6;">
            Te avisaremos cuando tu pedido sea despachado. Cualquier consulta escribinos a
            <a href="mailto:hola@soymestiza.com.ar" style="color:#5a0f0f;">hola@soymestiza.com.ar</a>.
          </p>
        </td>
      </tr>
    </table>`;

  await sendEmail({
    to: data.email,
    subject: `Pago confirmado — Pedido #${data.orderNumber} · Soy Mestiza`,
    html: emailShell(content),
  });
}

// ─── Email: cambios de estado (cliente) ──────────────────────────────────────

type StatusConfig = {
  icon: string;
  headline: string;
  body: string;
};

const STATUS_CONFIGS: Record<string, StatusConfig> = {
  confirmed: {
    icon: '✓',
    headline: 'Tu pedido fue confirmado',
    body: 'Tu pedido está confirmado y lo estamos preparando con cuidado.',
  },
  preparing: {
    icon: '📦',
    headline: 'Estamos preparando tu pedido',
    body: 'Tu pedido está en preparación. Pronto te avisamos cuando esté listo para despachar.',
  },
  shipped: {
    icon: '🚚',
    headline: 'Tu pedido fue enviado',
    body: 'Tu pedido está en camino. El transporte se pondrá en contacto contigo para coordinar la entrega.',
  },
  ready_for_pickup: {
    icon: '📍',
    headline: 'Tu pedido está listo para retirar',
    body: 'Tu pedido está listo. Coordinaremos el punto de encuentro por WhatsApp.',
  },
  delivered: {
    icon: '🍷',
    headline: '¡Tu pedido llegó!',
    body: 'Esperamos que disfrutes los vinos. Salud y gracias por elegirnos.',
  },
  cancelled: {
    icon: '✕',
    headline: 'Tu pedido fue cancelado',
    body: 'Lamentamos informarte que tu pedido fue cancelado. Si tenés dudas, escribinos a hola@soymestiza.com.ar.',
  },
};

export async function sendOrderStatusEmail(data: {
  status: string;
  orderNumber: string;
  firstName: string;
  email: string;
}): Promise<void> {
  const cfg = STATUS_CONFIGS[data.status];
  if (!cfg) return;

  const content = `
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td style="padding-bottom:24px;text-align:center;">
          <div style="font-size:48px;margin-bottom:16px;">${cfg.icon}</div>
          <p style="margin:0 0 8px;font-size:13px;letter-spacing:2px;color:#c8952a;text-transform:uppercase;">Pedido #${data.orderNumber}</p>
          <h2 style="margin:0;font-size:26px;font-weight:normal;color:#1a1010;">${cfg.headline}</h2>
          <p style="margin:16px 0 0;font-size:14px;color:#555;line-height:1.6;">${cfg.body}</p>
        </td>
      </tr>
      ${divider()}
      <tr>
        <td style="padding-top:8px;text-align:center;">
          <p style="margin:0;font-size:13px;color:#555;">
            Hola <strong>${data.firstName}</strong>, cualquier consulta escribinos a
            <a href="mailto:hola@soymestiza.com.ar" style="color:#5a0f0f;">hola@soymestiza.com.ar</a>.
          </p>
        </td>
      </tr>
    </table>`;

  await sendEmail({
    to: data.email,
    subject: `${cfg.headline} — Pedido #${data.orderNumber} · Soy Mestiza`,
    html: emailShell(content),
  });
}
