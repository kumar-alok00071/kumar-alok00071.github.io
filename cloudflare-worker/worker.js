/**
 * Cloudflare Worker — Portfolio Contact Email & WhatsApp API
 *
 * Endpoints:
 *   GET  /health          -> { ok: true }
 *   GET  /whatsapp?text=  -> 302 redirect to https://wa.me/{WHATSAPP_NUMBER}
 *   POST /api/enquiries   -> validates, sends email via Resend, returns { message, email_sent, whatsapp_url }
 *
 * Environment Variables / Secrets (set in Cloudflare Worker Settings -> Variables and Secrets):
 *   RESEND_API_KEY   (Secret)  — from https://resend.com/api-keys
 *   CONTACT_EMAIL    (Text)    — e.g. kumar.alok00071@gmail.com
 *   WHATSAPP_NUMBER  (Secret)  — digits only with country code, e.g. 919315444804
 *   FROM_EMAIL       (Text)    — optional, defaults to "Portfolio Contact <onboarding@resend.dev>"
 *   ALLOWED_ORIGIN   (Text)    — optional, defaults to "https://kumar-alok00071.github.io"
 */

function escapeHtml(value) {
    return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function normalizePhone(raw) {
    const digits = String(raw || '').replace(/\D+/g, '');
    return digits || null;
}

function buildWhatsAppUrl(number, message) {
    const digits = normalizePhone(number);
    if (!digits) {
        return null;
    }
    const text = (message && message.trim())
        ? message.trim()
        : 'Hi Alok, I saw your developer portfolio and would like to connect regarding an opportunity.';
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

function corsHeaders(request, env) {
    const allowed = (env.ALLOWED_ORIGIN || 'https://kumar-alok00071.github.io').trim();
    const origin = request.headers.get('Origin') || '';
    const allowOrigin = origin === allowed || allowed === '*' ? (origin || allowed) : allowed;
    return {
        'Access-Control-Allow-Origin': allowOrigin,
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Accept',
        'Access-Control-Max-Age': '86400',
        'Vary': 'Origin',
    };
}

function jsonResponse(body, status, request, env) {
    return new Response(JSON.stringify(body), {
        status,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            ...corsHeaders(request, env),
        },
    });
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);

        if (request.method === 'OPTIONS') {
            return new Response(null, { status: 204, headers: corsHeaders(request, env) });
        }

        if (request.method === 'GET' && url.pathname === '/health') {
            return jsonResponse({ ok: true, service: 'alok-portfolio-contact-api' }, 200, request, env);
        }

        if (request.method === 'GET' && url.pathname === '/whatsapp') {
            const waUrl = buildWhatsAppUrl(env.WHATSAPP_NUMBER, url.searchParams.get('text'));
            if (!waUrl) {
                return jsonResponse({ error: 'WHATSAPP_NUMBER is not configured.' }, 500, request, env);
            }
            return Response.redirect(waUrl, 302);
        }

        if (request.method === 'POST' && (url.pathname === '/api/enquiries' || url.pathname === '/')) {
            let body;
            try {
                body = await request.json();
            } catch {
                return jsonResponse({ message: 'Invalid JSON request body.' }, 400, request, env);
            }

            // Honeypot anti-spam check
            if (body.website || body._honey) {
                return jsonResponse({ message: 'Invalid submission.' }, 422, request, env);
            }

            const name = String(body.name || '').trim().slice(0, 120);
            const email = String(body.email || '').trim().slice(0, 255);
            const company = String(body.company || '').trim().slice(0, 160);
            const opportunity = String(body.opportunity || '').trim().slice(0, 160);
            const message = String(body.message || '').trim().slice(0, 5000);
            const consent = Boolean(body.consent);

            if (!name || !email || !message) {
                return jsonResponse({ message: 'Please fill in your name, work email, and message.' }, 422, request, env);
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                return jsonResponse({ message: 'Please enter a valid work email address.' }, 422, request, env);
            }
            if (!consent) {
                return jsonResponse({ message: 'Consent is required to process your enquiry.' }, 422, request, env);
            }

            const waLines = [
                'Hi Alok, new portfolio enquiry:',
                `Name: ${name}`,
                `Email: ${email}`,
            ];
            if (company) { waLines.push(`Company: ${company}`); }
            if (opportunity) { waLines.push(`Role: ${opportunity}`); }
            waLines.push('', 'Message:', message);
            const whatsappUrl = buildWhatsAppUrl(env.WHATSAPP_NUMBER, waLines.join('\n'));

            if (!env.RESEND_API_KEY || !env.CONTACT_EMAIL) {
                return jsonResponse({
                    message: 'Email API is missing RESEND_API_KEY or CONTACT_EMAIL configuration.',
                    email_sent: false,
                    whatsapp_url: whatsappUrl,
                }, 500, request, env);
            }

            const subject = `Portfolio Enquiry from ${name}${company ? ` (${company})` : ''}`;
            const fromEmail = env.FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';
            const html = `
                <div style="font-family:Inter,Arial,sans-serif;line-height:1.6;color:#18211f">
                    <h2 style="margin:0 0 12px">New Portfolio Enquiry</h2>
                    <table style="border-collapse:collapse;width:100%;max-width:600px">
                        <tr><td style="padding:6px 0;font-weight:bold;width:140px">Name</td><td>${escapeHtml(name)}</td></tr>
                        <tr><td style="padding:6px 0;font-weight:bold">Email</td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
                        <tr><td style="padding:6px 0;font-weight:bold">Company</td><td>${escapeHtml(company || 'Not specified')}</td></tr>
                        <tr><td style="padding:6px 0;font-weight:bold">Role / Opportunity</td><td>${escapeHtml(opportunity || 'Not specified')}</td></tr>
                    </table>
                    <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0">
                    <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
                </div>
            `;

            const resendRes = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${env.RESEND_API_KEY}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    from: fromEmail,
                    to: [env.CONTACT_EMAIL],
                    reply_to: email,
                    subject,
                    html,
                    text: waLines.join('\n'),
                }),
            });

            if (!resendRes.ok) {
                const errText = await resendRes.text();
                return jsonResponse({
                    message: 'Email provider rejected the request. You can still send via WhatsApp.',
                    email_sent: false,
                    whatsapp_url: whatsappUrl,
                    detail: errText.slice(0, 300),
                }, 502, request, env);
            }

            return jsonResponse({
                message: 'Thanks for reaching out! Your enquiry has been sent.',
                email_sent: true,
                whatsapp_url: whatsappUrl,
            }, 201, request, env);
        }

        return jsonResponse({ error: 'Not found' }, 404, request, env);
    },
};
