export const config = { runtime: "edge", regions: ["sfo1"] };
export default async function handler(req) {
  const url = new URL(req.url);
  url.hostname = "generativelanguage" + ".googleapis.com";
  url.protocol = "https:";
  url.port = "";
  const headers = new Headers();
  if (req.headers.get("content-type")) headers.set("content-type", req.headers.get("content-type"));
  if (req.headers.get("x-goog-api-key")) headers.set("x-goog-api-key", req.headers.get("x-goog-api-key"));
  if (req.headers.get("authorization")) headers.set("authorization", req.headers.get("authorization"));
  return fetch(url.toString(), { method: req.method, headers, body: req.body });
}
