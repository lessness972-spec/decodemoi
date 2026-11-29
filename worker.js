function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}

const ROOM_RE = /^[A-Z0-9]{4,10}$/;
const LEVEL_COUNT = 12;
// Code développeur : secret Cloudflare (npx wrangler secret put DEV_CODE),
// jamais écrit dans le code. Sans secret, les fonctions développeur sont fermées.
const REPORTS_KEY = "reports";
const CONFIG_KEY = "config";
const MAX_REPORTS = 200;

function isDevRequest(request, env) {
  return Boolean(env.DEV_CODE) && request.headers.get("x-dev-code") === env.DEV_CODE;
}

function mergeBoolArray(a, b) {
  const out = new Array(LEVEL_COUNT).fill(false);
  for (let i = 0; i < LEVEL_COUNT; i++) out[i] = Boolean((a && a[i]) || (b && b[i]));
  return out;
}
function mergeBoolMap(a, b) {
  const out = { ...(a || {}) };
  Object.keys(b || {}).forEach((k) => { if (b[k]) out[k] = true; });
  return out;
}
function mergeTimerStarts(a, b) {
  const out = { ...(a || {}) };
  Object.keys(b || {}).forEach((k) => {
    const bv = b[k];
    if (!bv) return;
    out[k] = out[k] ? Math.min(out[k], bv) : bv;
  });
  return out;
}
function mergeSharedAnswers(a, b) {
  const out = { ...(a || {}) };
  Object.keys(b || {}).forEach((k) => {
    const existing = out[k] || {};
    const incoming = b[k] || {};
    const merged = { ...existing };
    // Duo : clés "teen"/"parent" ; à plusieurs : une clé par participant.
    Object.keys(incoming).slice(0, 40).forEach((r) => {
      if (incoming[r]) merged[r] = String(incoming[r]).slice(0, 500);
    });
    out[k] = merged;
  });
  return out;
}
const PLAYER_ID_RE = /^[A-Za-z0-9]{4,16}$/;
const MAX_PLAYERS = 30;
const PLAYER_ROLES = ["adulte", "jeune"];
function mergePlayers(a, b) {
  const out = {};
  [a || {}, b || {}].forEach((src) => {
    Object.keys(src).forEach((id) => {
      if (!PLAYER_ID_RE.test(id)) return;
      const v = src[id] || {};
      const name = String(v.name || "").slice(0, 24);
      const cur = out[id];
      // Rôle choisi par le joueur (mode « à plusieurs ») : le plus récent l'emporte.
      const role = PLAYER_ROLES.includes(v.role) ? v.role : "";
      const roleAt = Number(v.roleAt) || 0;
      if (!cur) {
        if (Object.keys(out).length >= MAX_PLAYERS) return;
        out[id] = { name, joined: Number(v.joined) || 0, lastSeen: Number(v.lastSeen) || 0, role, roleAt };
        return;
      }
      if (role && roleAt > (cur.roleAt || 0)) { cur.role = role; cur.roleAt = roleAt; }
      if (!cur.name && name) cur.name = name;
      const joined = Number(v.joined) || 0;
      if (joined && (!cur.joined || joined < cur.joined)) cur.joined = joined;
      cur.lastSeen = Math.max(cur.lastSeen, Number(v.lastSeen) || 0);
    });
  });
  return out;
}
function mergeGroupSolved(a, b) {
  const out = {};
  [a || {}, b || {}].forEach((src) => {
    Object.keys(src).forEach((k) => {
      if (!/^\d{1,2}$/.test(k)) return;
      const v = src[k] || {};
      out[k] = out[k] || {};
      Object.keys(v).forEach((id) => { if (v[id] && PLAYER_ID_RE.test(id)) out[k][id] = true; });
    });
  });
  return out;
}
const PLAY_MODES = ["duo", "groupe", "equipe"];
function mergeSprintAnswers(a, b) {
  const out = { ...(a || {}) };
  Object.keys(b || {}).forEach((k) => {
    const existing = out[k] || {};
    const incoming = b[k] || {};
    const merged = { ...existing };
    Object.keys(incoming).slice(0, 40).forEach((role) => {
      const bv = incoming[role];
      if (!bv) return;
      merged[role] = merged[role] ? Math.min(merged[role], bv) : bv;
    });
    out[k] = merged;
  });
  return out;
}
// Demandes d'indice entre joueurs : { niveau: { demandeur: { to, at, text, answeredAt } } }.
// Une nouvelle demande (at plus récent) remplace l'ancienne ; la réponse (text) est conservée.
function mergeHintRequests(a, b) {
  const out = {};
  [a || {}, b || {}].forEach((src) => {
    Object.keys(src).forEach((k) => {
      if (!/^\d{1,2}$/.test(k)) return;
      const v = src[k] || {};
      out[k] = out[k] || {};
      Object.keys(v).slice(0, 40).forEach((from) => {
        if (!/^[A-Za-z0-9]{2,16}$/.test(from)) return;
        const r = v[from] || {};
        const inc = { to: String(r.to || "").slice(0, 16), at: Number(r.at) || 0, text: String(r.text || "").slice(0, 300), answeredAt: Number(r.answeredAt) || 0 };
        const cur = out[k][from];
        if (!cur || inc.at > cur.at) { out[k][from] = inc; return; }
        if (inc.at === cur.at && inc.text && (!cur.text || inc.answeredAt > cur.answeredAt)) { cur.text = inc.text; cur.answeredAt = inc.answeredAt; }
      });
    });
  });
  return out;
}
function mergeRoom(existing, incoming) {
  const base = existing || {};
  return {
    team: incoming.team || base.team || "",
    teen: incoming.teen || base.teen || "",
    parentName: incoming.parentName || base.parentName || "",
    room: incoming.room || base.room || "",
    completed: mergeBoolArray(base.completed, incoming.completed),
    parentAnswers: mergeBoolMap(base.parentAnswers, incoming.parentAnswers),
    rewards: { ...(incoming.rewards || {}), ...(base.rewards || {}) },
    sharedAnswers: mergeSharedAnswers(base.sharedAnswers, incoming.sharedAnswers),
    timerStarts: mergeTimerStarts(base.timerStarts, incoming.timerStarts),
    togetherUnlocked: mergeBoolMap(base.togetherUnlocked, incoming.togetherUnlocked),
    levelsMode: [12, 24, 36].includes(Number(incoming.levelsMode)) ? Number(incoming.levelsMode) : ([12, 24, 36].includes(Number(base.levelsMode)) ? Number(base.levelsMode) : 12),
    bonusCompleted: mergeBoolArray(base.bonusCompleted, incoming.bonusCompleted),
    sprintAnswers: mergeSprintAnswers(base.sprintAnswers, incoming.sprintAnswers),
    playMode: PLAY_MODES.includes(base.playMode) ? base.playMode : (PLAY_MODES.includes(incoming.playMode) ? incoming.playMode : "duo"),
    players: mergePlayers(base.players, incoming.players),
    groupSolved: mergeGroupSolved(base.groupSolved, incoming.groupSolved),
    hintRequests: mergeHintRequests(base.hintRequests, incoming.hintRequests),
    childJoined: Boolean(base.childJoined || incoming.childJoined),
    finalRiddlesSolved: Boolean(base.finalRiddlesSolved || incoming.finalRiddlesSolved),
    teenLastSeen: Math.max(Number(base.teenLastSeen) || 0, Number(incoming.teenLastSeen) || 0),
    parentLastSeen: Math.max(Number(base.parentLastSeen) || 0, Number(incoming.parentLastSeen) || 0),
    updatedAt: Date.now()
  };
}

const PRESENCE_WRITE_INTERVAL = 60 * 1000;
// Tout l'état de la partie, sauf ce qui ne sert qu'à la présence « en ligne » (lastSeen, updatedAt).
function progressSignature(room) {
  const { updatedAt, teenLastSeen, parentLastSeen, players, ...rest } = room || {};
  const p = {};
  Object.keys(players || {}).sort().forEach((id) => {
    const { lastSeen, ...keep } = players[id] || {};
    p[id] = keep;
  });
  return JSON.stringify({ ...rest, players: p, seen: { teen: Boolean(teenLastSeen), parent: Boolean(parentLastSeen) } });
}

async function handleRoom(request, env, code) {
  if (!code || !ROOM_RE.test(code)) return json({ error: "invalid_room" }, 400);
  const key = "room:" + code;

  if (request.method === "GET") {
    const raw = await env.ROOMS.get(key);
    if (!raw) return json({ error: "not_found" }, 404);
    return json(JSON.parse(raw));
  }

  if (request.method === "PUT") {
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_json" }, 400);
    }
    const existingRaw = await env.ROOMS.get(key);
    const existing = existingRaw ? JSON.parse(existingRaw) : null;
    const merged = mergeRoom(existing, body);
    // Économiser les écritures (quota Cloudflare KV) : on n'écrit que si la partie a vraiment changé,
    // ou au plus une fois par minute pour mettre à jour la présence « en ligne » des joueurs.
    const progressChanged = !existing || progressSignature(merged) !== progressSignature(existing);
    const presenceDue = !existing || Date.now() - (Number(existing.updatedAt) || 0) > PRESENCE_WRITE_INTERVAL;
    if (!progressChanged && !presenceDue) return json(merged);
    try {
      await env.ROOMS.put(key, JSON.stringify(merged), { expirationTtl: 60 * 60 * 24 * 120 });
    } catch (e) {
      // Écriture refusée (quota du jour atteint, trop d'écritures simultanées…) : réponse propre au lieu d'un plantage.
      return json({ error: "save_failed" }, 503);
    }
    return json(merged);
  }

  return json({ error: "method_not_allowed" }, 405);
}

async function handleReports(request, env) {
  if (request.method === "POST") {
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_json" }, 400);
    }
    const report = {
      id: crypto.randomUUID(),
      name: String(body.name || "").slice(0, 60),
      team: String(body.team || "").slice(0, 60),
      room: String(body.room || "").slice(0, 12),
      message: String(body.message || "").slice(0, 1000),
      device: String(body.device || "").slice(0, 200),
      ts: Date.now()
    };
    if (!report.message) return json({ error: "empty_message" }, 400);
    const raw = await env.ROOMS.get(REPORTS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    list.unshift(report);
    await env.ROOMS.put(REPORTS_KEY, JSON.stringify(list.slice(0, MAX_REPORTS)));
    return json({ ok: true });
  }

  if (!isDevRequest(request, env)) return json({ error: "forbidden" }, 403);

  if (request.method === "GET") {
    const raw = await env.ROOMS.get(REPORTS_KEY);
    return json({ reports: raw ? JSON.parse(raw) : [] });
  }

  if (request.method === "DELETE") {
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_json" }, 400);
    }
    const raw = await env.ROOMS.get(REPORTS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const filtered = body.id ? list.filter((r) => r.id !== body.id) : [];
    await env.ROOMS.put(REPORTS_KEY, JSON.stringify(filtered));
    return json({ ok: true });
  }

  return json({ error: "method_not_allowed" }, 405);
}

async function handleConfig(request, env) {
  if (request.method === "GET") {
    const raw = await env.ROOMS.get(CONFIG_KEY);
    return json(raw ? JSON.parse(raw) : {});
  }

  if (!isDevRequest(request, env)) return json({ error: "forbidden" }, 403);

  if (request.method === "PUT") {
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_json" }, 400);
    }
    const raw = await env.ROOMS.get(CONFIG_KEY);
    const existing = raw ? JSON.parse(raw) : {};
    const merged = { ...existing, ...body };
    await env.ROOMS.put(CONFIG_KEY, JSON.stringify(merged));
    return json(merged);
  }

  return json({ error: "method_not_allowed" }, 405);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/api\/room\/([^/]+)\/?$/);
    if (match) {
      return handleRoom(request, env, decodeURIComponent(match[1]).toUpperCase());
    }
    if (url.pathname === "/api/reports") return handleReports(request, env);
    if (url.pathname === "/api/config") return handleConfig(request, env);
    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    headers.set("Cache-Control", "no-cache, must-revalidate");
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }
};
