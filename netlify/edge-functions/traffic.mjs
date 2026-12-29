import { getStore } from 'npm:@netlify/blobs@11.1.15';

const reportPath = '/.well-known/portfolio-traffic';
const pages = new Set(['/', '/informatique', '/bois-de-chauffage', '/espaces-verts', '/construction', '/qui-suis-je']);
const dayMs = 86400000;
const day = time => new Date(time).toISOString().slice(0, 10);

async function record(store, page, date) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const current = await store.getWithMetadata(date, { type: 'json' });
    const data = current?.data ?? {};
    data[page] = (data[page] ?? 0) + 1;
    const result = await store.setJSON(date, data, current ? { onlyIfMatch: current.etag } : { onlyIfNew: true });
    if (result.modified) return;
  }
  throw new Error('Écriture concurrente du compteur');
}

async function report(store, days) {
  const now = Date.now();
  const dates = Array.from({ length: days }, (_, index) => day(now - (days - index - 1) * dayMs));
  const daily = [], counts = new Map();
  for (let offset = 0; offset < dates.length; offset += 10) {
    const batch = dates.slice(offset, offset + 10);
    const entries = await Promise.all(batch.map(date => store.get(date, { type: 'json' })));
    for (const [index, entry] of entries.entries()) {
      if (!entry) continue;
      let total = 0;
      for (const [page, count] of Object.entries(entry)) {
        counts.set(page, (counts.get(page) ?? 0) + count);
        total += count;
      }
      daily.push([batch[index], total]);
    }
  }
  return { daily, pages: [...counts].sort((a, b) => b[1] - a[1]), views: daily.reduce((sum, [, count]) => sum + count, 0) };
}

export default async function traffic(request, context) {
  const url = new URL(request.url);
  const secret = Netlify.env.get('EXELIUM_TRAFFIC_READER');
  if (url.pathname === reportPath) {
    const headers = { 'Cache-Control': 'no-store' };
    if (!secret || request.headers.get('Authorization') !== `Bearer ${secret}`) return new Response(null, { status: 404, headers });
    if (request.method !== 'GET') return new Response(null, { status: 405, headers: { ...headers, Allow: 'GET' } });
    const days = Number(url.searchParams.get('days'));
    if (![7, 30, 90].includes(days)) return new Response(null, { status: 400, headers });
    return Response.json(await report(getStore('portfolio-traffic'), days), { headers });
  }

  const page = url.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  const userAgent = request.headers.get('user-agent') ?? '';
  if (!secret || !pages.has(page) || request.method !== 'GET' ||
      request.headers.get('sec-fetch-mode') !== 'navigate' || /bot|crawler|spider|preview|headless/i.test(userAgent) ||
      /prefetch|prerender/i.test(request.headers.get('sec-purpose') ?? '')) return;
  const response = await context.next();
  if (response.ok && response.headers.get('content-type')?.includes('text/html')) {
    context.waitUntil(record(getStore({ name: 'portfolio-traffic', consistency: 'strong' }), page, day(Date.now()))
      .catch(() => console.warn('Compteur du portfolio indisponible')));
  }
  return response;
}
