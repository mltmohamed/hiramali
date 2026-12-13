import nodemailer from "nodemailer";

const ACTIVITY_LABELS = {
  gold: "Achat et vente d'or",
  chemicals: "Produits chimiques",
  ppe: "Équipements de protection individuelle",
  other: "Autre demande",
};

/** Supprime les retours à la ligne des valeurs placées dans les en-têtes. */
const singleLine = (value) => value.replace(/[\r\n]+/g, " ");

export function buildMessage(values, { from, to }) {
  const lines = [
    `Nom : ${values.name}`,
    `Entreprise : ${values.company || "—"}`,
    `Email : ${values.email}`,
    `Téléphone : ${values.phone || "—"}`,
    `Activité : ${ACTIVITY_LABELS[values.activity]}`,
    `Objet : ${values.subject}`,
    `Langue du visiteur : ${values.locale === "en" ? "anglais" : "français"}`,
    "",
    values.message,
  ];
  return {
    from,
    to,
    replyTo: { name: singleLine(values.name), address: values.email },
    subject: singleLine(`[Site HIRA] ${values.subject}`),
    text: lines.join("\n"),
  };
}

export function createMailer(mail) {
  const transport = nodemailer.createTransport({ ...mail.transport, connectionTimeout: 10_000, socketTimeout: 15_000 });
  return (values) => transport.sendMail(buildMessage(values, mail));
}
