// Webhook Stripe — inima automatizării, zero intervenție umană:
// · plată audit → deblochează raportul, emite factura AUTOMAT (StartCo, dacă e configurat),
//   email client cu linkul, email proprietar cu datele de facturare + reminder articol local
// · abonament monitorizare → activează abonatul automat + factură + notificări
// · anulare abonament → dezactivare automată

import { NextResponse } from "next/server";
import { verifyStripeSignature } from "@/lib/stripe";
import { markServiceReportPaid, getServiceReport } from "@/lib/service-reports";
import { upsertSubscriber, deactivateBySubscriptionId } from "@/lib/subscribers";
import { issueInvoice, invoicingEnabled } from "@/lib/invoicing";
import { sendSimpleEmail, ownerEmail } from "@/lib/email";
import { insertBrief } from "@/lib/briefs";
import { hasDb } from "@/lib/db";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Datele de facturare culese de Stripe Checkout (custom_fields + adresă)
function extractBilling(session: any) {
  const fields: any[] = session.custom_fields ?? [];
  const get = (key: string) =>
    String(fields.find((f) => f?.key === key)?.text?.value ?? "").trim();
  const addr = session.customer_details?.address ?? {};
  return {
    firmName: get("firma") || String(session.customer_details?.name ?? ""),
    cui: get("cui"),
    address: [addr.line1, addr.line2].filter(Boolean).join(", "),
    city: String(addr.city ?? ""),
    email: String(session.customer_details?.email ?? "").trim() || undefined,
  };
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!verifyStripeSignature(rawBody, sig)) {
    return NextResponse.json({ error: "invalid signature" }, { status: 400 });
  }

  let event: any;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "invalid payload" }, { status: 400 });
  }

  // ─── Anulare abonament → dezactivare automată ───
  if (event?.type === "customer.subscription.deleted") {
    const subId = String(event.data?.object?.id ?? "");
    if (subId) {
      try {
        await deactivateBySubscriptionId(subId);
      } catch (e) {
        console.error("[stripe-webhook] deactivate failed:", e);
        return NextResponse.json({ error: "db error" }, { status: 500 });
      }
    }
    return NextResponse.json({ received: true });
  }

  if (event?.type !== "checkout.session.completed") {
    return NextResponse.json({ received: true });
  }

  const session = event.data?.object ?? {};
  const billing = extractBilling(session);
  const amountRon = session.amount_total ? session.amount_total / 100 : 0;
  const amount = amountRon ? `${amountRon.toFixed(0)} ${String(session.currency ?? "ron").toUpperCase()}` : "—";

  const billingBlock = `<p style="background:#eef4ff;border:1px solid #bcd0f7;border-radius:8px;padding:12px;">
    🧾 <b>Date facturare:</b> ${billing.firmName || "—"} · CUI: ${billing.cui || "— (persoană fizică)"}<br/>
    ${billing.address || ""} ${billing.city || ""} · ${billing.email ?? "—"}</p>`;

  // ═══ ABONAMENT monitorizare ═══
  if (session.mode === "subscription") {
    // 06.11.2026: contul Stripe e comun cu MediaExpres (abonamentul promo de 400 lei/lună
    // ajungea aici și era luat drept monitorizare Imperial). Doar abonamentele pornite de
    // pe Imperial au metadata.plan; restul nu sunt ale noastre.
    if (!["lunar", "anual", "premium", "premium-anual"].includes(String(session.metadata?.plan ?? ""))) {
      return NextResponse.json({ received: true, ignored: "not-imperial" });
    }
    const email = billing.email ?? String(session.client_reference_id ?? "");
    const plan = String(session.metadata?.plan ?? "lunar");
    // Idempotență vs UPGRADE: relivrarea aceluiași eveniment are ACELAȘI subscription id
    // → duplicat, ieșim. Un id NOU la un abonat deja activ înseamnă upgrade/schimbare de plan
    // → anulăm vechiul abonament Stripe (să nu plătească două în paralel) și continuăm normal.
    let upgradeNote = "";
    if (email && session.subscription) {
      const { getSubscription } = await import("@/lib/subscribers");
      const cur = await getSubscription(email).catch(() => null);
      if (cur?.active) {
        if (cur.stripe_subscription_id === String(session.subscription)) {
          return NextResponse.json({ received: true, duplicate: true });
        }
        if (cur.stripe_subscription_id) {
          const { cancelStripeSubscription } = await import("@/lib/stripe");
          const cancelled = await cancelStripeSubscription(cur.stripe_subscription_id);
          upgradeNote = cancelled
            ? `<p>🔁 UPGRADE de la planul „${cur.plan ?? "?"}" — vechiul abonament Stripe a fost ANULAT automat.</p>`
            : `<p>⚠️ UPGRADE de la planul „${cur.plan ?? "?"}" — anularea vechiului abonament Stripe A EȘUAT: anulează-l MANUAL din Stripe (${cur.stripe_subscription_id}), altfel clientul plătește dublu!</p>`;
        }
      }
    }
    if (email) {
      try {
        await upsertSubscriber({
          email,
          plan,
          stripeSubscriptionId: String(session.subscription ?? "") || undefined,
        });
      } catch (e) {
        console.error("[stripe-webhook] subscriber upsert failed:", e);
        return NextResponse.json({ error: "db error" }, { status: 500 });
      }
    }

    let invoiceNote = "";
    if (invoicingEnabled()) {
      const inv = await issueInvoice({
        client: { name: billing.firmName, cif: billing.cui, address: billing.address, city: billing.city, email },
        productName: plan.startsWith("premium")
          ? `Abonament premium monitorizare & social media Imperial Media (${plan})`
          : `Abonament monitorizare afacere Imperial Media (${plan})`,
        priceRon: amountRon,
      });
      invoiceNote = inv.issued
        ? `<p>✅ Factura a fost emisă și trimisă AUTOMAT prin StartCo.</p>`
        : `<p style="background:#ffe9e9;border:1px solid #f5a8a8;border-radius:8px;padding:12px;">⚠️ <b>Factura automată A EȘUAT — emite MANUAL (2 minute):</b><br/>
1. cloud.startco.ro → Facturi → <b>Adaugă factură</b><br/>
2. Client: datele din caseta albastră de mai sus (firma, CUI, adresa)<br/>
3. Produs + suma: exact ce scrie în subiectul acestui email<br/>
4. <b>Emite</b> → apoi butonul <b>„Trimite pe email"</b> către clientul de mai sus.<br/>
Clientul așteaptă factura pe email — trimite-o AZI.</p>`;
    } else {
      invoiceNote = `<p style="background:#fff3e6;border:1px solid #ffc999;border-radius:8px;padding:12px;">🧾 <b>StartCo NEconfigurat</b> — emite factura manual din cloud.startco.ro (datele clientului în caseta albastră) și trimite-i-o pe email. Ca să devină automat: Railway → STARTCO_TOKEN + STARTCO_SERIES.</p>`;
    }

    try {
      await sendSimpleEmail({
        to: ownerEmail(),
        subject: `🔄 ABONAMENT NOU (${amount}/${plan}) — ${billing.firmName || email}`,
        html: `<div style="font-family:Inter,Arial,sans-serif;font-size:14px;color:#111;">
          <h2>✅ Abonament activat automat</h2>
          <p><b>Email:</b> ${email} · <b>Plan:</b> ${plan} · <b>Suma:</b> ${amount}</p>
          ${upgradeNote}${billingBlock}${invoiceNote}
          <p>Monitorizarea lunară îl include automat de la următoarea scanare. Nimic de făcut.</p>
        </div>`,
      });
    } catch (e) {
      console.error("[stripe-webhook] owner email failed:", e);
    }
    return NextResponse.json({ received: true });
  }

  // ═══ SITE START (1.500 lei — site de prezentare 4 pagini) ═══
  if (session.metadata?.purpose === "site-start") {
    const ssEmail = billing.email ?? "";
    if (hasDb()) {
      try {
        const { getPool } = await import("@/lib/db");
        const dup = await getPool()!.query(`SELECT 1 FROM briefs WHERE message LIKE $1 LIMIT 1`, [
          `%${session.id}%`,
        ]);
        if (dup.rows[0]) return NextResponse.json({ received: true, duplicate: true });
        await insertBrief({
          name: billing.firmName || ssEmail || "necunoscut",
          email: ssEmail || "necunoscut@plata-stripe.ro",
          selected_package: "Site Start — PLĂTIT",
          industry: "",
          message: `✅ A PLĂTIT Site Start (${amount}). Facturare: ${billing.firmName || "—"} / CUI ${billing.cui || "—"}. DE FĂCUT: site de prezentare 4 pagini (Acasă/Despre/Servicii/Contact) — datele și pozele vin de la client pe email/în cont; construiește, preview, 1 rundă revizii, domeniu, live. [stripe:${session.id}]`,
          source: "site-start-paid",
        });
      } catch (e) {
        console.error("[stripe-webhook] site-start idempotency/lead failed:", e);
        return NextResponse.json({ error: "db error" }, { status: 500 });
      }
    }

    let ssInvoiceNote = "";
    if (invoicingEnabled()) {
      const inv = await issueInvoice({
        client: { name: billing.firmName, cif: billing.cui, address: billing.address, city: billing.city, email: ssEmail },
        productName: "Servicii creare site web de prezentare (Site Start)",
        priceRon: amountRon,
      });
      ssInvoiceNote = inv.issued
        ? `<p>✅ Factura a fost emisă și trimisă AUTOMAT prin StartCo.</p>`
        : `<p style="background:#ffe9e9;border:1px solid #f5a8a8;border-radius:8px;padding:12px;">⚠️ <b>Factura automată A EȘUAT — emite MANUAL (2 minute):</b><br/>
1. cloud.startco.ro → Facturi → <b>Adaugă factură</b><br/>
2. Client: datele din caseta albastră de mai sus (firma, CUI, adresa)<br/>
3. Produs + suma: exact ce scrie în subiectul acestui email<br/>
4. <b>Emite</b> → apoi butonul <b>„Trimite pe email"</b> către clientul de mai sus.<br/>
Clientul așteaptă factura pe email — trimite-o AZI.</p>`;
    } else {
      ssInvoiceNote = `<p style="background:#fff3e6;border:1px solid #ffc999;border-radius:8px;padding:12px;">🧾 <b>StartCo NEconfigurat</b> — emite factura manual din cloud.startco.ro (datele clientului în caseta albastră) și trimite-i-o pe email. Ca să devină automat: Railway → STARTCO_TOKEN + STARTCO_SERIES.</p>`;
    }

    try {
      await sendSimpleEmail({
        to: ownerEmail(),
        subject: `💰 SITE START PLĂTIT (${amount}) — ${billing.firmName || ssEmail}`,
        html: `<div style="font-family:Inter,Arial,sans-serif;font-size:14px;color:#111;">
          <h2>✅ Site Start plătit — ${amount}</h2>
          <p><b>Client:</b> ${ssEmail || "necunoscut"}</p>
          ${billingBlock}${ssInvoiceNote}
          <p style="background:#fff3e6;border:1px solid #ffc999;border-radius:8px;padding:12px;">
            🏗️ <b>DE FĂCUT:</b> site de prezentare 4 pagini. Clientul primește acum emailul care îi cere
            conținutul (texte + poze în cont). Când le trimite: construiește → preview → 1 rundă revizii → domeniu → live.
          </p>
        </div>`,
        replyTo: ssEmail || undefined,
      });
    } catch (e) {
      console.error("[stripe-webhook] site-start owner email failed:", e);
    }

    if (ssEmail) {
      try {
        await sendSimpleEmail({
          to: ssEmail,
          subject: "Comanda ta Site Start e confirmată — pasul următor 🏗️",
          html: `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#111;line-height:1.6;">
            <h2 style="margin:0 0 12px;">Mulțumim! Începem site-ul tău 🎉</h2>
            <p>Ca să-l livrăm în câteva zile, mai avem nevoie de TREI lucruri de la tine (10 minute cu totul):</p>
            <p><a href="${siteConfig.url}/contract" style="display:inline-block;background:#111;color:white;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;">📜 Semnează contractul (2 min)</a></p>
            <p style="font-size:13px;color:#555;">Pui CUI-ul, datele firmei se completează singure de la ANAF, accepți — copia vine pe email la amândoi.</p>
            <p><a href="${siteConfig.url}/site-start/date" style="display:inline-block;background:#FF6B1A;color:white;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;">1️⃣ Completează datele site-ului (5 min)</a></p>
            <p style="font-size:13px;color:#555;">Ce face firma, serviciile, program, contact, domeniul dorit, culorile — totul într-un singur formular. Nu trebuie texte perfecte, le șlefuim noi.</p>
            <p><a href="${siteConfig.url}/cont" style="display:inline-block;background:#7C3AED;color:white;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;">2️⃣ Urcă pozele în contul tău</a></p>
            <p style="font-size:13px;color:#555;">Logo (dacă ai), poze cu firma/lucrările — cardul „📸 Trimite-ne poze". Direct de pe telefon.</p>
            <p>Apoi: îți trimitem linkul de previzualizare → o rundă de modificări → site-ul e LIVE. Totul online, fără telefoane.</p>
            <p style="color:#666;font-size:13px;">Imperial Media · ${siteConfig.email} · imperial-media.ro</p>
          </div>`,
        });
      } catch (e) {
        console.error("[stripe-webhook] site-start client email failed:", e);
      }
      const { insertNotification } = await import("@/lib/monitoring");
      insertNotification(
        ssEmail,
        "order",
        "🏗️ Comanda ta Site Start e confirmată",
        "Trimite-ne textele pe email și urcă pozele din cardul de poze — apoi primești linkul de previzualizare."
      ).catch(() => {});
    }
    return NextResponse.json({ received: true });
  }

  // ═══ PACHET START ONLINE (comandat prin consultant) ═══
  if (session.metadata?.purpose === "start-online") {
    const startEmail = billing.email ?? "";
    // Idempotență: lead-ul plății conține id-ul sesiunii Stripe. Îl scriem ÎNAINTE de
    // factură/emailuri — dacă marcajul nu poate fi scris, dăm 500 și Stripe reîncearcă,
    // ca să nu riscăm două facturi fiscale la o relivrare de webhook.
    if (hasDb()) {
      try {
        const { getPool } = await import("@/lib/db");
        const dup = await getPool()!.query(`SELECT 1 FROM briefs WHERE message LIKE $1 LIMIT 1`, [
          `%${session.id}%`,
        ]);
        if (dup.rows[0]) return NextResponse.json({ received: true, duplicate: true });
        await insertBrief({
          name: billing.firmName || startEmail || "necunoscut",
          email: startEmail || "necunoscut@plata-stripe.ro",
          selected_package: "Pachet Start Online — PLĂTIT",
          industry: "",
          message: `✅ A PLĂTIT Pachetul Start Online (${amount}). Facturare: ${billing.firmName || "—"} / CUI ${billing.cui || "—"}. DE FĂCUT: creează paginile (datele în lead-ul consultantului, pozele în Cloudinary), apoi livrează din /admin/rapoarte. [stripe:${session.id}]`,
          source: "start-online-paid",
        });
      } catch (e) {
        console.error("[stripe-webhook] start idempotency/lead failed:", e);
        return NextResponse.json({ error: "db error" }, { status: 500 });
      }
    }

    let invoiceNote = "";
    if (invoicingEnabled()) {
      const inv = await issueInvoice({
        client: { name: billing.firmName, cif: billing.cui, address: billing.address, city: billing.city, email: startEmail },
        productName: "Servicii creare și optimizare prezență online (profil Google Business + pagină Facebook)",
        priceRon: amountRon,
      });
      invoiceNote = inv.issued
        ? `<p>✅ Factura a fost emisă și trimisă AUTOMAT prin StartCo.</p>`
        : `<p style="background:#ffe9e9;border:1px solid #f5a8a8;border-radius:8px;padding:12px;">⚠️ <b>Factura automată A EȘUAT — emite MANUAL (2 minute):</b><br/>
1. cloud.startco.ro → Facturi → <b>Adaugă factură</b><br/>
2. Client: datele din caseta albastră de mai sus (firma, CUI, adresa)<br/>
3. Produs + suma: exact ce scrie în subiectul acestui email<br/>
4. <b>Emite</b> → apoi butonul <b>„Trimite pe email"</b> către clientul de mai sus.<br/>
Clientul așteaptă factura pe email — trimite-o AZI.</p>`;
    } else {
      invoiceNote = `<p style="background:#fff3e6;border:1px solid #ffc999;border-radius:8px;padding:12px;">🧾 <b>StartCo NEconfigurat</b> — emite factura manual din cloud.startco.ro (datele clientului în caseta albastră) și trimite-i-o pe email. Ca să devină automat: Railway → STARTCO_TOKEN + STARTCO_SERIES.</p>`;
    }

    try {
      await sendSimpleEmail({
        to: ownerEmail(),
        subject: `💰 START ONLINE PLĂTIT (${amount}) — ${billing.firmName || startEmail}`,
        html: `<div style="font-family:Inter,Arial,sans-serif;font-size:14px;color:#111;">
          <h2>✅ Pachet Start Online plătit — ${amount}</h2>
          <p><b>Client:</b> ${startEmail || "necunoscut"}</p>
          ${billingBlock}${invoiceNote}
          <p style="background:#fff3e6;border:1px solid #ffc999;border-radius:8px;padding:12px;">
            🛠️ <b>DE FĂCUT:</b> creează profilul Google Business + pagina de Facebook.
            Datele comenzii (denumire, program, Gmail, profil FB, logo) sunt în lead-ul trimis de consultant,
            pozele în Cloudinary. La final: /admin/rapoarte → „Livrează pagini create".
          </p>
        </div>`,
        replyTo: startEmail || undefined,
      });
    } catch (e) {
      console.error("[stripe-webhook] start owner email failed:", e);
    }

    if (startEmail) {
      try {
        await sendSimpleEmail({
          to: startEmail,
          subject: "🚀 Comanda ta e confirmată — Pachet Start Online",
          html: `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#111;line-height:1.6;">
            <h2 style="margin:0 0 12px;">Plata a reușit — ne apucăm de treabă! 🚀</h2>
            <p>Îți creăm profilul Google Business + pagina de Facebook, cu design și optimizare completă.</p>
            <p><b>Ce ne ajută să mergem repede:</b> dacă nu ai apucat, urcă pozele firmei (local, produse, echipă)
            din contul tău — cardul „📸 Trimite-ne poze": <a href="${siteConfig.url}/cont">${siteConfig.url}/cont</a></p>
            <p>Livrarea durează de regulă câteva zile — primești totul pe email + în cont, cu linkurile și accesul TĂU de proprietar. Fără telefoane.</p>
            <p style="color:#666;font-size:13px;">Factura fiscală sosește separat pe email.<br/>Imperial Media · ${siteConfig.email} · imperial-media.ro</p>
          </div>`,
        });
      } catch (e) {
        console.error("[stripe-webhook] start client email failed:", e);
      }
    }

    // Comanda apare și în contul clientului — statusul „în lucru"
    if (startEmail) {
      const { insertNotification } = await import("@/lib/monitoring");
      insertNotification(
        startEmail,
        "order",
        "🚀 Comanda ta Start Online e confirmată — în lucru",
        `Plata (${amount}) a intrat, factura sosește pe email. Creăm profilul Google Business + pagina de Facebook. Dacă nu ai apucat, urcă pozele firmei din cardul „📸 Trimite-ne poze”.`
      ).catch(() => {});
    }

    return NextResponse.json({ received: true });
  }

  // ═══ PLATĂ AUDIT ═══
  const token = String(session.client_reference_id ?? "").trim();
  const email = billing.email;

  if (!/^[0-9a-f-]{36}$/i.test(token)) {
    console.error("[stripe-webhook] missing/invalid client_reference_id");
    return NextResponse.json({ received: true });
  }

  // IDEMPOTENȚĂ: Stripe livrează „at-least-once" — la retry/duplicat, raportul e deja
  // plătit și NU mai emitem încă o factură / încă un rând de emailuri.
  const existing = await getServiceReport(token).catch(() => null);
  if (existing?.paid) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  try {
    await markServiceReportPaid(token, email);
  } catch (e) {
    // 500 → Stripe reîncearcă livrarea webhook-ului
    console.error("[stripe-webhook] markPaid failed:", e);
    return NextResponse.json({ error: "db error" }, { status: 500 });
  }

  const row = await getServiceReport(token).catch(() => null);
  const companyName = row?.form_data?.companyName ?? billing.firmName ?? "necunoscut";
  const city = row?.form_data?.city ?? billing.city ?? "";
  const reportUrl = `${siteConfig.url}/service/raport/${token}`;

  // Factura — automată dacă StartCo e configurat
  let invoiceNote = "";
  if (invoicingEnabled()) {
    const inv = await issueInvoice({
      client: { name: billing.firmName || companyName, cif: billing.cui, address: billing.address, city: billing.city, email },
      productName: "Radiografia afacerii + promovare în 50 de ziare online (rețeaua Media Expres)",
      priceRon: amountRon,
    });
    invoiceNote = inv.issued
      ? `<p>✅ Factura a fost emisă și trimisă AUTOMAT prin StartCo.</p>`
      : `<p>⚠️ Emiterea automată a facturii a eșuat — emite manual.</p>`;
  } else {
    invoiceNote = `<p style="background:#fff3e6;border:1px solid #ffc999;border-radius:8px;padding:12px;">🧾 <b>StartCo NEconfigurat</b> — emite factura manual din cloud.startco.ro (datele clientului în caseta albastră) și trimite-i-o pe email. Ca să devină automat: Railway → STARTCO_TOKEN + STARTCO_SERIES.</p>`;
  }

  try {
    await sendSimpleEmail({
      to: ownerEmail(),
      subject: `💰 AUDIT PLĂTIT (${amount}) — ${companyName}`,
      html: `<div style="font-family:Inter,Arial,sans-serif;font-size:14px;color:#111;">
        <h2 style="margin:0 0 12px;">✅ Audit plătit — ${amount}</h2>
        <p><b>Firma:</b> ${companyName}${city ? ` (${city})` : ""}<br/>
        <b>Email client:</b> ${email ?? "necunoscut"}<br/>
        <b>Raport:</b> <a href="${reportUrl}">${reportUrl}</a></p>
        ${billingBlock}${invoiceNote}
        <p style="background:#fff3e6;border:1px solid #ffc999;border-radius:8px;padding:12px;">
          🗞️ <b>DE FĂCUT:</b> publică articolul de promovare în TOATE cele 50 de ziare din rețeaua Media Expres (campania completă, 1.500 lei) — e inclusă în ce a plătit.
        </p>
      </div>`,
      replyTo: email,
    });
  } catch (e) {
    console.error("[stripe-webhook] owner email failed:", e);
  }

  if (email) {
    try {
      await sendSimpleEmail({
        to: email,
        subject: "Raportul tău complet e gata — Imperial Media",
        html: `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#111;line-height:1.6;">
          <h2 style="margin:0 0 12px;">Mulțumim! Raportul tău e deblocat 🎉</h2>
          <p>Îl găsești oricând aici:</p>
          <p><a href="${reportUrl}" style="display:inline-block;background:#FF6B1A;color:white;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;">Vezi raportul complet</a></p>
          <p>În următoarele zile publicăm și <b>articolul de promovare despre afacerea ta în cele 50 de ziare online din rețeaua Media Expres</b> (pachetul de publicare de 1.500 lei — inclus). Primești linkurile pe acest email.</p>
          <p>📸 <b>Ca articolul să arate excelent:</b> urcă 1-3 poze cu afacerea ta (fațada, produsele, echipa) în contul tău, la secțiunea de poze — le folosim în articol. 2 minute, direct de pe telefon.</p>
          <p>Ai și un <b>cont</b> cu toate rapoartele și notificările tale de monitorizare: <a href="${siteConfig.url}/cont">${siteConfig.url}/cont</a> — intri cu emailul ăsta, fără parolă.</p>
          <p style="color:#666;font-size:13px;">Imperial Media · ${siteConfig.email} · imperial-media.ro</p>
        </div>`,
      });
    } catch (e) {
      console.error("[stripe-webhook] client email failed:", e);
    }
  }

  if (hasDb()) {
    try {
      await insertBrief({
        name: companyName,
        email: email ?? "necunoscut@plata-stripe.ro",
        selected_package: "AUDIT PLĂTIT",
        industry: row?.form_data?.industry ?? "",
        message: `✅ A PLĂTIT auditul (${amount}). Facturare: ${billing.firmName || "—"} / CUI ${billing.cui || "—"}. DE FĂCUT: campania de promovare în cele 50 de ziare (Media Expres).\nRaport: ${reportUrl}`,
        source: "service-report-paid",
      });
    } catch (e) {
      console.error("[stripe-webhook] lead insert failed:", e);
    }
  }

  // ─── CIORNA ARTICOLULUI DE PROMOVARE — se scrie SINGURĂ din raport, pe fundal ───
  // Livrarea celor 50 de ziare devine: deschizi emailul → iei pozele → publish.
  // Fire-and-forget: webhook-ul răspunde imediat, Stripe nu așteaptă după AI.
  (async () => {
    try {
      const report: any = row?.report;
      if (!report?.companyName || !process.env.ANTHROPIC_API_KEY) return;
      const { getAnthropic, REPORT_MODEL, CLAUDE_MODEL } = await import("@/lib/ai");
      const ai = getAnthropic();
      const bune = (report.diagnostics ?? [])
        .filter((d: any) => d.status === "good")
        .map((d: any) => `${d.area}: ${d.finding}`)
        .slice(0, 4);
      const f = row?.form_data ?? {};
      const artPrompt = `Ești jurnalist economic român. Scrie ARTICOLUL DE PROMOVARE (350-450 de cuvinte) pentru firma "${report.companyName}" din ${report.city ?? city}, domeniul "${f.industry ?? ""}", care va fi publicat în 50 de ziare online românești (rețeaua Media Expres).

DATE REALE (folosește DOAR ce e aici — nimic inventat, FĂRĂ citate atribuite cuiva):
- Rezumatul analizei firmei: ${report.summary ?? "—"}
- Puncte forte găsite la scanare: ${bune.join(" | ") || "—"}
- Afacerea, descrisă de patron: ${f.businessDesc || f.mainProblem || "—"}
${f.website ? `- Site: ${f.website}` : ""}${f.zone ? `\n- Zona punctului de lucru: ${f.zone}` : ""}

Reguli: ton pozitiv de prezentare (e articol de promovare, nu analiză critică) — ce face firma, pentru cine, ce o diferențiază; localizat în oraș; numele firmei + orașul apar natural de 2-3 ori (SEO); fără superlative goale („cel mai bun") — concret și credibil; ultima frază: cum o găsesc clienții (site/oraș). Răspunde DOAR cu articolul: prima linie = titlul, apoi corpul.`;
      const resp = await ai.messages
        .create({ model: REPORT_MODEL, max_tokens: 1500, messages: [{ role: "user", content: artPrompt }] })
        .catch(() => ai.messages.create({ model: CLAUDE_MODEL, max_tokens: 1500, messages: [{ role: "user", content: artPrompt }] }));
      const tb = resp.content.find((b) => b.type === "text");
      const art = tb && tb.type === "text" ? tb.text.trim() : "";
      if (!art) return;

      // Ciorna intră AUTOMAT în coada de presă (status draft) — tu doar aprobi
      // dintr-un click, iar rețeaua o publică singură prin /api/presa-feed.
      const lines = art.split("\n").map((l) => l.trim());
      const artTitle = (lines[0] ?? report.companyName).replace(/^\**|\**$/g, "").slice(0, 200);
      const artBody = lines.slice(1).join("\n").trim();
      const artHtml = artBody
        .split(/\n{2,}/)
        .map((p) => `<p>${p.replace(/</g, "&lt;").replace(/\n/g, "<br/>")}</p>`)
        .join("\n") +
        `\n<p>Un exemplu de analiză completă: <a href="${siteConfig.url}/service/exemplu">imperial-media.ro/service/exemplu</a> · Testul pentru orice firmă: <a href="${siteConfig.url}/service">imperial-media.ro/service</a></p>`;
      let aprobaLink = "";
      try {
        const { LOCATIONS } = await import("@/lib/locations");
        const locMatch = LOCATIONS.find((l) => l.name.toLowerCase() === String(report.city ?? city ?? "").toLowerCase());
        const artToken = `art_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
        const { getPool, ensureSchema } = await import("@/lib/db");
        await ensureSchema();
        await getPool()!.query(
          `INSERT INTO press_articles (token, title, content_html, judet, distributie, client_email, status)
           VALUES ($1, $2, $3, $4, 'toata-reteaua', $5, 'draft')`,
          [artToken, artTitle, artHtml, locMatch?.county ?? String(report.city ?? city ?? ""), email ?? null]
        );
        aprobaLink = `${siteConfig.url}/api/admin/presa-coada?aproba=${artToken}`;
      } catch (e) {
        console.error("[stripe-webhook] press queue insert failed:", e);
      }

      await sendSimpleEmail({
        to: ownerEmail(),
        subject: `🗞️ Ciorna articolului de promovare — ${report.companyName} (aprobi cu un click)`,
        html: `<div style="font-family:Inter,Arial,sans-serif;font-size:14px;color:#111;line-height:1.6;">
          <p><b>Scrisă automat din raportul plătit</b> și pusă în coada de presă.</p>
          ${aprobaLink
            ? `<p style="background:#e8f7ee;border:1px solid #9ad9b3;border-radius:8px;padding:12px;">
                ✅ <b>Dacă e ok, un singur click:</b> <a href="${aprobaLink}">APROBĂ PUBLICAREA în toate cele 50 de ziare</a><br/>
                <span style="font-size:12px;color:#555;">Rețeaua o preia automat din feed (max 24h), iar clientul primește linkurile pe email singur. Vezi toată coada: ${siteConfig.url}/api/admin/presa-coada</span>
              </p>`
            : `<p>⚠️ Coada de presă a dat eroare — publică manual în rețea.</p>`}
          <hr/>
          <pre style="white-space:pre-wrap;font-family:Georgia,serif;font-size:15px;">${art.replace(/</g, "&lt;")}</pre>
        </div>`,
        replyTo: email ?? undefined,
      });
    } catch (e) {
      console.error("[stripe-webhook] article draft failed:", e);
    }
  })();

  return NextResponse.json({ received: true });
}
