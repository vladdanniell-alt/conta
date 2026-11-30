// Cursul BNR pentru EUR, USD și GBP (lei pentru o unitate).
// GET /api/curs              -> ultimul curs publicat
// GET /api/curs?luna=2026-10 -> ultimul curs publicat în luna respectivă
// Rulează pe Vercel; browserul nu poate citi direct fișierele BNR.

function parse(xml) {
  const out = [];
  const cubeRe = /<Cube date="(\d{4}-\d{2}-\d{2})">([\s\S]*?)<\/Cube>/g;
  let m;
  while ((m = cubeRe.exec(xml))) {
    const day = { date: m[1] };
    const rateRe = /<Rate currency="([A-Z]{3})"(?:\s+multiplier="(\d+)")?>([\d.]+)<\/Rate>/g;
    let r;
    while ((r = rateRe.exec(m[2]))) {
      const mult = r[2] ? +r[2] : 1;
      day[r[1]] = +r[3] / mult;
    }
    if (day.EUR && day.USD && day.GBP) out.push(day);
  }
  return out.sort((a, b) => (a.date < b.date ? -1 : 1));
}

async function get(url) {
  const r = await fetch(url, { headers: { 'User-Agent': 'contor-finante' } });
  if (!r.ok) throw new Error('BNR ' + r.status);
  return r.text();
}

module.exports = async (req, res) => {
  try {
    const q = new URL(req.url, 'http://x').searchParams.get('luna') || '';
    const now = new Date();
    const curKey = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
    const key = /^\d{4}-\d{2}$/.test(q) && q < curKey ? q : '';
    let days;
    if (!key) {
      days = parse(await get('https://www.bnr.ro/nbrfxrates.xml'));
    } else {
      days = parse(await get('https://www.bnr.ro/files/xml/years/nbrfxrates' + key.slice(0, 4) + '.xml'))
        .filter((d) => d.date.slice(0, 7) <= key);
      if (!days.length) {
        // prima zi lucrătoare a anului: ia ultimul curs din anul anterior
        const py = String(+key.slice(0, 4) - 1);
        days = parse(await get('https://www.bnr.ro/files/xml/years/nbrfxrates' + py + '.xml'));
      }
    }
    const d = days[days.length - 1];
    if (!d) throw new Error('fără curs');
    res.setHeader('Cache-Control', key ? 's-maxage=86400, stale-while-revalidate=604800' : 's-maxage=3600, stale-while-revalidate=86400');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.statusCode = 200;
    res.end(JSON.stringify({ date: d.date, EUR: d.EUR, USD: d.USD, GBP: d.GBP, src: 'BNR' }));
  } catch (e) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Nu am putut citi cursul BNR' }));
  }
};
