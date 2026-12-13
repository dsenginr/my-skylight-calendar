/**
 * Skylight Family Quest — Custom Lovelace Card (<skylight-quest-card>)
 * Illustrated storybook gamification, daily task-driven quest trail,
 * character customization, unified shop, and streak-unlocked cottage decorator.
 * Supports 3 viewing modes: `landscape`, `portrait`, and `portrait-half`.
 */

const PLAYERS = [
  { key: "mom",    name: "Mom",    todo: "todo.mom",    colorVar: "--mom-default-primary-color",    color: "#fb8072" },
  { key: "dad",    name: "Dad",    todo: "todo.dad",    colorVar: "--dad-default-primary-color",    color: "#80b1d3" },
  { key: "henry",  name: "Henry",  todo: "todo.henry",  colorVar: "--henry-default-primary-color",  color: "#fdbf6f" },
  { key: "liesel", name: "Liesel", todo: "todo.liesel", colorVar: "--liesel-default-primary-color", color: "#cab2d6" },
  { key: "alvin",  name: "Alvin",  todo: "todo.alvin",  colorVar: "--alvin-default-primary-color",  color: "#8dd3c7" },
  { key: "laurel", name: "Laurel", todo: "todo.laurel", colorVar: "--laurel-default-primary-color", color: "#fccde5" },
  { key: "peter",  name: "Peter",  todo: "todo.peter",  colorVar: "--peter-default-primary-color",  color: "#e5c94b" },
];

// Measured 11-waypoint trail coordinates (0..10) from grid_landscape.png (16:9)
const LANDSCAPE_PATH = [
  [16.0, 62.5], // 0: Cottage Meadow
  [23.0, 65.5], // 1: Wildflower Bend
  [30.5, 58.0], // 2: Pond Approach
  [38.5, 53.0], // 3: Dish-Dragon Pond
  [46.5, 50.0], // 4: Bridge Bank
  [54.5, 45.5], // 5: Soap-Suds Rapids
  [62.5, 42.5], // 6: Ridge Gate
  [69.5, 40.5], // 7: Lantern Walk
  [77.0, 42.5], // 8: Lantern Ridge
  [83.0, 39.0], // 9: Castle Switchback
  [82.5, 31.5], // 10: Chore Castle
];

// Measured 11-waypoint trail coordinates (0..10) from grid_portrait.png (3:4)
const PORTRAIT_PATH = [
  [62.0, 91.5], // 0: Cottage Meadow
  [38.0, 88.5], // 1: Wildflower Bend
  [16.5, 76.5], // 2: Rowboat Shore
  [12.5, 52.0], // 3: Dish-Dragon Pond
  [46.0, 51.5], // 4: Berry Wood curve along painted ochre trail
  [66.0, 54.0], // 5: Soap-Suds Rapids
  [87.5, 43.0], // 6: Creek Turn
  [69.0, 38.0], // 7: Lantern Walk
  [43.0, 36.5], // 8: Lantern Ridge
  [65.0, 31.0], // 9: Castle Switchback
  [65.0, 25.0], // 10: Chore Castle
];

const LANDMARKS = {
  0:  { name: "Cottage Meadow",   short: "Start" },
  3:  { name: "Dish-Dragon Pond", short: "Pond" },
  5:  { name: "Soap-Suds Rapids", short: "Rapids" },
  8:  { name: "Lantern Ridge",    short: "Ridge" },
  10: { name: "Chore Castle",     short: "Goal" },
};

const COSTUMES = [
  { id: "c_vil", slot: "c", name: "Meadow Adventurer", cost: 0,   desc: "Cozy moss-green tunic for everyday quests.", hatTop: -4, hatLeft: 50, hatWidth: 50 },
  { id: "c_knt", slot: "c", name: "Broom Knight",      cost: 40,  desc: "Polished tin-pot plate armor for brave sweepers.", hatTop: -4, hatLeft: 50, hatWidth: 50 },
  { id: "c_rog", slot: "c", name: "Suds Scout",        cost: 50,  desc: "Teal capelet and trusty dishcloth at the ready.", hatTop: -4, hatLeft: 50, hatWidth: 50 },
  { id: "c_wiz", slot: "c", name: "Golden-Spoon Mage", cost: 65,  desc: "Starry indigo robes enchanted with tidy magic.", hatTop: -2, hatLeft: 50, hatWidth: 52 },
  { id: "c_drg", slot: "c", name: "Dragon Tamer",      cost: 90,  desc: "Fiery vermilion scale cloak from Dish-Dragon Pond.", hatTop: -3, hatLeft: 50, hatWidth: 50 },
  { id: "c_roy", slot: "c", name: "Chore Monarch",     cost: 120, desc: "Sunburst royal velvet mantle for household legends.", hatTop: -3, hatLeft: 50, hatWidth: 50 },
];

const HATS = [
  { id: "h_flw", slot: "h", name: "Wildflower Garland",  cost: 25, desc: "Berry-wood wreath woven with meadow blossoms." },
  { id: "h_sun", slot: "h", name: "Sun-Lion Crown",      cost: 35, desc: "Golden sunburst crown fit for a bright day." },
  { id: "h_hlm", slot: "h", name: "Knight Visor Crest",  cost: 40, desc: "Sturdy colander helm with a red feather plume." },
  { id: "h_wiz", slot: "h", name: "Starry Wizard Hat",   cost: 45, desc: "Crooked indigo felt hat sprinkled with stars." },
  { id: "h_hrn", slot: "h", name: "Dragon-Horn Circlet", cost: 75, desc: "Vermilion dragon horns set in golden flame." },
];

const GEAR = [
  { id: "g_brm", slot: "g", name: "Enchanted Broom",    cost: 30, desc: "Sweeps dust bunnies clear across the meadow." },
  { id: "g_spg", slot: "g", name: "Sponge Shield",      cost: 35, desc: "Blocks sticky spills and sink splashes." },
  { id: "g_spr", slot: "g", name: "Bubble Sprayer",     cost: 40, desc: "Spritzes sparkling soap suds in one squeeze." },
  { id: "g_spn", slot: "g", name: "Golden Spoon",       cost: 45, desc: "Shining kitchen relic for dinner helpers." },
  { id: "g_lnt", slot: "g", name: "Ridge Lantern",      cost: 55, desc: "Lights the mountain road at dusk." },
];

const COMPANIONS = [
  { id: "p_slm", slot: "p", name: "Sparkle Suds Buddy", cost: 45, desc: "A bubbly turquoise helper who loves dish duty." },
  { id: "p_pny", slot: "p", name: "Meadow Pony",        cost: 50, desc: "Faithful brown pony from outside the cottage." },
  { id: "p_tgr", slot: "p", name: "Sun-Face Tiger Cub", cost: 60, desc: "Cheerful striped cub with a golden sun mane." },
  { id: "p_drg", slot: "p", name: "Pocket Dish-Dragon", cost: 85, desc: "Tiny fiery dragon who dries plates in a flash." },
];

const DECOR = [
  { id: "d_plt", slot: "d", name: "Potted Berry Tree",  cost: 25, x: 14, y: 64, w: 13, z: 2, desc: "Miniature teal berry tree in terracotta." },
  { id: "d_rug", slot: "d", name: "Sunburst Oval Rug",  cost: 30, x: 48, y: 82, w: 28, z: 1, desc: "Hand-woven folk rug in ochre, red & teal." },
  { id: "d_lmp", slot: "d", name: "Hanging Lantern",    cost: 35, x: 50, y: 18, w: 11, z: 6, desc: "Warm wrought-iron lantern hung from rafters." },
  { id: "d_tbl", slot: "d", name: "Tea & Berry Table",  cost: 40, x: 65, y: 76, w: 16, z: 5, desc: "Round timber table with mug and berries." },
  { id: "d_tap", slot: "d", name: "Moon Wall Tapestry", cost: 40, x: 33, y: 34, w: 13, z: 2, desc: "Plum banner embroidered with moon and stars." },
  { id: "d_bks", slot: "d", name: "Storybook Shelf",    cost: 45, x: 73, y: 53, w: 15, z: 3, desc: "Tall wooden bookcase packed with tales." },
  { id: "d_chs", slot: "d", name: "Wildflower Chest",   cost: 50, x: 37, y: 69, w: 14, z: 3, desc: "Painted wooden chest for quest treasures." },
  { id: "d_bed", slot: "d", name: "Patchwork Quilt Bed",cost: 55, x: 31, y: 68, w: 22, z: 3, desc: "Warm timber bed with a stitched quilt." },
  { id: "d_cat", slot: "d", name: "Sleeping Hearth Cat",cost: 60, x: 41, y: 80, w: 12, z: 5, desc: "Ginger tabby snoozing on a teal cushion." },
  { id: "d_frp", slot: "d", name: "Stone Hearth",       cost: 65, x: 50, y: 54, w: 21, z: 2, desc: "Crackling fireplace with a little red kettle." },
];

const ALL_ITEMS = [...COSTUMES, ...HATS, ...GEAR, ...COMPANIONS, ...DECOR];
const ITEM_BY_ID = Object.fromEntries(ALL_ITEMS.map((item) => [item.id, item]));

function parseEquipped(raw) {
  const res = { c: "c_vil", h: "", g: "", p: "" };
  if (!raw || raw === "unknown" || raw === "unavailable") return res;
  for (const part of String(raw).split(";")) {
    const [k, v] = part.split("=");
    if (k && k in res && v && ITEM_BY_ID[v]) {
      res[k] = v;
    }
  }
  if (!res.c || !ITEM_BY_ID[res.c]) res.c = "c_vil";
  return res;
}

function parseOwned(raw) {
  const set = new Set(["c_vil"]);
  if (!raw || raw === "unknown" || raw === "unavailable") return set;
  for (const part of String(raw).split(",")) {
    const id = part.trim();
    if (id && ITEM_BY_ID[id]) set.add(id);
  }
  return set;
}

function parseRoom(raw) {
  const placed = [];
  let lanternGlow = false;
  if (!raw || raw === "unknown" || raw === "unavailable") return { placed, lanternGlow };
  const [itemsPart, flagsPart] = String(raw).split(";");
  if (flagsPart && flagsPart.includes("lantern=1")) lanternGlow = true;
  if (itemsPart) {
    for (const token of itemsPart.split(",")) {
      const t = token.trim();
      if (!t) continue;
      const [id, coords] = t.split("@");
      if (!id || !ITEM_BY_ID[id]) continue;
      let x = ITEM_BY_ID[id].x;
      let y = ITEM_BY_ID[id].y;
      if (coords) {
        const [xs, ys] = coords.split(":");
        const xn = Number(xs);
        const yn = Number(ys);
        if (Number.isFinite(xn) && Number.isFinite(yn)) {
          x = Math.max(8, Math.min(92, xn));
          y = Math.max(10, Math.min(92, yn));
        }
      }
      if (!placed.some((p) => p.id === id)) {
        placed.push({ id, x, y });
      }
    }
  }
  return { placed, lanternGlow };
}

function serializeRoom(placed, lanternGlow) {
  const body = placed
    .map((p) => `${p.id}@${Math.round(p.x)}:${Math.round(p.y)}`)
    .join(",");
  return lanternGlow ? `${body};lantern=1` : body;
}

function parseItemCostLabel(label) {
  const str = String(label || "");
  const m = str.match(/\((\d+)\)\s*$/);
  const cost = m ? parseInt(m[1], 10) : 0;
  const clean = str.replace(/\s*\(\d+\)\s*$/, "").trim();
  return { raw: str, name: clean, cost };
}

function escHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

class SkylightQuestCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {
      mode: "landscape",
      asset_base: "/local/skylight-quest/art",
      card_height: "",
      calendar_path: "family-calendar",
      home_path: "home",
      fullscreen_path: "family-quest-portrait",
      split_path: "family-calendar-portrait",
      parents_hash: "#questparents",
    };
    this._hass = null;
    this._tab = "quest";          // quest | hero | shop | cottage
    this._questPanel = "tasks";   // tasks | leaderboard (used in compact / portrait-half)
    this._heroSlot = "c";         // c | h | g | p
    this._shopCat = "costumes";   // costumes | accessories | decor | rewards
    this._previewItemId = "";
    this._selectedPlayer = "henry";
    this._todos = {};             // { mom: { items: [...], loaded: true }, ... }
    this._todoTimestamps = {};    // track last todo state change to re-fetch
    this._fetchingTodos = false;
    this._lastSig = "";
    this._toast = null;
    this._toastTimer = null;
    this._drag = null;
    this._localRoom = null;       // { player, placed, lanternGlow } during/right after drag
    this._rendered = false;

    this._ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        const root = this.shadowRoot?.querySelector(".sq-root");
        if (root) {
          root.toggleAttribute("data-tight", height > 0 && height < 590);
          root.toggleAttribute("data-narrow", width > 0 && width < 720);
        }
      }
    });
  }

  connectedCallback() {
    this._ro.observe(this);
    if (!this._rendered) this._render();
  }

  disconnectedCallback() {
    this._ro.disconnect();
    if (this._toastTimer) clearTimeout(this._toastTimer);
  }

  setConfig(config) {
    this._config = {
      ...this._config,
      ...(config || {}),
    };
    this._lastSig = "";
    if (this._rendered) this._render();
  }

  getCardSize() {
    return this._config.mode === "portrait" ? 12 : 8;
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (!hass) return;

    // Sync active player from HA input_select.game_player on initial load or external change
    const haPlayer = (hass.states["input_select.game_player"]?.state || "").toLowerCase();
    if (first && PLAYERS.some((p) => p.key === haPlayer)) {
      this._selectedPlayer = haPlayer;
    }

    const sig = this._computeStateSignature(hass);
    if (sig !== this._lastSig) {
      this._lastSig = sig;
      this._refreshTodosIfNeeded(hass);
      if (!this._drag) {
        this._render();
      }
    }
  }

  _computeStateSignature(hass) {
    const s = hass.states || {};
    const parts = [
      s["input_number.game_todo_points"]?.state,
      s["input_number.game_home_unlock_streak"]?.state,
      s["input_select.game_player"]?.state,
      s["input_select.game_chore"]?.state,
      s["input_select.game_reward"]?.state,
      JSON.stringify(s["input_select.game_chore"]?.attributes?.options || []),
      JSON.stringify(s["input_select.game_reward"]?.attributes?.options || []),
    ];
    for (const p of PLAYERS) {
      parts.push(
        s[`input_number.${p.key}_points`]?.state,
        s[`input_number.${p.key}_lifetime`]?.state,
        s[`input_number.${p.key}_streak`]?.state,
        s[`input_number.${p.key}_best_streak`]?.state,
        s[`input_number.${p.key}_todo_done`]?.state,
        s[`input_boolean.${p.key}_active_today`]?.state,
        s[`input_text.${p.key}_owned`]?.state,
        s[`input_text.${p.key}_equipped`]?.state,
        s[`input_text.${p.key}_room`]?.state,
        s[p.todo]?.state,
        s[p.todo]?.last_changed
      );
    }
    return parts.join("|");
  }

  async _refreshTodosIfNeeded(hass, force = false) {
    if (this._fetchingTodos || !hass) return;
    const toFetch = PLAYERS.filter((p) => {
      const ts = `${hass.states[p.todo]?.state}:${hass.states[p.todo]?.last_changed}`;
      return force || !this._todos[p.key] || this._todoTimestamps[p.key] !== ts;
    });
    if (toFetch.length === 0) return;

    this._fetchingTodos = true;
    try {
      await Promise.all(
        toFetch.map(async (p) => {
          const ts = `${hass.states[p.todo]?.state}:${hass.states[p.todo]?.last_changed}`;
          let items = [];
          try {
            if (typeof hass.callWS === "function") {
              const resp = await hass.callWS({
                type: "call_service",
                domain: "todo",
                service: "get_items",
                service_data: { entity_id: p.todo },
                return_response: true,
              });
              const data = resp?.response?.[p.todo]?.items || resp?.[p.todo]?.items;
              if (Array.isArray(data)) items = data;
            }
          } catch (_err) {
            // Silently ignore if todo entity isn't created yet
          }
          this._todos[p.key] = { items, loaded: true };
          this._todoTimestamps[p.key] = ts;
        })
      );
    } finally {
      this._fetchingTodos = false;
      if (!this._drag) this._render();
    }
  }

  _getPlayerStats(key) {
    const s = this._hass?.states || {};
    const num = (ent, d = 0) => {
      const v = Number(s[ent]?.state);
      return Number.isFinite(v) ? v : d;
    };
    const points = num(`input_number.${key}_points`, 0);
    const lifetime = num(`input_number.${key}_lifetime`, 0);
    const streak = num(`input_number.${key}_streak`, 0);
    const bestStreak = num(`input_number.${key}_best_streak`, 0);
    const activeToday = s[`input_boolean.${key}_active_today`]?.state === "on";
    const owned = parseOwned(s[`input_text.${key}_owned`]?.state);
    const equipped = parseEquipped(s[`input_text.${key}_equipped`]?.state);
    const roomRaw = s[`input_text.${key}_room`]?.state || "";
    const room =
      this._localRoom && this._localRoom.player === key
        ? this._localRoom
        : { player: key, ...parseRoom(roomRaw) };

    const todoList = this._todos[key]?.items || [];
    const totalTasks = todoList.length;
    const doneTasks = todoList.filter((it) => it.status === "completed").length;
    // Fallback to HA entity count if todo.get_items hasn't loaded yet
    const fallbackPending = num(`todo.${key}`, 0);
    const fallbackDone = num(`input_number.${key}_todo_done`, 0);
    const effTotal = totalTasks > 0 ? totalTasks : fallbackPending + fallbackDone;
    const effDone = totalTasks > 0 ? doneTasks : fallbackDone;

    const progress = effTotal > 0 ? Math.min(1, effDone / effTotal) : 0;
    const step = effTotal > 0 ? Math.min(10, Math.round(progress * 10)) : 0;
    const level = Math.floor(lifetime / 100) + 1;
    const xpPct = lifetime % 100;

    return {
      key,
      points,
      lifetime,
      streak,
      bestStreak,
      activeToday,
      owned,
      equipped,
      room,
      todoList,
      doneTasks: effDone,
      totalTasks: effTotal,
      progress,
      step,
      level,
      xpPct,
    };
  }

  _getMaxPoints() {
    let m = 0;
    for (const p of PLAYERS) {
      const pts = Number(this._hass?.states[`input_number.${p.key}_points`]?.state || 0);
      if (pts > m) m = pts;
    }
    return m;
  }

  _getBadges(stats, maxPoints, unlockStreak) {
    const badges = [];
    if (stats.lifetime > 0) badges.push({ icon: "🌱", label: "First Quest" });
    if (stats.lifetime >= 100) badges.push({ icon: "⭐", label: "100 ★ Earned" });
    if (stats.lifetime >= 500) badges.push({ icon: "🏆", label: "500 ★ Hero" });
    if (stats.bestStreak >= 7) badges.push({ icon: "🔥", label: "7-Day Streak" });
    if (stats.bestStreak >= unlockStreak) badges.push({ icon: "🏡", label: "Cottage Keeper" });
    if (stats.bestStreak >= 30) badges.push({ icon: "💎", label: "30-Day Legend" });
    if (stats.points > 0 && stats.points === maxPoints) badges.push({ icon: "👑", label: "Points Leader" });
    return badges;
  }

  _getUnlockStreak() {
    const v = Number(this._hass?.states["input_number.game_home_unlock_streak"]?.state);
    return Number.isFinite(v) && v >= 1 ? v : 7;
  }

  _getTodoPointsValue() {
    const v = Number(this._hass?.states["input_number.game_todo_points"]?.state);
    return Number.isFinite(v) && v >= 1 ? v : 5;
  }

  _showToast(msg, tone = "gold") {
    this._toast = { msg, tone };
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this._toast = null;
      this._renderToastOnly();
    }, 2800);
    this._renderToastOnly();
  }

  _renderToastOnly() {
    const el = this.shadowRoot?.querySelector(".sq-toast-slot");
    if (!el) return;
    if (!this._toast) {
      el.innerHTML = "";
      return;
    }
    el.innerHTML = `<div class="sq-toast sq-toast-${escHtml(this._toast.tone)}">${escHtml(this._toast.msg)}</div>`;
  }

  _art(file) {
    const base = String(this._config.asset_base || "/local/skylight-quest/art").replace(/\/+$/, "");
    return `${base}/${file}`;
  }

  _selectPlayer(key) {
    if (!PLAYERS.some((p) => p.key === key)) return;
    this._selectedPlayer = key;
    this._localRoom = null;
    const pObj = PLAYERS.find((p) => p.key === key);
    if (this._hass && pObj) {
      this._hass.callService("input_select", "select_option", {
        entity_id: "input_select.game_player",
        option: pObj.name,
      });
    }
    this._render();
  }

  async _toggleTask(idx) {
    const pObj = PLAYERS.find((p) => p.key === this._selectedPlayer);
    const cache = this._todos[this._selectedPlayer];
    if (!pObj || !cache || !cache.items[idx]) return;

    const item = cache.items[idx];
    const nextStatus = item.status === "completed" ? "needs_action" : "completed";
    const todoPts = this._getTodoPointsValue();

    // Optimistic update so map token moves immediately
    cache.items[idx] = { ...item, status: nextStatus };
    this._render();

    if (nextStatus === "completed") {
      this._showToast(`+${todoPts} ★ ${item.summary} — onward along the trail!`, "gold");
    } else {
      this._showToast(`-${todoPts} ★ Unchecked "${item.summary}"`, "muted");
    }

    if (this._hass) {
      try {
        await this._hass.callService("todo", "update_item", {
          entity_id: pObj.todo,
          item: item.uid || item.summary,
          status: nextStatus,
        });
      } catch (_err) {
        // Fallback by summary if uid failed
        try {
          await this._hass.callService("todo", "update_item", {
            entity_id: pObj.todo,
            item: item.summary,
            status: nextStatus,
          });
        } catch (_err2) {}
      }
      setTimeout(() => this._refreshTodosIfNeeded(this._hass, true), 450);
    }
  }

  async _claimBonusChore(choreLabel) {
    const pObj = PLAYERS.find((p) => p.key === this._selectedPlayer);
    if (!pObj || !this._hass) return;
    const parsed = parseItemCostLabel(choreLabel);
    if (parsed.cost <= 0) {
      this._showToast("Add bonus chores in 🔧 Parents → Quest Chores!", "muted");
      return;
    }
    await this._hass.callService("script", "game_award_selected", {
      player: pObj.name,
      chore_label: choreLabel,
    });
    this._showToast(`+${parsed.cost} ★ ${parsed.name}!`, "gold");
  }

  async _buyItem(item) {
    const pObj = PLAYERS.find((p) => p.key === this._selectedPlayer);
    if (!pObj || !this._hass) return;
    const stats = this._getPlayerStats(pObj.key);
    if (stats.owned.has(item.id)) return;
    if (stats.points < item.cost) {
      this._showToast(`Need ${item.cost} ★ (${pObj.name} has ${stats.points} ★)`, "warn");
      return;
    }
    await this._hass.callService("script", "game_buy_item", {
      player: pObj.name,
      item_id: item.id,
      item_name: item.name,
      cost: item.cost,
    });
    this._showToast(`Unlocked ${item.name}!`, "emerald");
  }

  async _equipItem(slot, itemId) {
    const pObj = PLAYERS.find((p) => p.key === this._selectedPlayer);
    if (!pObj || !this._hass) return;
    await this._hass.callService("script", "game_equip_item", {
      player: pObj.name,
      slot,
      item_id: itemId,
    });
    const item = ITEM_BY_ID[itemId];
    this._showToast(item ? `Equipped ${item.name}` : "Removed accessory", "emerald");
  }

  async _redeemReward(rewardLabel) {
    const pObj = PLAYERS.find((p) => p.key === this._selectedPlayer);
    if (!pObj || !this._hass) return;
    const parsed = parseItemCostLabel(rewardLabel);
    if (parsed.cost <= 0) {
      this._showToast("Add rewards in 🔧 Parents → Quest Rewards!", "muted");
      return;
    }
    const stats = this._getPlayerStats(pObj.key);
    if (stats.points < parsed.cost) {
      this._showToast(`Not enough ★ – ${pObj.name} has ${stats.points} ★, needs ${parsed.cost} ★`, "warn");
      return;
    }
    await this._hass.callService("script", "game_redeem_selected", {
      player: pObj.name,
      reward_label: rewardLabel,
    });
    this._showToast(`Redeemed "${parsed.name}" for ${parsed.cost} ★!`, "gold");
  }

  _getSlotLimit(bestStreak, unlockStreak) {
    if (bestStreak >= 30) return 99;
    if (bestStreak >= 14) return 10;
    if (bestStreak >= unlockStreak) return 6;
    return 0;
  }

  async _toggleDecorInRoom(itemId) {
    const key = this._selectedPlayer;
    const pObj = PLAYERS.find((p) => p.key === key);
    const stats = this._getPlayerStats(key);
    const unlockStreak = this._getUnlockStreak();
    if (stats.bestStreak < unlockStreak) return;

    const limit = this._getSlotLimit(stats.bestStreak, unlockStreak);
    const placed = [...stats.room.placed];
    const idx = placed.findIndex((p) => p.id === itemId);
    if (idx >= 0) {
      placed.splice(idx, 1);
    } else {
      if (placed.length >= limit) {
        this._showToast(`Cottage holds ${limit} items (reach 14d/30d streak for more!)`, "warn");
        return;
      }
      const def = ITEM_BY_ID[itemId];
      placed.push({ id: itemId, x: def.x, y: def.y });
    }
    await this._saveRoomLayout(pObj, placed, stats.room.lanternGlow);
  }

  async _autoTidyRoom() {
    const key = this._selectedPlayer;
    const pObj = PLAYERS.find((p) => p.key === key);
    const stats = this._getPlayerStats(key);
    const unlockStreak = this._getUnlockStreak();
    const limit = this._getSlotLimit(stats.bestStreak, unlockStreak);
    const ownedDecor = DECOR.filter((d) => stats.owned.has(d.id)).slice(0, limit);
    if (ownedDecor.length === 0) {
      this._showToast("Buy cottage decorations in the Shop first!", "muted");
      return;
    }
    const placed = ownedDecor.map((d) => ({ id: d.id, x: d.x, y: d.y }));
    await this._saveRoomLayout(pObj, placed, stats.room.lanternGlow);
    this._showToast("Cottage tidied to storybook defaults!", "emerald");
  }

  async _toggleLanternGlow() {
    const key = this._selectedPlayer;
    const pObj = PLAYERS.find((p) => p.key === key);
    const stats = this._getPlayerStats(key);
    if (stats.bestStreak < 14) return;
    await this._saveRoomLayout(pObj, stats.room.placed, !stats.room.lanternGlow);
  }

  async _saveRoomLayout(pObj, placed, lanternGlow) {
    this._localRoom = { player: pObj.key, placed, lanternGlow };
    this._render();
    if (this._hass) {
      await this._hass.callService("script", "game_save_room", {
        player: pObj.name,
        layout: serializeRoom(placed, lanternGlow),
      });
    }
  }

  _navigateTo(viewOrHash) {
    if (!viewOrHash) return;
    if (viewOrHash.startsWith("#")) {
      window.location.hash = viewOrHash;
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      return;
    }
    // Check if preview harness handles navigation cleanly
    const ev = new CustomEvent("skylight-navigate", {
      detail: { path: viewOrHash },
      bubbles: true,
      composed: true,
      cancelable: true,
    });
    const notCanceled = this.dispatchEvent(ev);
    if (!notCanceled) return;

    // Standard Home Assistant Lovelace relative view navigation
    const parts = window.location.pathname.split("/").filter(Boolean);
    const base = parts.length >= 2 ? `/${parts[0]}/${viewOrHash.replace(/^\//, "")}` : `/${viewOrHash.replace(/^\//, "")}`;
    history.pushState(null, "", base);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }

  _renderPaperDoll(equipped, sizeClass = "md", playerColor = "#fdbf6f") {
    const costume = ITEM_BY_ID[equipped.c] || ITEM_BY_ID.c_vil;
    const hat = equipped.h ? ITEM_BY_ID[equipped.h] : null;
    const gear = equipped.g ? ITEM_BY_ID[equipped.g] : null;
    const pet = equipped.p ? ITEM_BY_ID[equipped.p] : null;

    return `
      <div class="sq-doll sq-doll-${sizeClass}" style="--player-color: ${escHtml(playerColor)};">
        <div class="sq-doll-aura"></div>
        ${pet ? `<img class="sq-doll-pet" src="${escHtml(this._art(`${pet.id}.png`))}" alt="${escHtml(pet.name)}" />` : ""}
        <img class="sq-doll-body" src="${escHtml(this._art(`${costume.id}.png`))}" alt="${escHtml(costume.name)}" />
        ${hat ? `<img class="sq-doll-hat" style="top:${costume.hatTop}%; left:${costume.hatLeft}%; width:${costume.hatWidth}%;" src="${escHtml(this._art(`${hat.id}.png`))}" alt="${escHtml(hat.name)}" />` : ""}
        ${gear ? `<img class="sq-doll-gear" src="${escHtml(this._art(`${gear.id}.png`))}" alt="${escHtml(gear.name)}" />` : ""}
      </div>
    `;
  }

  _renderTopBar(activePlayer, activeStats, unlockStreak) {
    const mode = this._config.mode || "landscape";
    const isHalf = mode === "portrait-half";
    const isPortrait = mode === "portrait";

    const rosterHtml = PLAYERS.map((p) => {
      const st = this._getPlayerStats(p.key);
      const isSel = p.key === activePlayer.key;
      return `
        <button class="sq-pill ${isSel ? "is-active" : ""}"
                data-action="select-player" data-player="${p.key}"
                style="--p-col: var(${p.colorVar}, ${p.color});">
          <span class="sq-pill-dot"></span>
          <span class="sq-pill-name">${escHtml(p.name)}</span>
          <span class="sq-pill-prog">${st.doneTasks}/${st.totalTasks}</span>
        </button>
      `;
    }).join("");

    let navBtns = "";
    if (mode === "landscape") {
      navBtns = `
        <button class="sq-nav-btn" data-action="nav" data-target="${escHtml(this._config.calendar_path)}">📅 Calendar</button>
        <button class="sq-nav-btn" data-action="nav" data-target="${escHtml(this._config.home_path)}">🏠 Home</button>
        <button class="sq-nav-btn" data-action="nav" data-target="${escHtml(this._config.parents_hash)}">🔧 Parents</button>
      `;
    } else if (isHalf) {
      navBtns = `
        <button class="sq-nav-btn" data-action="nav" data-target="${escHtml(this._config.fullscreen_path)}">⛶ Full</button>
        <button class="sq-nav-btn" data-action="nav" data-target="${escHtml(this._config.parents_hash)}">🔧</button>
      `;
    } else if (isPortrait) {
      navBtns = `
        <button class="sq-nav-btn" data-action="nav" data-target="${escHtml(this._config.split_path)}">◫ Split View</button>
        <button class="sq-nav-btn" data-action="nav" data-target="${escHtml(this._config.parents_hash)}">🔧 Parents</button>
      `;
    }

    const cottageLocked = activeStats.bestStreak < unlockStreak;
    const tabs = [
      { id: "quest",   icon: "🗺️", label: "Quest" },
      { id: "hero",    icon: "🧙", label: "Hero" },
      { id: "shop",    icon: "🛍️", label: "Shop" },
      { id: "cottage", icon: cottageLocked ? "🔒" : "🏡", label: "Cottage" },
    ];

    const tabsHtml = tabs
      .map(
        (t) => `
      <button class="sq-tab ${this._tab === t.id ? "is-active" : ""}" data-action="set-tab" data-tab="${t.id}">
        <span>${t.icon}</span><span>${t.label}</span>
      </button>
    `
      )
      .join("");

    return `
      <header class="sq-header">
        <div class="sq-header-row1">
          <div class="sq-brand">
            <span class="sq-brand-star">✦</span>
            <span class="sq-brand-title">Family Quest</span>
          </div>
          <div class="sq-roster">${rosterHtml}</div>
          <div class="sq-header-right">
            <div class="sq-balance-pill" title="Spendable Points">
              <span class="sq-star">★</span>
              <span>${activeStats.points}</span>
            </div>
            <div class="sq-meta-pill" title="Level & Current Streak">
              Lv ${activeStats.level} · 🔥 ${activeStats.streak}d
            </div>
            <div class="sq-nav-group">${navBtns}</div>
          </div>
        </div>
        <div class="sq-header-row2">
          <div class="sq-tabs">${tabsHtml}</div>
          <div class="sq-active-summary" style="--p-col: var(${activePlayer.colorVar}, ${activePlayer.color});">
            <span class="sq-sum-badge">${escHtml(activePlayer.name)}</span>
            <span>Today: <strong>${activeStats.doneTasks}/${activeStats.totalTasks}</strong> tasks (${Math.round(activeStats.progress * 100)}%)</span>
            <span>·</span>
            <span>Best Streak: <strong>${activeStats.bestStreak}d</strong></span>
          </div>
        </div>
      </header>
    `;
  }

  _renderQuestMap(activePlayer, activeStats) {
    const isPortraitFull = this._config.mode === "portrait";
    const coords = isPortraitFull ? PORTRAIT_PATH : LANDSCAPE_PATH;
    const mapImg = isPortraitFull ? "quest-map-portrait.jpg" : "quest-map-landscape.jpg";

    // Build SVG polyline path across the 11 waypoints
    const fullPoints = coords.map(([x, y]) => `${x},${y}`).join(" ");
    const activeCoords = coords.slice(0, activeStats.step + 1);
    const activePoints = activeCoords.map(([x, y]) => `${x},${y}`).join(" ");

    const stonesSvg = coords
      .map(([x, y], idx) => {
        const reached = idx <= activeStats.step;
        const lm = LANDMARKS[idx];
        const r = lm ? 2.1 : 1.55;
        return `
          <g class="sq-stone-g">
            <circle cx="${x}" cy="${y}" r="${r + 0.5}" fill="#2a2420" />
            <circle cx="${x}" cy="${y}" r="${r}" fill="${reached ? "#f5b700" : "#f5e9ce"}" />
            ${lm ? `<circle cx="${x}" cy="${y}" r="0.8" fill="#c94032" />` : ""}
          </g>
        `;
      })
      .join("");

    // Group players by their current waypoint step so shared stones fan out cleanly
    const byStep = new Map();
    for (const p of PLAYERS) {
      const st = this._getPlayerStats(p.key);
      if (!byStep.has(st.step)) byStep.set(st.step, []);
      byStep.get(st.step).push({ p, st });
    }

    const tokensHtml = [];
    for (const [stepIdx, group] of byStep.entries()) {
      const [bx, by] = coords[Math.min(10, Math.max(0, stepIdx))];
      const n = group.length;
      group.forEach(({ p, st }, idx) => {
        // Fan out tokens gently around the waypoint
        let dx = 0;
        let dy = 0;
        if (n > 1) {
          const angle = (idx / n) * Math.PI * 2 - Math.PI / 2;
          const radX = isPortraitFull ? 3.8 : 2.6;
          const radY = isPortraitFull ? 2.6 : 4.2;
          dx = Math.cos(angle) * radX;
          dy = Math.sin(angle) * radY;
        }
        const isSel = p.key === activePlayer.key;
        const costume = ITEM_BY_ID[st.equipped.c] || ITEM_BY_ID.c_vil;
        const hat = st.equipped.h ? ITEM_BY_ID[st.equipped.h] : null;
        tokensHtml.push(`
          <button class="sq-map-token ${isSel ? "is-selected" : ""}"
                  data-action="select-player" data-player="${p.key}"
                  style="left:${(bx + dx).toFixed(2)}%; top:${(by + dy).toFixed(2)}%; --p-col: var(${p.colorVar}, ${p.color});"
                  title="${escHtml(p.name)}: ${st.doneTasks}/${st.totalTasks} tasks (Step ${st.step}/10)">
            <span class="sq-token-ring">
              <img class="sq-token-img" src="${escHtml(this._art(`${costume.id}.png`))}" alt="${escHtml(p.name)}" />
              ${hat ? `<img class="sq-token-hat" src="${escHtml(this._art(`${hat.id}.png`))}" alt="" />` : ""}
            </span>
            <span class="sq-token-tag">${escHtml(p.name)}</span>
          </button>
        `);
      });
    }

    // Current landmark name
    let landmarkName = "Meadow Trail";
    for (let i = activeStats.step; i >= 0; i--) {
      if (LANDMARKS[i]) {
        landmarkName = LANDMARKS[i].name;
        break;
      }
    }

    return `
      <div class="sq-map-wrap">
        <div class="sq-map-stage ${isPortraitFull ? "is-portrait" : "is-landscape"}">
          <img class="sq-map-bg" src="${escHtml(this._art(mapImg))}" alt="Family Quest Adventure Map" />
          <svg class="sq-map-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline points="${fullPoints}" fill="none" stroke="rgba(42,36,32,0.45)" stroke-width="1.35" stroke-dasharray="1.8 1.6" stroke-linecap="round" stroke-linejoin="round" />
            ${activeCoords.length > 1 ? `<polyline points="${activePoints}" fill="none" stroke="#f5b700" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />` : ""}
            ${stonesSvg}
          </svg>
          ${tokensHtml.join("")}
          <div class="sq-map-hud">
            <span class="sq-hud-place">📍 ${escHtml(landmarkName)}</span>
            <span class="sq-hud-sep">·</span>
            <span>Step ${activeStats.step}/10</span>
          </div>
        </div>
      </div>
    `;
  }

  _renderTasksCard(activePlayer, activeStats) {
    const todoPts = this._getTodoPointsValue();
    const items = activeStats.todoList;
    const chores = this._hass?.states["input_select.game_chore"]?.attributes?.options || [];
    const selectedChore = this._hass?.states["input_select.game_chore"]?.state || chores[0] || "";

    const tasksHtml =
      items.length > 0
        ? items
            .map((it, idx) => {
              const done = it.status === "completed";
              return `
                <button class="sq-task-row ${done ? "is-done" : ""}" data-action="toggle-task" data-idx="${idx}">
                  <span class="sq-checkbox">${done ? "✓" : ""}</span>
                  <span class="sq-task-text">${escHtml(it.summary)}</span>
                  <span class="sq-task-pts">${done ? "Earned" : `+${todoPts} ★`}</span>
                </button>
              `;
            })
            .join("")
        : `<div class="sq-empty-note">No tasks found on <code>${escHtml(activePlayer.todo)}</code> yet. Add daily tasks in Home Assistant To-Do or claim a bonus chore below!</div>`;

    const pct = activeStats.totalTasks > 0 ? Math.round((activeStats.doneTasks / activeStats.totalTasks) * 100) : 0;

    return `
      <div class="sq-panel-card sq-tasks-card">
        <div class="sq-panel-head" style="--p-col: var(${activePlayer.colorVar}, ${activePlayer.color});">
          <div class="sq-panel-title">
            <span class="sq-swatch"></span>
            <span>${escHtml(activePlayer.name)}'s Tasks Today</span>
          </div>
          <span class="sq-count-badge">${activeStats.doneTasks} / ${activeStats.totalTasks} · ${pct}%</span>
        </div>
        <div class="sq-prog-bar"><div class="sq-prog-fill" style="width:${pct}%; background: var(${activePlayer.colorVar}, ${activePlayer.color});"></div></div>
        <div class="sq-task-list">${tasksHtml}</div>
        <div class="sq-bonus-bar">
          <select class="sq-select" data-action="select-chore" aria-label="Bonus chore">
            ${chores.map((c) => `<option value="${escHtml(c)}" ${c === selectedChore ? "selected" : ""}>${escHtml(c)}</option>`).join("")}
          </select>
          <button class="sq-btn-primary" data-action="claim-chore">✅ Bonus</button>
        </div>
      </div>
    `;
  }

  _renderLeaderboardCard() {
    const unlockStreak = this._getUnlockStreak();
    const maxPts = this._getMaxPoints();
    const rows = PLAYERS.map((p) => ({ p, st: this._getPlayerStats(p.key) }))
      .sort((a, b) => b.st.points - a.st.points || b.st.lifetime - a.st.lifetime);

    const rowsHtml = rows
      .map(({ p, st }, idx) => {
        const costume = ITEM_BY_ID[st.equipped.c] || ITEM_BY_ID.c_vil;
        const badges = this._getBadges(st, maxPts, unlockStreak)
          .slice(0, 4)
          .map((b) => b.icon)
          .join("");
        const isSel = p.key === this._selectedPlayer;
        return `
          <button class="sq-lb-row ${isSel ? "is-selected" : ""}" data-action="select-player" data-player="${p.key}">
            <span class="sq-lb-rank">${idx === 0 ? "👑" : idx + 1}</span>
            <img class="sq-lb-ava" src="${escHtml(this._art(`${costume.id}.png`))}" alt="" />
            <span class="sq-lb-info">
              <span class="sq-lb-name" style="color: var(${p.colorVar}, ${p.color});">${escHtml(p.name)}</span>
              <span class="sq-lb-sub">Lv ${st.level} · 🔥${st.streak}d · ${st.doneTasks}/${st.totalTasks} today ${badges}</span>
            </span>
            <span class="sq-lb-pts">★ ${st.points}</span>
          </button>
        `;
      })
      .join("");

    return `
      <div class="sq-panel-card sq-lb-card">
        <div class="sq-panel-head">
          <div class="sq-panel-title">🏆 Family Leaderboard</div>
          <span class="sq-count-badge">7 Questers</span>
        </div>
        <div class="sq-lb-list">${rowsHtml}</div>
      </div>
    `;
  }

  _renderQuestTab(activePlayer, activeStats) {
    const mode = this._config.mode || "landscape";
    const mapHtml = this._renderQuestMap(activePlayer, activeStats);
    const tasksHtml = this._renderTasksCard(activePlayer, activeStats);
    const lbHtml = this._renderLeaderboardCard();

    if (mode === "portrait-half") {
      return `
        <div class="sq-quest-grid is-half">
          <div class="sq-quest-left">${mapHtml}</div>
          <div class="sq-quest-right">
            <div class="sq-subswitch">
              <button class="sq-subbtn ${this._questPanel === "tasks" ? "is-active" : ""}" data-action="set-qpanel" data-qpanel="tasks">✅ Today's Tasks</button>
              <button class="sq-subbtn ${this._questPanel === "leaderboard" ? "is-active" : ""}" data-action="set-qpanel" data-qpanel="leaderboard">🏆 Leaderboard</button>
            </div>
            ${this._questPanel === "tasks" ? tasksHtml : lbHtml}
          </div>
        </div>
      `;
    }

    if (mode === "portrait") {
      return `
        <div class="sq-quest-grid is-portrait">
          <div class="sq-quest-top">${mapHtml}</div>
          <div class="sq-quest-bottom">
            ${tasksHtml}
            ${lbHtml}
          </div>
        </div>
      `;
    }

    // Landscape
    return `
      <div class="sq-quest-grid is-landscape">
        <div class="sq-quest-left">${mapHtml}</div>
        <div class="sq-quest-right">
          ${tasksHtml}
          ${lbHtml}
        </div>
      </div>
    `;
  }

  _renderHeroTab(activePlayer, activeStats, unlockStreak) {
    const maxPts = this._getMaxPoints();
    const badges = this._getBadges(activeStats, maxPts, unlockStreak);
    const slotGroups = {
      c: { title: "Costumes", items: COSTUMES },
      h: { title: "Hats & Crowns", items: HATS },
      g: { title: "Chore Gear", items: GEAR },
      p: { title: "Companions", items: COMPANIONS },
    };
    const curGroup = slotGroups[this._heroSlot] || slotGroups.c;
    const equippedId = activeStats.equipped[this._heroSlot] || "";

    const cardsHtml = curGroup.items
      .map((it) => {
        const owned = activeStats.owned.has(it.id);
        const isEq = equippedId === it.id;
        return `
          <div class="sq-item-card ${isEq ? "is-equipped" : ""} ${!owned ? "is-locked" : ""}">
            <div class="sq-item-thumb">
              <img src="${escHtml(this._art(`${it.id}.png`))}" alt="${escHtml(it.name)}" />
            </div>
            <div class="sq-item-name">${escHtml(it.name)}</div>
            ${
              owned
                ? `<button class="sq-btn-sm ${isEq ? "is-active" : ""}" data-action="equip" data-slot="${it.slot}" data-id="${isEq && it.slot !== "c" ? "" : it.id}">
                    ${isEq ? (it.slot === "c" ? "Equipped" : "Unequip") : "Equip"}
                   </button>`
                : `<button class="sq-btn-sm is-shop" data-action="goto-shop-item" data-id="${it.id}">
                    🔒 ${it.cost} ★
                   </button>`
            }
          </div>
        `;
      })
      .join("");

    return `
      <div class="sq-split-grid">
        <div class="sq-stage-panel">
          ${this._renderPaperDoll(activeStats.equipped, "lg", `var(${activePlayer.colorVar}, ${activePlayer.color})`)}
          <div class="sq-hero-stats">
            <div class="sq-hero-name" style="color: var(${activePlayer.colorVar}, ${activePlayer.color});">${escHtml(activePlayer.name)} · Level ${activeStats.level}</div>
            <div class="sq-xp-row">
              <span>XP to Lv ${activeStats.level + 1}</span>
              <span>${activeStats.xpPct} / 100 ★</span>
            </div>
            <div class="sq-prog-bar"><div class="sq-prog-fill" style="width:${activeStats.xpPct}%; background: #f5b700;"></div></div>
            <div class="sq-streak-line">
              <span>🔥 Current Streak: <strong>${activeStats.streak}d</strong></span>
              <span>🏅 Best Streak: <strong>${activeStats.bestStreak}d</strong></span>
            </div>
            <div class="sq-badge-row">
              ${badges.length ? badges.map((b) => `<span class="sq-badge-chip">${b.icon} ${escHtml(b.label)}</span>`).join("") : `<span class="sq-empty-note">Complete today's first task to earn 🌱 First Quest!</span>`}
            </div>
          </div>
        </div>
        <div class="sq-wardrobe-panel">
          <div class="sq-subswitch">
            <button class="sq-subbtn ${this._heroSlot === "c" ? "is-active" : ""}" data-action="set-hslot" data-slot="c">👕 Costumes</button>
            <button class="sq-subbtn ${this._heroSlot === "h" ? "is-active" : ""}" data-action="set-hslot" data-slot="h">🎩 Hats</button>
            <button class="sq-subbtn ${this._heroSlot === "g" ? "is-active" : ""}" data-action="set-hslot" data-slot="g">🧹 Gear</button>
            <button class="sq-subbtn ${this._heroSlot === "p" ? "is-active" : ""}" data-action="set-hslot" data-slot="p">🐾 Pets</button>
          </div>
          <div class="sq-item-grid">${cardsHtml}</div>
        </div>
      </div>
    `;
  }

  _renderShopTab(activePlayer, activeStats, unlockStreak) {
    const catItems =
      this._shopCat === "costumes"
        ? COSTUMES
        : this._shopCat === "accessories"
        ? [...HATS, ...GEAR, ...COMPANIONS]
        : this._shopCat === "decor"
        ? DECOR
        : [];

    // Live Try-On state
    let previewItem = ITEM_BY_ID[this._previewItemId] || null;
    if (!previewItem && catItems.length > 0) {
      previewItem = catItems.find((i) => !activeStats.owned.has(i.id)) || catItems[0];
    }

    const previewEq = { ...activeStats.equipped };
    if (previewItem && ["c", "h", "g", "p"].includes(previewItem.slot)) {
      previewEq[previewItem.slot] = previewItem.id;
    }

    const isDecorPreview = previewItem && previewItem.slot === "d";
    const cottageUnlocked = activeStats.bestStreak >= unlockStreak;

    let previewStageHtml = "";
    if (this._shopCat === "rewards") {
      previewStageHtml = `
        <div class="sq-reward-hero">
          <div class="sq-reward-emblem">🎁</div>
          <h3>Family Reward Shop</h3>
          <p>Spend <strong>${escHtml(activePlayer.name)}</strong>'s ★ points on real-world family treats & perks!</p>
          <div class="sq-shop-bal">Balance: <strong>★ ${activeStats.points}</strong></div>
        </div>
      `;
    } else if (previewItem) {
      const owned = activeStats.owned.has(previewItem.id);
      const canAfford = activeStats.points >= previewItem.cost;
      const isEq = ["c", "h", "g", "p"].includes(previewItem.slot) && activeStats.equipped[previewItem.slot] === previewItem.id;
      let actionBtn = "";
      if (!owned) {
        actionBtn = `<button class="sq-btn-primary ${!canAfford ? "is-disabled" : ""}" data-action="buy-item" data-id="${previewItem.id}">Buy for ${previewItem.cost} ★</button>`;
      } else if (isDecorPreview) {
        actionBtn = `<button class="sq-btn-primary" data-action="set-tab" data-tab="cottage">${cottageUnlocked ? "🏡 Place in Cottage" : `🔒 Unlocks at ${unlockStreak}d Streak`}</button>`;
      } else {
        actionBtn = `<button class="sq-btn-primary" data-action="equip" data-slot="${previewItem.slot}" data-id="${isEq && previewItem.slot !== "c" ? "" : previewItem.id}">${isEq ? "✓ Equipped" : "Equip Now"}</button>`;
      }

      previewStageHtml = `
        <div class="sq-tryon-box">
          <div class="sq-tryon-label">${isDecorPreview ? "Cottage Decor Preview" : "Live Hero Try-On"}</div>
          ${
            isDecorPreview
              ? `<div class="sq-decor-preview"><img src="${escHtml(this._art(`${previewItem.id}.png`))}" alt="${escHtml(previewItem.name)}" /></div>`
              : this._renderPaperDoll(previewEq, "md", `var(${activePlayer.colorVar}, ${activePlayer.color})`)
          }
          <div class="sq-tryon-info">
            <div class="sq-tryon-title">${escHtml(previewItem.name)}</div>
            <div class="sq-tryon-desc">${escHtml(previewItem.desc)}</div>
            <div class="sq-tryon-actions">
              <span class="sq-shop-bal">★ ${activeStats.points}</span>
              ${actionBtn}
            </div>
          </div>
        </div>
      `;
    }

    let gridHtml = "";
    if (this._shopCat === "rewards") {
      const rewards = this._hass?.states["input_select.game_reward"]?.attributes?.options || [];
      gridHtml = `
        <div class="sq-rewards-list">
          ${rewards
            .map((rLabel) => {
              const parsed = parseItemCostLabel(rLabel);
              const valid = parsed.cost > 0;
              const afford = activeStats.points >= parsed.cost;
              return `
                <div class="sq-reward-row">
                  <div class="sq-reward-info">
                    <div class="sq-reward-name">🎁 ${escHtml(parsed.name)}</div>
                    <div class="sq-reward-cost">${valid ? `${parsed.cost} ★` : "Parent setup needed"}</div>
                  </div>
                  ${
                    valid
                      ? `<button class="sq-btn-primary ${!afford ? "is-disabled" : ""}" data-action="redeem-reward" data-reward="${escHtml(rLabel)}">Redeem</button>`
                      : ""
                  }
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    } else {
      gridHtml = `
        <div class="sq-item-grid">
          ${catItems
            .map((it) => {
              const owned = activeStats.owned.has(it.id);
              const isPrev = previewItem && previewItem.id === it.id;
              const afford = activeStats.points >= it.cost;
              const slotTag = it.slot === "h" ? "Hat" : it.slot === "g" ? "Gear" : it.slot === "p" ? "Pet" : "";
              return `
                <div class="sq-item-card ${isPrev ? "is-previewing" : ""} ${owned ? "is-owned" : ""}"
                     data-action="preview-item" data-id="${it.id}">
                  ${slotTag ? `<span class="sq-slot-tag">${slotTag}</span>` : ""}
                  <div class="sq-item-thumb">
                    <img src="${escHtml(this._art(`${it.id}.png`))}" alt="${escHtml(it.name)}" />
                  </div>
                  <div class="sq-item-name">${escHtml(it.name)}</div>
                  ${
                    owned
                      ? `<span class="sq-owned-pill">✓ Owned</span>`
                      : `<button class="sq-btn-sm ${afford ? "is-buy" : "is-cant"}" data-action="buy-item" data-id="${it.id}">${it.cost} ★</button>`
                  }
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    }

    return `
      <div class="sq-split-grid sq-shop-grid">
        <div class="sq-stage-panel sq-shop-preview">${previewStageHtml}</div>
        <div class="sq-wardrobe-panel">
          <div class="sq-subswitch">
            <button class="sq-subbtn ${this._shopCat === "costumes" ? "is-active" : ""}" data-action="set-shopcat" data-cat="costumes">👕 Costumes</button>
            <button class="sq-subbtn ${this._shopCat === "accessories" ? "is-active" : ""}" data-action="set-shopcat" data-cat="accessories">🎩 Accessories</button>
            <button class="sq-subbtn ${this._shopCat === "decor" ? "is-active" : ""}" data-action="set-shopcat" data-cat="decor">🛋️ Decor</button>
            <button class="sq-subbtn ${this._shopCat === "rewards" ? "is-active" : ""}" data-action="set-shopcat" data-cat="rewards">🎁 Rewards</button>
          </div>
          ${this._shopCat === "decor" && !cottageUnlocked ? `<div class="sq-cottage-banner">🔒 ${escHtml(activePlayer.name)}'s Cottage unlocks at a <strong>${unlockStreak}-day</strong> best streak (currently ${activeStats.bestStreak}d) — items bought now stay saved!</div>` : ""}
          ${gridHtml}
        </div>
      </div>
    `;
  }

  _renderCottageTab(activePlayer, activeStats, unlockStreak) {
    const unlocked = activeStats.bestStreak >= unlockStreak;
    if (!unlocked) {
      const steps = Array.from({ length: unlockStreak }, (_, i) => i + 1);
      const stones = steps
        .map(
          (day) => `
          <div class="sq-streak-stone ${activeStats.bestStreak >= day ? "is-lit" : ""}">
            <span>${activeStats.bestStreak >= day ? "🔥" : day}</span>
          </div>
        `
        )
        .join("");

      return `
        <div class="sq-cottage-locked-wrap">
          <div class="sq-cottage-stage">
            <img class="sq-cottage-bg" src="${escHtml(this._art("cottage-locked.jpg"))}" alt="Storybook Cottage Exterior" />
            <div class="sq-locked-overlay">
              <div class="sq-locked-card">
                <div class="sq-locked-title">🔒 ${escHtml(activePlayer.name)}'s Cozy Cottage</div>
                <p>Reach a <strong>${unlockStreak}-day best streak</strong> to unlock the cottage key and decorate inside!</p>
                <div class="sq-streak-meter">${stones}</div>
                <div class="sq-streak-progress-text">Best Streak: <strong>${activeStats.bestStreak} / ${unlockStreak} days</strong> (Current: ${activeStats.streak}d)</div>
                <div class="sq-tier-pills">
                  <span>🏡 ${unlockStreak}d: 6 Decor Slots</span>
                  <span>🏮 14d: 10 Slots + Evening Glow</span>
                  <span>👑 30d: Unlimited</span>
                </div>
                <button class="sq-btn-primary" data-action="goto-decor-shop">🛍️ Preview Cottage Decor</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    const limit = this._getSlotLimit(activeStats.bestStreak, unlockStreak);
    const placed = activeStats.room.placed;
    const placedIds = new Set(placed.map((p) => p.id));
    const ownedDecor = DECOR.filter((d) => activeStats.owned.has(d.id));

    // Render placed decor sorted by z-depth
    const sortedPlaced = [...placed].sort((a, b) => (ITEM_BY_ID[a.id]?.z || 3) - (ITEM_BY_ID[b.id]?.z || 3));
    const decorEls = sortedPlaced
      .map((p) => {
        const def = ITEM_BY_ID[p.id];
        if (!def) return "";
        const isDragging = this._drag && this._drag.id === p.id;
        return `
          <div class="sq-room-item ${isDragging ? "is-dragging" : ""}"
               data-drag-id="${p.id}"
               style="left:${p.x}%; top:${p.y}%; width:${def.w}%; z-index:${def.z};"
               title="Drag to move ${escHtml(def.name)}">
            <img src="${escHtml(this._art(`${def.id}.png`))}" alt="${escHtml(def.name)}" draggable="false" />
          </div>
        `;
      })
      .join("");

    // Dressed hero standing inside the cottage
    const costume = ITEM_BY_ID[activeStats.equipped.c] || ITEM_BY_ID.c_vil;
    const hat = activeStats.equipped.h ? ITEM_BY_ID[activeStats.equipped.h] : null;
    const pet = activeStats.equipped.p ? ITEM_BY_ID[activeStats.equipped.p] : null;

    const trayHtml =
      ownedDecor.length > 0
        ? ownedDecor
            .map((d) => {
              const on = placedIds.has(d.id);
              return `
                <button class="sq-tray-item ${on ? "is-placed" : ""}" data-action="toggle-room-item" data-id="${d.id}">
                  <img src="${escHtml(this._art(`${d.id}.png`))}" alt="${escHtml(d.name)}" />
                  <span>${escHtml(d.name)}</span>
                  <em>${on ? "Remove" : "Place"}</em>
                </button>
              `;
            })
            .join("")
        : `<div class="sq-empty-note">You haven't bought any cottage decorations yet — visit the <strong>Shop → Decor</strong> tab!</div>`;

    return `
      <div class="sq-cottage-unlocked-grid">
        <div class="sq-cottage-stage-col">
          <div class="sq-cottage-stage ${activeStats.room.lanternGlow ? "is-evening" : ""}" data-room-stage>
            <img class="sq-cottage-bg" src="${escHtml(this._art("cottage-room.jpg"))}" alt="Cozy Cottage Interior" draggable="false" />
            ${activeStats.room.lanternGlow ? `<div class="sq-evening-glow"></div>` : ""}
            ${decorEls}
            <div class="sq-room-hero" style="left:52%; top:73%; z-index:4;">
              ${pet ? `<img class="sq-room-pet" src="${escHtml(this._art(`${pet.id}.png`))}" alt="" draggable="false" />` : ""}
              <img class="sq-room-body" src="${escHtml(this._art(`${costume.id}.png`))}" alt="${escHtml(activePlayer.name)}" draggable="false" />
              ${hat ? `<img class="sq-room-hat" style="top:${costume.hatTop}%; left:${costume.hatLeft}%; width:${costume.hatWidth}%;" src="${escHtml(this._art(`${hat.id}.png`))}" alt="" draggable="false" />` : ""}
            </div>
            <div class="sq-room-hint">✋ Drag furniture anywhere to arrange · ${placed.length}/${limit >= 99 ? "∞" : limit} placed</div>
          </div>
        </div>
        <div class="sq-cottage-tray-col">
          <div class="sq-panel-head">
            <div class="sq-panel-title">🏡 ${escHtml(activePlayer.name)}'s Decor</div>
            <div class="sq-tray-actions">
              ${activeStats.bestStreak >= 14 ? `<button class="sq-btn-sm ${activeStats.room.lanternGlow ? "is-active" : ""}" data-action="toggle-glow">🏮 Glow</button>` : ""}
              <button class="sq-btn-sm" data-action="auto-tidy">✨ Auto-Tidy</button>
              <button class="sq-btn-sm is-shop" data-action="goto-decor-shop">+ Shop</button>
            </div>
          </div>
          <div class="sq-tray-grid">${trayHtml}</div>
        </div>
      </div>
    `;
  }

  _render() {
    this._rendered = true;
    const mode = this._config.mode || "landscape";
    const activePlayer = PLAYERS.find((p) => p.key === this._selectedPlayer) || PLAYERS[0];
    const activeStats = this._getPlayerStats(activePlayer.key);
    const unlockStreak = this._getUnlockStreak();
    const heightStyle = this._config.card_height ? `height: ${escHtml(this._config.card_height)};` : "";

    let bodyHtml = "";
    if (this._tab === "quest") bodyHtml = this._renderQuestTab(activePlayer, activeStats);
    else if (this._tab === "hero") bodyHtml = this._renderHeroTab(activePlayer, activeStats, unlockStreak);
    else if (this._tab === "shop") bodyHtml = this._renderShopTab(activePlayer, activeStats, unlockStreak);
    else bodyHtml = this._renderCottageTab(activePlayer, activeStats, unlockStreak);

    this.shadowRoot.innerHTML = `
      <style>${STYLES}</style>
      <ha-card class="sq-card">
        <div class="sq-root" data-mode="${escHtml(mode)}" style="${heightStyle}">
          ${this._renderTopBar(activePlayer, activeStats, unlockStreak)}
          <main class="sq-main">${bodyHtml}</main>
          <div class="sq-toast-slot"></div>
        </div>
      </ha-card>
    `;

    this._renderToastOnly();
    this._bindEvents();
  }

  _bindEvents() {
    const root = this.shadowRoot;
    if (!root) return;

    root.querySelectorAll("[data-action]").forEach((el) => {
      const action = el.getAttribute("data-action");
      if (action === "select-chore") {
        el.addEventListener("change", (e) => {
          if (this._hass) {
            this._hass.callService("input_select", "select_option", {
              entity_id: "input_select.game_chore",
              option: e.target.value,
            });
          }
        });
        return;
      }

      el.addEventListener("click", (e) => {
        e.stopPropagation();
        if (action === "select-player") {
          this._selectPlayer(el.getAttribute("data-player"));
        } else if (action === "set-tab") {
          this._tab = el.getAttribute("data-tab");
          this._render();
        } else if (action === "set-qpanel") {
          this._questPanel = el.getAttribute("data-qpanel");
          this._render();
        } else if (action === "set-hslot") {
          this._heroSlot = el.getAttribute("data-slot");
          this._render();
        } else if (action === "set-shopcat") {
          this._shopCat = el.getAttribute("data-cat");
          this._previewItemId = "";
          this._render();
        } else if (action === "preview-item") {
          this._previewItemId = el.getAttribute("data-id");
          this._render();
        } else if (action === "goto-shop-item") {
          const id = el.getAttribute("data-id");
          this._tab = "shop";
          this._shopCat = id.startsWith("c_") ? "costumes" : id.startsWith("d_") ? "decor" : "accessories";
          this._previewItemId = id;
          this._render();
        } else if (action === "goto-decor-shop") {
          this._tab = "shop";
          this._shopCat = "decor";
          this._previewItemId = "";
          this._render();
        } else if (action === "toggle-task") {
          this._toggleTask(Number(el.getAttribute("data-idx")));
        } else if (action === "claim-chore") {
          const sel = root.querySelector('select[data-action="select-chore"]');
          const label = sel ? sel.value : this._hass?.states["input_select.game_chore"]?.state;
          this._claimBonusChore(label);
        } else if (action === "buy-item") {
          const item = ITEM_BY_ID[el.getAttribute("data-id")];
          if (item) this._buyItem(item);
        } else if (action === "equip") {
          this._equipItem(el.getAttribute("data-slot"), el.getAttribute("data-id"));
        } else if (action === "redeem-reward") {
          this._redeemReward(el.getAttribute("data-reward"));
        } else if (action === "toggle-room-item") {
          this._toggleDecorInRoom(el.getAttribute("data-id"));
        } else if (action === "auto-tidy") {
          this._autoTidyRoom();
        } else if (action === "toggle-glow") {
          this._toggleLanternGlow();
        } else if (action === "nav") {
          this._navigateTo(el.getAttribute("data-target"));
        }
      });
    });

    // Pointer-Event drag-and-drop inside Cottage Stage (window listeners work reliably across Shadow DOM & touch/mouse)
    const stage = root.querySelector("[data-room-stage]");
    if (stage) {
      const onPointerMove = (e) => {
        if (!this._drag) return;
        const dxPct = ((e.clientX - this._drag.startX) / this._drag.rect.width) * 100;
        const dyPct = ((e.clientY - this._drag.startY) / this._drag.rect.height) * 100;
        const nx = Math.max(8, Math.min(92, this._drag.origX + dxPct));
        const ny = Math.max(10, Math.min(92, this._drag.origY + dyPct));
        this._drag.node.style.left = `${nx.toFixed(2)}%`;
        this._drag.node.style.top = `${ny.toFixed(2)}%`;
        const item = this._drag.placed.find((p) => p.id === this._drag.id);
        if (item) {
          item.x = nx;
          item.y = ny;
        }
      };

      const onPointerEnd = async () => {
        if (!this._drag) return;
        const d = this._drag;
        this._drag = null;
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerEnd);
        window.removeEventListener("pointercancel", onPointerEnd);
        d.node.classList.remove("is-dragging");
        const pObj = PLAYERS.find((p) => p.key === this._selectedPlayer);
        if (pObj) {
          await this._saveRoomLayout(pObj, d.placed, d.lanternGlow);
        }
      };

      stage.querySelectorAll("[data-drag-id]").forEach((node) => {
        node.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const id = node.getAttribute("data-drag-id");
          const rect = stage.getBoundingClientRect();
          const stats = this._getPlayerStats(this._selectedPlayer);
          const placed = stats.room.placed.map((p) => ({ ...p }));
          const target = placed.find((p) => p.id === id);
          if (!target) return;

          node.classList.add("is-dragging");
          this._drag = {
            id,
            rect,
            placed,
            lanternGlow: stats.room.lanternGlow,
            node,
            startX: e.clientX,
            startY: e.clientY,
            origX: target.x,
            origY: target.y,
          };
          window.addEventListener("pointermove", onPointerMove);
          window.addEventListener("pointerup", onPointerEnd);
          window.addEventListener("pointercancel", onPointerEnd);
        });
      });
    }
  }
}

const STYLES = `
  :host {
    display: block;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    font-family: var(--primary-font-family, 'Ovo', Georgia, serif);
    color: #2a2420;
    --ink: #2a2420;
    --parchment: #f6ebd4;
    --parchment-deep: #ead2aa;
    --gold: #f5b700;
    --emerald: #2d8a68;
    --crimson: #c94032;
  }

  * {
    box-sizing: border-box;
  }

  ha-card.sq-card {
    background: rgba(250, 243, 229, 0.88);
    border: 2px solid var(--ink);
    border-radius: 22px;
    box-shadow: 0 6px 20px rgba(42, 36, 32, 0.12);
    overflow: hidden;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .sq-root {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    min-height: 0;
    position: relative;
    padding: 10px 14px 12px;
    gap: 8px;
    background: radial-gradient(circle at top left, rgba(246, 235, 212, 0.9), rgba(234, 210, 170, 0.45));
  }

  .sq-root[data-mode="landscape"] {
    height: calc(100dvh - var(--header-height, 56px) - 20px);
    max-height: calc(100dvh - var(--header-height, 56px) - 20px);
    padding: 12px 16px;
    gap: 10px;
  }

  .sq-root[data-mode="portrait"] {
    height: calc(100dvh - var(--header-height, 56px) - 20px);
    max-height: calc(100dvh - var(--header-height, 56px) - 20px);
    padding: 12px 14px;
    gap: 10px;
  }

  .sq-root[data-mode="portrait-half"] {
    padding: 8px 10px 10px;
    gap: 6px;
  }

  /* --- Header --- */
  .sq-header {
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 0 0 auto;
  }

  .sq-header-row1 {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .sq-brand {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 1.25em;
    font-weight: 700;
    letter-spacing: 0.01em;
    padding-right: 4px;
  }

  .sq-brand-star {
    color: var(--crimson);
    font-size: 1.1em;
  }

  .sq-roster {
    display: flex;
    align-items: center;
    gap: 5px;
    flex: 1 1 auto;
    min-width: 0;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .sq-roster::-webkit-scrollbar { display: none; }

  .sq-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 9px;
    border-radius: 999px;
    border: 2px solid var(--ink);
    background: rgba(255, 255, 255, 0.78);
    font-family: inherit;
    font-size: 0.9em;
    font-weight: 600;
    color: var(--ink);
    cursor: pointer;
    white-space: nowrap;
    transition: transform 0.12s ease, background 0.12s ease;
  }
  .sq-pill:hover { transform: translateY(-1px); }
  .sq-pill.is-active {
    background: var(--p-col);
    box-shadow: 0 2px 0 var(--ink);
  }
  .sq-pill-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--p-col);
    border: 1.5px solid var(--ink);
    flex: 0 0 auto;
  }
  .sq-pill.is-active .sq-pill-dot {
    background: #fff;
  }
  .sq-pill-prog {
    font-size: 0.82em;
    opacity: 0.82;
    background: rgba(255, 255, 255, 0.65);
    padding: 1px 5px;
    border-radius: 999px;
  }

  .sq-header-right {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
  }

  .sq-balance-pill {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: var(--gold);
    color: var(--ink);
    border: 2px solid var(--ink);
    border-radius: 999px;
    padding: 4px 10px;
    font-weight: 700;
    font-size: 0.95em;
  }

  .sq-meta-pill {
    background: rgba(255, 255, 255, 0.75);
    border: 1.5px solid var(--ink);
    border-radius: 999px;
    padding: 4px 10px;
    font-size: 0.85em;
    font-weight: 600;
    white-space: nowrap;
  }

  .sq-nav-group {
    display: flex;
    gap: 5px;
  }

  .sq-nav-btn {
    background: #393745;
    color: #fffaf0;
    border: 2px solid var(--ink);
    border-radius: 999px;
    padding: 4px 10px;
    font-family: inherit;
    font-size: 0.84em;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
  }
  .sq-nav-btn:hover { background: #4d4a5c; }

  .sq-header-row2 {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .sq-tabs {
    display: flex;
    gap: 6px;
  }

  .sq-tab {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 6px 14px;
    border-radius: 12px;
    border: 2px solid var(--ink);
    background: rgba(255, 255, 255, 0.7);
    font-family: inherit;
    font-size: 0.95em;
    font-weight: 700;
    color: var(--ink);
    cursor: pointer;
  }
  .sq-tab.is-active {
    background: var(--gold);
    box-shadow: 0 2px 0 var(--ink);
  }

  .sq-active-summary {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.88em;
    background: rgba(255, 255, 255, 0.68);
    border: 1.5px solid rgba(42, 36, 32, 0.45);
    border-radius: 999px;
    padding: 3px 12px;
  }
  .sq-sum-badge {
    background: var(--p-col);
    border: 1.5px solid var(--ink);
    border-radius: 999px;
    padding: 1px 8px;
    font-weight: 700;
  }

  /* Tight / Half-screen adjustments */
  .sq-root[data-mode="portrait-half"] .sq-brand { display: none; }
  .sq-root[data-mode="portrait-half"] .sq-meta-pill { display: none; }
  .sq-root[data-mode="portrait-half"] .sq-active-summary { font-size: 0.8em; padding: 2px 8px; }
  .sq-root[data-mode="portrait-half"] .sq-tab { padding: 4px 10px; font-size: 0.88em; }
  .sq-root[data-mode="portrait-half"] .sq-pill { padding: 3px 7px; font-size: 0.82em; }
  .sq-root[data-tight] .sq-active-summary { display: none; }

  /* --- Main Body --- */
  .sq-main {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  /* --- Quest Layouts --- */
  .sq-quest-grid {
    flex: 1 1 auto;
    min-height: 0;
    display: grid;
    gap: 10px;
  }
  .sq-quest-grid.is-landscape {
    grid-template-columns: minmax(0, 1.52fr) minmax(320px, 0.98fr);
    align-items: stretch;
  }
  .sq-quest-grid.is-half {
    grid-template-columns: minmax(0, 1.45fr) minmax(270px, 1fr);
    align-items: stretch;
  }
  .sq-quest-grid.is-portrait {
    grid-template-rows: auto minmax(0, 1fr);
  }

  .sq-quest-left, .sq-quest-right {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 0;
  }

  .sq-quest-bottom {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 10px;
    min-height: 0;
  }

  /* --- Map Stage --- */
  .sq-map-wrap {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .sq-map-stage {
    position: relative;
    width: 100%;
    max-height: 100%;
    border-radius: 16px;
    border: 2.5px solid var(--ink);
    overflow: hidden;
    background: var(--parchment-deep);
    box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.35);
  }
  .sq-map-stage.is-landscape {
    aspect-ratio: 16 / 9;
    max-width: 100%;
  }
  .sq-map-stage.is-portrait {
    aspect-ratio: 3 / 4;
    width: auto;
    height: 100%;
    max-height: 54dvh;
    max-width: 100%;
    margin: 0 auto;
  }

  .sq-map-bg {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: fill;
    user-select: none;
  }

  .sq-map-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .sq-map-token {
    position: absolute;
    transform: translate(-50%, -62%);
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    z-index: 3;
    transition: left 0.45s cubic-bezier(.22, 1, .36, 1), top 0.45s cubic-bezier(.22, 1, .36, 1), transform 0.15s ease;
  }
  .sq-map-token.is-selected {
    z-index: 6;
    transform: translate(-50%, -66%) scale(1.14);
  }

  .sq-token-ring {
    position: relative;
    width: clamp(32px, 3.6vw, 48px);
    height: clamp(32px, 3.6vw, 48px);
    border-radius: 50%;
    background: var(--p-col);
    border: 2.5px solid var(--ink);
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.32);
    overflow: hidden;
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }
  .sq-map-token.is-selected .sq-token-ring {
    box-shadow: 0 0 0 3px var(--gold), 0 4px 10px rgba(0, 0, 0, 0.4);
  }
  .sq-root[data-mode="portrait-half"] .sq-token-ring {
    width: 30px;
    height: 30px;
  }

  .sq-token-img {
    width: 105%;
    height: 125%;
    object-fit: contain;
    object-position: center top;
  }
  .sq-token-hat {
    position: absolute;
    top: -3px;
    left: 50%;
    transform: translateX(-50%);
    width: 68%;
    pointer-events: none;
  }

  .sq-token-tag {
    margin-top: 1px;
    background: rgba(255, 250, 240, 0.94);
    border: 1.5px solid var(--ink);
    border-radius: 6px;
    padding: 0 4px;
    font-size: 0.66em;
    font-weight: 700;
    color: var(--ink);
    line-height: 1.2;
  }
  .sq-map-token.is-selected .sq-token-tag {
    background: var(--gold);
  }

  .sq-map-hud {
    position: absolute;
    left: 10px;
    top: 10px;
    background: rgba(250, 243, 229, 0.92);
    border: 2px solid var(--ink);
    border-radius: 999px;
    padding: 3px 10px;
    font-size: 0.8em;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 5px;
    z-index: 4;
  }

  /* --- Panel Cards (Tasks, Leaderboard, Wardrobe, Tray) --- */
  .sq-panel-card {
    background: rgba(255, 255, 255, 0.78);
    border: 2px solid var(--ink);
    border-radius: 16px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 7px;
    min-height: 0;
  }
  .sq-tasks-card { flex: 1.25 1 0; }
  .sq-lb-card { flex: 1 1 0; }

  .sq-panel-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    flex: 0 0 auto;
  }
  .sq-panel-title {
    display: flex;
    align-items: center;
    gap: 7px;
    font-weight: 700;
    font-size: 1.02em;
  }
  .sq-swatch {
    width: 14px;
    height: 14px;
    border-radius: 4px;
    background: var(--p-col);
    border: 1.5px solid var(--ink);
  }
  .sq-count-badge {
    font-size: 0.82em;
    font-weight: 700;
    background: var(--parchment);
    border: 1.5px solid var(--ink);
    border-radius: 999px;
    padding: 2px 8px;
  }

  .sq-prog-bar {
    height: 8px;
    border-radius: 999px;
    background: rgba(42, 36, 32, 0.12);
    border: 1px solid var(--ink);
    overflow: hidden;
    flex: 0 0 auto;
  }
  .sq-prog-fill {
    height: 100%;
    transition: width 0.3s ease;
  }

  .sq-task-list, .sq-lb-list {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding-right: 2px;
  }

  .sq-task-row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 9px;
    border-radius: 10px;
    border: 1.5px solid rgba(42, 36, 32, 0.45);
    background: #fffdf8;
    font-family: inherit;
    font-size: 0.92em;
    text-align: left;
    cursor: pointer;
    color: var(--ink);
  }
  .sq-task-row:hover { background: #fff6dc; }
  .sq-task-row.is-done {
    background: rgba(45, 138, 104, 0.12);
    border-color: var(--emerald);
  }
  .sq-task-row.is-done .sq-task-text {
    text-decoration: line-through;
    opacity: 0.65;
  }

  .sq-checkbox {
    width: 22px;
    height: 22px;
    border-radius: 6px;
    border: 2px solid var(--ink);
    background: #fff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    flex: 0 0 auto;
  }
  .sq-task-row.is-done .sq-checkbox {
    background: var(--emerald);
    color: #fff;
  }
  .sq-task-text {
    flex: 1 1 auto;
    line-height: 1.2;
  }
  .sq-task-pts {
    font-size: 0.82em;
    font-weight: 700;
    color: #9e6a00;
    white-space: nowrap;
  }
  .sq-task-row.is-done .sq-task-pts {
    color: var(--emerald);
  }

  .sq-bonus-bar {
    display: flex;
    gap: 6px;
    flex: 0 0 auto;
    padding-top: 2px;
  }
  .sq-select {
    flex: 1 1 auto;
    min-width: 0;
    border: 2px solid var(--ink);
    border-radius: 10px;
    padding: 5px 8px;
    font-family: inherit;
    font-size: 0.85em;
    background: #fff;
    color: var(--ink);
  }

  .sq-lb-row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 5px 8px;
    border-radius: 10px;
    border: 1.5px solid rgba(42, 36, 32, 0.35);
    background: #fffdf8;
    font-family: inherit;
    cursor: pointer;
    text-align: left;
    color: var(--ink);
  }
  .sq-lb-row.is-selected {
    border: 2px solid var(--ink);
    background: #fff3cc;
  }
  .sq-lb-rank {
    width: 22px;
    text-align: center;
    font-weight: 700;
  }
  .sq-lb-ava {
    width: 28px;
    height: 36px;
    object-fit: contain;
  }
  .sq-lb-info {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .sq-lb-name {
    font-weight: 700;
    font-size: 0.95em;
    text-shadow: 0 0 1px rgba(42, 36, 32, 0.45);
  }
  .sq-lb-sub {
    font-size: 0.76em;
    opacity: 0.82;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .sq-lb-pts {
    font-weight: 700;
    font-size: 0.95em;
    background: var(--gold);
    border: 1.5px solid var(--ink);
    border-radius: 999px;
    padding: 2px 8px;
    white-space: nowrap;
  }

  /* --- Shared Buttons & Sub-Switches --- */
  .sq-subswitch {
    display: flex;
    gap: 5px;
    flex-wrap: wrap;
    flex: 0 0 auto;
  }
  .sq-subbtn {
    flex: 1 1 auto;
    padding: 5px 8px;
    border-radius: 10px;
    border: 2px solid var(--ink);
    background: rgba(255, 255, 255, 0.72);
    font-family: inherit;
    font-size: 0.84em;
    font-weight: 700;
    color: var(--ink);
    cursor: pointer;
    white-space: nowrap;
  }
  .sq-subbtn.is-active {
    background: var(--gold);
  }

  .sq-btn-primary {
    padding: 6px 12px;
    border-radius: 10px;
    border: 2px solid var(--ink);
    background: var(--gold);
    color: var(--ink);
    font-family: inherit;
    font-weight: 700;
    font-size: 0.88em;
    cursor: pointer;
    white-space: nowrap;
    box-shadow: 0 2px 0 var(--ink);
  }
  .sq-btn-primary:hover { filter: brightness(1.04); }
  .sq-btn-primary.is-disabled {
    opacity: 0.52;
    box-shadow: none;
  }

  .sq-btn-sm {
    padding: 4px 9px;
    border-radius: 8px;
    border: 1.5px solid var(--ink);
    background: #fff;
    color: var(--ink);
    font-family: inherit;
    font-size: 0.8em;
    font-weight: 700;
    cursor: pointer;
  }
  .sq-btn-sm.is-active { background: var(--emerald); color: #fff; }
  .sq-btn-sm.is-buy { background: var(--gold); }
  .sq-btn-sm.is-shop { background: var(--parchment); }
  .sq-btn-sm.is-cant { opacity: 0.55; }

  /* --- Hero & Shop Split Grid --- */
  .sq-split-grid {
    flex: 1 1 auto;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(240px, 0.85fr) minmax(0, 1.45fr);
    gap: 10px;
  }
  .sq-root[data-mode="portrait"] .sq-split-grid {
    grid-template-columns: 1fr;
    grid-template-rows: auto minmax(0, 1fr);
  }
  .sq-root[data-mode="portrait-half"] .sq-split-grid {
    grid-template-columns: minmax(230px, 0.82fr) minmax(0, 1.38fr);
  }

  .sq-stage-panel {
    background: rgba(255, 255, 255, 0.82);
    border: 2px solid var(--ink);
    border-radius: 16px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 0;
  }

  .sq-wardrobe-panel {
    background: rgba(255, 255, 255, 0.78);
    border: 2px solid var(--ink);
    border-radius: 16px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 0;
  }

  /* --- Paper Doll Renderer --- */
  .sq-doll {
    position: relative;
    width: 210px;
    height: 240px;
    flex: 0 0 auto;
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }
  .sq-doll-md { width: 175px; height: 200px; }
  .sq-root[data-mode="portrait-half"] .sq-doll-lg { width: 165px; height: 190px; }
  .sq-root[data-mode="portrait-half"] .sq-doll-md { width: 136px; height: 158px; }

  .sq-doll-aura {
    position: absolute;
    inset: 14px 18px 8px;
    border-radius: 50%;
    background: radial-gradient(circle, var(--player-color) 0%, rgba(255, 255, 255, 0) 72%);
    opacity: 0.45;
  }
  .sq-doll-body {
    position: relative;
    height: 82%;
    width: auto;
    object-fit: contain;
    z-index: 2;
  }
  .sq-doll-hat {
    position: absolute;
    transform: translateX(-50%);
    height: auto;
    max-height: 36%;
    object-fit: contain;
    z-index: 4;
    pointer-events: none;
  }
  .sq-doll-gear {
    position: absolute;
    left: 2%;
    bottom: 16%;
    width: 34%;
    height: 34%;
    object-fit: contain;
    z-index: 3;
    pointer-events: none;
  }
  .sq-doll-pet {
    position: absolute;
    right: 0;
    bottom: 4%;
    width: 36%;
    height: 36%;
    object-fit: contain;
    z-index: 3;
    pointer-events: none;
  }

  .sq-hero-stats {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .sq-hero-name {
    font-size: 1.15em;
    font-weight: 700;
    text-align: center;
    text-shadow: 0 0 1px rgba(42, 36, 32, 0.5);
  }
  .sq-xp-row, .sq-streak-line {
    display: flex;
    justify-content: space-between;
    font-size: 0.84em;
    font-weight: 600;
  }
  .sq-badge-row {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    justify-content: center;
  }
  .sq-badge-chip {
    background: var(--parchment);
    border: 1.5px solid var(--ink);
    border-radius: 999px;
    padding: 2px 8px;
    font-size: 0.78em;
    font-weight: 700;
  }

  /* --- Item Grids (Wardrobe & Shop) --- */
  .sq-item-grid {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
    gap: 8px;
    align-content: start;
    padding: 2px;
  }

  .sq-item-card {
    position: relative;
    background: #fffdf8;
    border: 2px solid rgba(42, 36, 32, 0.45);
    border-radius: 14px;
    padding: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    cursor: pointer;
    text-align: center;
  }
  .sq-item-card.is-previewing,
  .sq-item-card.is-equipped {
    border-color: var(--ink);
    background: #fff6dc;
    box-shadow: 0 2px 0 var(--ink);
  }
  .sq-item-card.is-locked { opacity: 0.88; }

  .sq-slot-tag {
    position: absolute;
    top: 5px;
    right: 6px;
    font-size: 0.68em;
    font-weight: 700;
    background: var(--parchment);
    border: 1px solid var(--ink);
    border-radius: 6px;
    padding: 0 4px;
  }

  .sq-item-thumb {
    width: 78px;
    height: 78px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .sq-root[data-mode="portrait-half"] .sq-item-thumb {
    width: 60px;
    height: 60px;
  }
  .sq-item-thumb img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
  .sq-item-name {
    font-size: 0.84em;
    font-weight: 700;
    line-height: 1.15;
  }
  .sq-owned-pill {
    font-size: 0.76em;
    font-weight: 700;
    color: var(--emerald);
  }

  /* --- Shop Try-on & Rewards --- */
  .sq-tryon-box {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }
  .sq-tryon-label {
    font-size: 0.78em;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #6b5a47;
  }
  .sq-decor-preview {
    width: 160px;
    height: 150px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--parchment);
    border: 2px solid var(--ink);
    border-radius: 14px;
    padding: 10px;
  }
  .sq-decor-preview img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
  .sq-tryon-info {
    width: 100%;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .sq-tryon-title { font-size: 1.08em; font-weight: 700; }
  .sq-tryon-desc { font-size: 0.83em; opacity: 0.82; line-height: 1.25; }
  .sq-tryon-actions {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 4px;
  }
  .sq-shop-bal {
    font-weight: 700;
    background: var(--parchment);
    border: 1.5px solid var(--ink);
    border-radius: 999px;
    padding: 3px 10px;
  }

  .sq-cottage-banner {
    background: #fff4d6;
    border: 1.5px solid var(--ink);
    border-radius: 10px;
    padding: 5px 9px;
    font-size: 0.82em;
    flex: 0 0 auto;
  }

  .sq-rewards-list {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  .sq-reward-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    background: #fffdf8;
    border: 2px solid rgba(42, 36, 32, 0.45);
    border-radius: 12px;
    padding: 8px 12px;
  }
  .sq-reward-name { font-weight: 700; font-size: 0.96em; }
  .sq-reward-cost { font-size: 0.82em; color: #9e6a00; font-weight: 700; }
  .sq-reward-hero { text-align: center; padding: 10px; }
  .sq-reward-emblem { font-size: 2.6em; }

  /* --- Cottage Tab --- */
  .sq-cottage-locked-wrap {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .sq-cottage-unlocked-grid {
    flex: 1 1 auto;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(0, 1.55fr) minmax(250px, 0.85fr);
    gap: 10px;
  }
  .sq-root[data-mode="portrait"] .sq-cottage-unlocked-grid {
    grid-template-columns: 1fr;
    grid-template-rows: auto minmax(0, 1fr);
  }

  .sq-cottage-stage-col {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 0;
  }

  .sq-cottage-stage {
    position: relative;
    width: 100%;
    max-height: 100%;
    aspect-ratio: 16 / 9;
    border-radius: 16px;
    border: 2.5px solid var(--ink);
    overflow: hidden;
    background: var(--parchment-deep);
    touch-action: none;
    user-select: none;
  }

  .sq-cottage-bg {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: fill;
    pointer-events: none;
  }

  .sq-evening-glow {
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 50% 35%, rgba(255, 200, 90, 0.22), rgba(45, 25, 65, 0.34));
    pointer-events: none;
    z-index: 6;
  }

  .sq-locked-overlay {
    position: absolute;
    inset: 0;
    background: rgba(42, 36, 32, 0.42);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 14px;
  }
  .sq-locked-card {
    background: rgba(250, 243, 229, 0.96);
    border: 2.5px solid var(--ink);
    border-radius: 18px;
    padding: 14px 18px;
    max-width: 480px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  }
  .sq-locked-title { font-size: 1.2em; font-weight: 700; }
  .sq-locked-card p { margin: 0; font-size: 0.92em; }

  .sq-streak-meter {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    justify-content: center;
  }
  .sq-streak-stone {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 2px solid var(--ink);
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 0.85em;
  }
  .sq-streak-stone.is-lit { background: var(--gold); }
  .sq-streak-progress-text { font-size: 0.88em; }
  .sq-tier-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    justify-content: center;
    font-size: 0.76em;
    font-weight: 700;
  }
  .sq-tier-pills span {
    background: var(--parchment);
    border: 1px solid var(--ink);
    border-radius: 999px;
    padding: 2px 8px;
  }

  .sq-room-item {
    position: absolute;
    transform: translate(-50%, -50%);
    cursor: grab;
    touch-action: none;
    transition: transform 0.1s ease;
  }
  .sq-room-item:hover { filter: drop-shadow(0 0 4px rgba(245, 183, 0, 0.85)); }
  .sq-room-item.is-dragging {
    cursor: grabbing;
    transform: translate(-50%, -50%) scale(1.08);
    filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.35));
    z-index: 20 !important;
  }
  .sq-room-item img {
    display: block;
    width: 100%;
    height: auto;
    pointer-events: none;
  }

  .sq-room-hero {
    position: absolute;
    transform: translate(-50%, -50%);
    width: 13%;
    aspect-ratio: 320 / 420;
    pointer-events: none;
  }
  .sq-room-body {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .sq-room-hat {
    position: absolute;
    transform: translateX(-50%);
    height: auto;
    object-fit: contain;
  }
  .sq-room-pet {
    position: absolute;
    right: -46%;
    bottom: 2%;
    width: 56%;
    height: auto;
    object-fit: contain;
  }

  .sq-room-hint {
    position: absolute;
    left: 10px;
    bottom: 8px;
    background: rgba(250, 243, 229, 0.9);
    border: 1.5px solid var(--ink);
    border-radius: 999px;
    padding: 2px 10px;
    font-size: 0.76em;
    font-weight: 700;
    z-index: 8;
    pointer-events: none;
  }

  .sq-cottage-tray-col {
    background: rgba(255, 255, 255, 0.8);
    border: 2px solid var(--ink);
    border-radius: 16px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 0;
  }
  .sq-tray-actions {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
  }
  .sq-tray-grid {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 6px;
    align-content: start;
  }
  .sq-tray-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    padding: 6px;
    border-radius: 10px;
    border: 1.5px solid rgba(42, 36, 32, 0.45);
    background: #fffdf8;
    font-family: inherit;
    font-size: 0.78em;
    font-weight: 700;
    cursor: pointer;
    color: var(--ink);
  }
  .sq-tray-item.is-placed {
    border-color: var(--emerald);
    background: rgba(45, 138, 104, 0.14);
  }
  .sq-tray-item img {
    width: 52px;
    height: 52px;
    object-fit: contain;
  }
  .sq-tray-item em {
    font-style: normal;
    font-size: 0.85em;
    opacity: 0.75;
  }

  .sq-empty-note {
    font-size: 0.86em;
    opacity: 0.8;
    padding: 8px;
    text-align: center;
  }

  /* --- Toast --- */
  .sq-toast-slot {
    position: absolute;
    bottom: 14px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 30;
    pointer-events: none;
  }
  .sq-toast {
    padding: 7px 16px;
    border-radius: 999px;
    border: 2px solid var(--ink);
    font-weight: 700;
    font-size: 0.92em;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.24);
    white-space: nowrap;
  }
  .sq-toast-gold { background: var(--gold); color: var(--ink); }
  .sq-toast-emerald { background: var(--emerald); color: #fff; }
  .sq-toast-warn { background: var(--crimson); color: #fff; }
  .sq-toast-muted { background: var(--parchment); color: var(--ink); }
`;

customElements.define("skylight-quest-card", SkylightQuestCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "skylight-quest-card",
  name: "Skylight Family Quest Card",
  description: "Illustrated folk-art Family Quest board, daily task progress, hero studio, shop, and streak-unlocked cottage decorator.",
});
