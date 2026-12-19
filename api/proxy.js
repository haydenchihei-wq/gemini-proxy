export const config = {
  runtime: 'edge',
  regions: ['sfo1']
};

export default async function handler(req) {
  const url = new URL(req.url);
  url.hostname = 'https://googleapis.com';
  url.protocol = 'https:';
  url.port = '';

  const headers = new Headers(req.headers);
  headers.delete('host');

  return fetch(url.toString(), {
    method: req.method,
    headers: headers,
    body: req.body
  });
}
