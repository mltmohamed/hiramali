import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { createApp } from "../src/app.js";
import { buildMessage } from "../src/mailer.js";
import { createRateLimiter } from "../src/rateLimit.js";

const VALID = { name: "Awa Test", email: "awa@example.com", activity: "gold", subject: "Devis", message: "Bonjour" };

describe("API contact", () => {
  const sent = [];
  let fail = false;
  let url;
  const server = createApp({
    sendMail: async (values) => {
      if (fail) throw new Error("smtp down");
      sent.push(values);
    },
    isAllowed: () => true,
    logger: { error() {} },
  });

  before(async () => {
    await new Promise((resolve) => server.listen(0, resolve));
    url = `http://127.0.0.1:${server.address().port}/api/contact`;
  });
  after(() => server.close());

  const post = (body, type = "application/json") =>
    fetch(url, { method: "POST", headers: { "Content-Type": type }, body: typeof body === "string" ? body : JSON.stringify(body) });

  it("envoie une demande valide", async () => {
    const response = await post(VALID);
    assert.equal(response.status, 200);
    assert.equal(sent.at(-1).email, VALID.email);
  });
  it("transmet la langue du visiteur", async () => {
    await post({ ...VALID, locale: "en" });
    assert.equal(sent.at(-1).locale, "en");
    await post({ ...VALID, locale: "xx" });
    assert.equal(sent.at(-1).locale, "fr");
  });
  it("refuse les champs invalides sans envoyer", async () => {
    const count = sent.length;
    const response = await post({ ...VALID, email: "x", message: "" });
    assert.equal(response.status, 422);
    assert.deepEqual((await response.json()).errors, { email: "email", message: "required" });
    assert.equal(sent.length, count);
  });
  it("ignore les robots (champ piège)", async () => {
    const count = sent.length;
    assert.equal((await post({ ...VALID, website: "spam" })).status, 200);
    assert.equal(sent.length, count);
  });
  it("n'annonce jamais un succès si le SMTP échoue", async () => {
    fail = true;
    const response = await post(VALID);
    fail = false;
    assert.equal(response.status, 502);
    assert.equal((await response.json()).ok, false);
  });
  it("refuse un autre type de contenu, un JSON illisible, un corps trop gros", async () => {
    assert.equal((await post("a=1", "application/x-www-form-urlencoded")).status, 415);
    assert.equal((await post("{oops")).status, 400);
    assert.equal((await post({ ...VALID, message: "a".repeat(30_000) })).status, 413);
  });
});

describe("limite de débit", () => {
  it("bloque au-delà du maximum puis réautorise après la fenêtre", () => {
    let time = 0;
    const isAllowed = createRateLimiter({ max: 2, windowMs: 100, now: () => time });
    assert.deepEqual([isAllowed("a"), isAllowed("a"), isAllowed("a"), isAllowed("b")], [true, true, false, true]);
    time = 200;
    assert.equal(isAllowed("a"), true);
  });
});

describe("message envoyé", () => {
  it("neutralise les retours à la ligne dans les en-têtes", () => {
    const message = buildMessage({ ...VALID, subject: "a\r\nBcc: x@y.z" }, { from: "f@x.io", to: "t@x.io" });
    assert.ok(!/[\r\n]/.test(message.subject));
  });
});
