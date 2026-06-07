require("dotenv").config();

const path = require("path");
const express = require("express");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 3000;
const CONTACT_TO = process.env.CONTACT_TO || "info@exipeb.be";

const smtpConfigured = Boolean(
  process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
);

const transporter = smtpConfigured
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  : null;

if (!smtpConfigured) {
  console.warn(
    "[exipeb-site] Aucun identifiant SMTP configuré (.env manquant ou incomplet) : " +
      "les demandes de contact seront affichées dans cette console au lieu d'être envoyées par email."
  );
}

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/contact", async (req, res) => {
  const { name, email, phone, service, message } = req.body || {};

  if (!name || !email || !phone || !service) {
    return res.status(400).json({ ok: false, error: "Merci de compléter les champs obligatoires (nom, email, téléphone, service)." });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return res.status(400).json({ ok: false, error: "Merci de renseigner une adresse email valide." });
  }

  const subject = `Nouvelle demande de rendez-vous - ${service}`;
  const body = [
    `Nom : ${name}`,
    `Email : ${email}`,
    `Téléphone : ${phone}`,
    `Service souhaité : ${service}`,
    "",
    "Message :",
    message || "(aucun message)",
  ].join("\n");

  if (!transporter) {
    console.log("[exipeb-site] Nouvelle demande de contact (mode test, email non envoyé) :\n" + body);
    return res.json({ ok: true, dryRun: true });
  }

  try {
    await transporter.sendMail({
      from: `"Site EXIPEB" <${process.env.SMTP_USER}>`,
      to: CONTACT_TO,
      replyTo: email,
      subject,
      text: body,
    });

    return res.json({ ok: true });
  } catch (err) {
    console.error("[exipeb-site] Échec de l'envoi de l'email :", err.message);
    return res.status(502).json({ ok: false, error: "L'envoi de l'email a échoué. Merci de réessayer plus tard ou de nous appeler directement." });
  }
});

app.listen(PORT, () => {
  console.log(`[exipeb-site] Serveur démarré sur http://localhost:${PORT}`);
});
