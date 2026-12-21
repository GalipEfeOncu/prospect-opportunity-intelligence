import { createHmac } from "node:crypto";

export function localKey(role, secret, ttl) {
  const encode = (value) =>
    Buffer.from(JSON.stringify(value)).toString("base64url");
  const token = `${encode({ alg: "HS256", typ: "JWT" })}.${encode({ iss: "prospect-local-demo", role, exp: Math.floor(Date.now() / 1000) + ttl })}`;
  return `${token}.${createHmac("sha256", secret).update(token).digest("base64url")}`;
}
