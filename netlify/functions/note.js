// note.com/myroom_juku のRSSを読み、最新記事をJSONで返す（1時間キャッシュ）
const RSS = "https://note.com/myroom_juku/rss";
const pick = (xml, tag) => { const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`)); return m ? m[1].trim() : ""; };
const unc = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'");
const strip = s => unc(s).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

exports.handler = async () => {
  try {
    const res = await fetch(RSS, { headers: { "User-Agent": "myroom-site" } });
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 6).map(m => {
      const it = m[1];
      const thumbM = it.match(/<media:thumbnail[^>]*>([^<]+)<\/media:thumbnail>/) || it.match(/<media:thumbnail[^>]*url="([^"]+)"/);
      return {
        title: strip(pick(it, "title")),
        link: unc(pick(it, "link")),
        date: pick(it, "pubDate"),
        thumb: thumbM ? thumbM[1].trim() : "",
        desc: strip(pick(it, "description")).slice(0, 90)
      };
    });
    return { statusCode: 200, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=3600", "Access-Control-Allow-Origin": "*" }, body: JSON.stringify({ items }) };
  } catch (e) {
    return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: [], error: String(e) }) };
  }
};
