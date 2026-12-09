// Classement en ligne + défi du jour.
// Fonctionne même si @netlify/blobs n'est pas installé (stockage en mémoire de secours).
const J = { "content-type": "application/json", "cache-control": "no-store" };
const mem = {};
const last = new Map();
let storePromise;

function getStore() {
  if (!storePromise) {
    storePromise = import("@netlify/blobs")
      .then((m) => m.getStore("scores"))
      .catch(() => null);
  }
  return storePromise;
}

async function readKey(key) {
  const store = await getStore();
  if (store) {
    try {
      const v = await store.get(key, { type: "json" });
      if (Array.isArray(v)) return v;
    } catch {}
  }
  return mem[key] || [];
}

async function writeKey(key, val) {
  mem[key] = val;
  const store = await getStore();
  if (store) {
    try { await store.setJSON(key, val); } catch {}
  }
}

const out = (body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), { status, headers: { ...J, ...extra } });

export default async (req) => {
  try {
    const url = new URL(req.url);
    const today = new Date().toISOString().slice(0, 10);
    const dayRe = /^\d{4}-\d{2}-\d{2}$/;

    if (req.method === "POST") {
      const ip = req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for") || "?";
      const now = Date.now();
      if (now - (last.get(ip) || 0) < 8000) return out({ error: "too fast" }, 429);
      last.set(ip, now);
      if (last.size > 500) last.clear();
      let b;
      try { b = await req.json(); } catch { return out({ error: "bad request" }, 400); }
      const name = String(b.name || "").replace(/[^\p{L}\p{N} _-]/gu, "").trim().slice(0, 12) || "Anonyme";
      const g = Math.floor(Number(b.g));
      const w = Math.floor(Number(b.w));
      // Limites de vraisemblance (anti-triche basique)
      if (!(g > 0 && g <= 250000) || !(w >= 1 && w <= 500)) return out({ error: "invalid score" }, 400);

      const entry = {
        n: name, g, w,
        c: String(b.c || "").slice(0, 12),
        l: String(b.l || "").slice(0, 10),
        d: Math.floor(Date.now() / 1000),
      };

      // Défi du jour : un seul meilleur score par pseudo et par jour
      if (typeof b.day === "string" && dayRe.test(b.day)) {
        const gap = Math.abs(Date.parse(b.day + "T00:00:00Z") - Date.parse(today + "T00:00:00Z"));
        if (!(gap <= 864e5)) return out({ error: "invalid day" }, 400);
        const key = "day-" + b.day;
        let list = await readKey(key);
        const i = list.findIndex((e) => e.n === name);
        if (i >= 0) { if (g > list[i].g) list[i] = entry; } else list.push(entry);
        list.sort((a, c) => c.g - a.g);
        list = list.slice(0, 30);
        await writeKey(key, list);
        return out(list);
      }

      let list = await readKey("top");
      list.push(entry);
      list.sort((a, c) => c.g - a.g);
      list = list.slice(0, 50);
      await writeKey("top", list);
      return out(list);
    }

    if (url.searchParams.has("ping")) {
      const store = await getStore();
      return out({ ok: true, storage: store ? "blobs" : "memoire" });
    }
    const day = url.searchParams.get("day");
    if (day && dayRe.test(day)) return out(await readKey("day-" + day));
    return out(await readKey("top"));
  } catch (e) {
    return out([], 200, { "x-error": "scores-fallback" });
  }
};

export const config = { path: "/api/scores" };
