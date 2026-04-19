import { Resend } from 'resend';
import { RESEND_API_KEY, EMAIL_FROM, EMAIL_FROM_NAME } from '$env/static/private';

export const resend = new Resend(RESEND_API_KEY);

export async function sendOrderConfirmation(params: {
	to: string;
	orderNumber: string;
	customerName: string;
	items: Array<{ name: string; quantity: number; sizeMm: number; color: string; lineTotal: string }>;
	subtotal: string;
	shipping: string;
	total: string;
	accessToken: string;
	orderId: string;
	baseUrl: string;
}) {
	const orderUrl = `${params.baseUrl}/orders/${params.orderId}?token=${params.accessToken}`;
	const itemRows = params.items
		.map(
			(i) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a4a">${i.name}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a4a;text-align:center">${i.quantity} Stk.</td>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a4a;text-align:center">${i.sizeMm}mm</td>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a4a;text-align:center">${i.color}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a4a;text-align:right">${i.lineTotal}</td>
      </tr>`
		)
		.join('');

	await resend.emails.send({
		from: `${EMAIL_FROM_NAME} <${EMAIL_FROM}>`,
		to: params.to,
		subject: `Bestellung bestätigt – ${params.orderNumber}`,
		html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Bestellbestätigung</title></head>
<body style="margin:0;padding:0;background:#0f0f1a;font-family:Inter,system-ui,sans-serif;color:#e2e8f0">
  <div style="max-width:600px;margin:40px auto;background:#1a1a2e;border-radius:12px;overflow:hidden">
    <div style="background:linear-gradient(135deg,#6366f1,#8b5cf6);padding:40px;text-align:center">
      <h1 style="margin:0;color:#fff;font-size:28px;font-weight:700">PrintForge</h1>
      <p style="margin:8px 0 0;color:#c7d2fe;font-size:14px">Ihre Bestellung wurde bestätigt</p>
    </div>
    <div style="padding:32px">
      <p style="font-size:18px;font-weight:600;margin:0 0 8px">Hallo ${params.customerName},</p>
      <p style="color:#94a3b8;margin:0 0 24px">vielen Dank für Ihre Bestellung! Wir bearbeiten sie so schnell wie möglich.</p>

      <div style="background:#252540;border-radius:8px;padding:16px;margin-bottom:24px">
        <p style="margin:0;color:#94a3b8;font-size:12px;text-transform:uppercase;letter-spacing:1px">Bestellnummer</p>
        <p style="margin:4px 0 0;font-size:20px;font-weight:700;color:#6366f1">${params.orderNumber}</p>
      </div>

      <table style="width:100%;border-collapse:collapse;margin-bottom:24px">
        <thead>
          <tr style="background:#252540">
            <th style="padding:10px 12px;text-align:left;font-size:12px;color:#94a3b8;font-weight:600;text-transform:uppercase">Modell</th>
            <th style="padding:10px 12px;text-align:center;font-size:12px;color:#94a3b8;font-weight:600;text-transform:uppercase">Menge</th>
            <th style="padding:10px 12px;text-align:center;font-size:12px;color:#94a3b8;font-weight:600;text-transform:uppercase">Größe</th>
            <th style="padding:10px 12px;text-align:center;font-size:12px;color:#94a3b8;font-weight:600;text-transform:uppercase">Farbe</th>
            <th style="padding:10px 12px;text-align:right;font-size:12px;color:#94a3b8;font-weight:600;text-transform:uppercase">Preis</th>
          </tr>
        </thead>
        <tbody>${itemRows}</tbody>
      </table>

      <div style="text-align:right;margin-bottom:24px">
        <p style="margin:4px 0;color:#94a3b8">Zwischensumme: <span style="color:#e2e8f0">${params.subtotal}</span></p>
        <p style="margin:4px 0;color:#94a3b8">Versand: <span style="color:#e2e8f0">${params.shipping}</span></p>
        <p style="margin:8px 0 0;font-size:18px;font-weight:700">Gesamt: <span style="color:#6366f1">${params.total}</span></p>
      </div>

      <a href="${orderUrl}" style="display:block;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;text-align:center;padding:14px;border-radius:8px;text-decoration:none;font-weight:600;font-size:16px">Bestellung verfolgen</a>

      <p style="text-align:center;color:#4a4a6a;font-size:12px;margin-top:32px">
        PrintForge · Fragen? <a href="mailto:${EMAIL_FROM}" style="color:#6366f1">${EMAIL_FROM}</a>
      </p>
    </div>
  </div>
</body>
</html>`
	});
}

export async function sendShippingNotification(params: {
	to: string;
	orderNumber: string;
	customerName: string;
	trackingNumber: string;
	trackingUrl: string;
}) {
	await resend.emails.send({
		from: `${EMAIL_FROM_NAME} <${EMAIL_FROM}>`,
		to: params.to,
		subject: `Ihre Bestellung ${params.orderNumber} wurde versendet!`,
		html: `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#0f0f1a;font-family:Inter,system-ui,sans-serif;color:#e2e8f0">
  <div style="max-width:600px;margin:40px auto;background:#1a1a2e;border-radius:12px;overflow:hidden">
    <div style="background:linear-gradient(135deg,#10b981,#059669);padding:40px;text-align:center">
      <div style="font-size:48px;margin-bottom:16px">🚀</div>
      <h1 style="margin:0;color:#fff;font-size:24px">Ihre Bestellung ist unterwegs!</h1>
    </div>
    <div style="padding:32px">
      <p>Hallo ${params.customerName},</p>
      <p>Ihre Bestellung <strong>${params.orderNumber}</strong> wurde versendet.</p>
      <div style="background:#252540;border-radius:8px;padding:16px;margin:24px 0">
        <p style="margin:0 0 4px;color:#94a3b8;font-size:12px">Tracking-Nummer</p>
        <p style="margin:0;font-weight:700;font-size:18px">${params.trackingNumber}</p>
      </div>
      <a href="${params.trackingUrl}" style="display:block;background:linear-gradient(135deg,#10b981,#059669);color:#fff;text-align:center;padding:14px;border-radius:8px;text-decoration:none;font-weight:600">Sendung verfolgen</a>
    </div>
  </div>
</body>
</html>`
	});
}
