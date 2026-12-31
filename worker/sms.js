// Cloudflare Worker: receives the booking form and texts it to the shop through Textbelt.
// Setup steps are in README.md. It only ever texts SHOP_PHONE and stores nothing.
const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);
const pick = (v, allowed) => (Array.isArray(v) ? allowed.filter((x) => v.includes(x)) : []);

const CJK = /^[\u3400-\u9fff·]+$/;

// The shop reads these in Simplified Chinese. Name and note stay as the customer typed them.
function compose(d) {
  const name = CJK.test(d.first) && CJK.test(d.last) ? d.last + d.first : `${d.first} ${d.last}`;
  return ["网站新预约", `姓名：${name}`, `电话：${d.phone}`, `项目：${d.treatment}`,
    `日期：${d.days.join("、")}`, `时段：${d.times.join("、")}`, d.message && `留言：${d.message}`]
    .filter(Boolean).join("\n");
}

// Textbelt answers 200 with success: false when it refuses (out of quota, blocked content…)
async function send(env, message) {
  const res = await fetch("https://textbelt.com/text", {
    method: "POST",
    body: new URLSearchParams({ phone: env.SHOP_PHONE, message, key: env.TEXTBELT_KEY, sender: "Amy's Beauty Spa" }),
  });
  return res.json();
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGINS.split(",").includes(origin);
    const headers = { Vary: "Origin", ...(allowed && { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type" }) };
    const reply = (status, ok = false) => Response.json({ ok }, { status, headers });

    if (!allowed) return reply(403);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (req.method !== "POST") return reply(405);
    if (env.LIMITER && !(await env.LIMITER.limit({ key: req.headers.get("CF-Connecting-IP") || "unknown" })).success) return reply(429);

    let raw;
    try { raw = await req.json(); } catch { return reply(400); }
    if (!raw || typeof raw !== "object") return reply(400);
    if (raw.website) return reply(200, true); // hidden field: only bots fill it in

    const d = {
      first: clean(raw.first, 50), last: clean(raw.last, 50), phone: clean(raw.phone, 30),
      treatment: clean(raw.treatment, 100), message: clean(raw.message, 500),
      days: pick(raw.days, ["周一", "周二", "周三", "周四", "周五", "周六", "周日"]),
      times: pick(raw.times, ["上午", "下午", "晚上"]),
    };
    if (!d.first || !d.last || !d.phone || !d.treatment || !d.days.length || !d.times.length) return reply(400);

    try {
      let out = await send(env, compose(d));
      // Unverified Textbelt keys may not send URLs, and an email address counts as one.
      // Send the booking without the note rather than lose it.
      if (!out.success && d.message && /URL/.test(out.error)) {
        out = await send(env, compose({ ...d, message: "（含网址或邮箱，短信无法显示，请联系顾客询问）" }));
      }
      if (!out.success) { console.error("Textbelt error:", String(out.error).split("http")[0]); return reply(502); }
      console.log("Sent, texts left:", out.quotaRemaining);
    } catch { return reply(502); }
    return reply(200, true);
  },
};
