# Expansion Plan – Family Quest, to-do points, meals & shopping

> **Status: Implemented** on the `family-quest` branch. Builds out `packages/family_game.yaml`, `packages/family_calendar.yaml` (`family_panel`), `themes/skylight.yaml`, `dashboard.yaml` (`family-quest` & `home` views), `dashboard_portrait.yaml` (half-screen bottom tabs + full-screen `family-quest-portrait` view), and the custom `www/skylight-quest/skylight-quest-card.js` storybook game card with folk-art artwork, character customization, unified shop, and streak-unlocked cottage decorator.

## Context

`main` has the 7-person setup (Mom, Dad, Henry, Liesel, Alvin, Laurel, Peter), the Windows kiosk scripts, `GAMIFICATION_PLAN.md` ("Family Quest") and the portrait dashboard. This plan builds Family Quest and merges it with the earlier ideas: points for ticked to-do items, meals and shopping, and the portrait layout.

Decisions made:
- **One currency.** Family Quest points are the only score.
  - Ticking an item in a person's to-do list earns a fixed amount (default 5, adjustable) and counts toward the daily streak. Unticking takes the points back.
  - The Quest chore picker awards that chore's listed points.
- **Landscape:** the calendar page stays as it is, and two new pages are added: **Family Quest** (as in `GAMIFICATION_PLAN.md`) and **Home** (to-do lists, dinners, shopping). Buttons on each page switch between all three.
- **Portrait:** the bottom panel gets tabs **To-Do | Quest | Meals & Shopping**.
  - The Quest tab holds the leaderboard plus "Award a chore" and "Redeem a reward".
  - The parent section is only on the landscape Quest page and in the Home Assistant app.
- **Meals** come from a `calendar.meals` calendar. Lists stay **check-off only** on screen.

## 0–1. Portrait dashboard on the 7-person setup — done

`dashboard_portrait.yaml` on `main` already has:
- the 7 people's filter buttons on one row, with Family, Birthdays, Holidays, the view selector and Add Event on a second row
- to-do lists `todo.mom` … `todo.peter` in each person's colour, 4 on page 1 and 3 on page 2
- `button_action` on every button, and the standalone Add Event pop-up

Remaining portrait work, done together with sections 2–3:
- **Bottom panel tabs:** a tab bar replaces the "To-Do" title row. Its three bubble buttons set `input_select.family_panel`, and the active tab is highlighted.
  - **To-Do tab:** the 4+3 pages, as now. Each name strip also shows points ("Henry ★ 45").
  - **Quest tab:**
    - Left: the leaderboard markdown (see section 3).
    - Right: an "Award a chore" block and a "Redeem a reward" block, each a person picker, a list picker and a button.
  - **Meals & Shopping tab:**
    - Left: "This week's dinners", a `week-planner-card` with only `calendar.meals`, 7 days from today, styled as 7 rows.
    - Right: `todo.shopping_list` with `hide_create: true`.
- Band sizes stay as they are, so the `CALENDAR HEIGHT` calculation stays valid.

## 2. Backend: `packages/family_game.yaml` (new)

This follows `GAMIFICATION_PLAN.md`. `<name>` = mom, dad, henry, liesel, alvin, laurel, peter.

**Per person** (no `initial`, so values survive restarts)
- `input_number.<name>_points`: spendable points (0–100000).
- `input_number.<name>_lifetime`: total points ever earned; sets level and badges.
- `input_number.<name>_streak` and `input_number.<name>_best_streak`.
- `input_boolean.<name>_active_today`.
- `input_number.<name>_todo_done`: completed to-do count last seen. Used for to-do points.

**Shared settings**
- `input_number.game_todo_points`: points per ticked to-do item, default 5.
- `input_number.game_adjust_amount`: −100 to 100, used by the parent section.
- `input_select.game_player`: the 7 names.
- `input_select.game_chore` and `input_select.game_reward`: items like `Make bed (5)` and `30 min screen time (50)`.
- `input_select.family_panel`: To-Do, Quest, Meals & Shopping (the portrait tabs).

**Editable chore and reward lists** (one change from `GAMIFICATION_PLAN.md`)
- Options of an `input_select` defined in YAML cannot be edited in the Home Assistant UI, and `set_options` changes are lost on restart.
- So the lists live in two Local To-do lists, `todo.quest_chores` and `todo.quest_rewards`, which parents edit in the To-do panel or the parent section.
- An automation copies them into the two selects with `input_select.set_options` at startup and whenever a list changes.
- The README tells users to create these lists and seed them with the starter set: about 8 chores (e.g. Make bed (5), Empty dishwasher (10), Feed the dog (5), Take out trash (10), Homework done (10), Tidy room (10), Help with dinner (15), Laundry folded (10)) and 6 rewards (e.g. 30 min screen time (50), Pick dinner (75), Stay up 30 min late (100), Movie night pick (60), Treat from the store (80), Skip a chore (40)).
- If a list is empty, the select falls back to a single "Add chores in the Quest Chores list (0)" option.

**Scripts**
- `script.game_award` (fields `player`, `points`, `reason`):
  - Adds `points` to `points` and `lifetime`, and switches on `active_today`.
  - Writes a `logbook.log` entry ("Henry earned 10 ★ – Empty dishwasher").
  - A negative `points` takes points back, never going below 0; `active_today` is left as it is.
- `script.game_award_selected`: reads `game_player` and `game_chore`, parses the trailing `(N)` and calls `game_award`.
- `script.game_redeem_selected`:
  - Parses the reward cost.
  - If the person has enough points, subtracts the cost and logs it.
  - Otherwise shows a `browser_mod.notification` saying "Not enough points – Henry has 30 ★, needs 50".
  - Lifetime points are never reduced.
- `script.game_adjust`: applies `game_adjust_amount` to the selected person's spendable points (and to lifetime if positive), logs it, then resets the amount to 0.

**Automations**
- **"Quest: to-do points"** (`mode: queued`). Triggers:
  - state changes of `todo.mom` … `todo.peter`
  - `call_service` events for `todo.remove_completed_items` and `todo.remove_item`

  On a state change:
  - Call `todo.get_items` (status `completed`) and compare the count with `<name>_todo_done`.
  - Call `game_award` with `difference × game_todo_points`, with reason "To-do".
  - Store the new count.

  On a removal event:
  - Wait 2 seconds, then re-sync the count without awarding anything.

  The entity-to-name map sits in one place, marked `# <--- UPDATE THIS ENTITY`.
- **"Quest: nightly streaks"** (23:59). For each person:
  - Streak +1 if `active_today` is on, otherwise 0.
  - Update `best_streak`.
  - Clear `active_today`.
- **"Quest: sync chore and reward lists"**: described under the editable lists above.

**Defaults from `GAMIFICATION_PLAN.md`, kept**
- Parents are on the same leaderboard.
- Anyone at the screen can award points.
- Points never expire.

## 3. Levels, badges, leaderboard

All of these are computed in Jinja inside a `markdown` card; nothing extra is stored.

- **Level** = `lifetime // 100 + 1`.
- **Badges:**
  - 🌱 first chore (lifetime > 0)
  - ⭐ 100 lifetime
  - 🏆 500 lifetime
  - 🔥 best streak ≥ 7
  - 💎 best streak ≥ 30
  - 👑 current points leader. "This week" would need extra storage, so this uses current points.
- **Leaderboard rows** are sorted by points: rank, name in the person's colour, ★ points, "Lv 3", 🔥 streak, badges.
- The same markdown block is used on the portrait Quest tab and the landscape Quest page.

## 4. Landscape: two new pages in `dashboard.yaml`

**Calendar page**
- Unchanged apart from three things:
  - two navigation buttons, "⭐ Family Quest" and "🏠 Home", in the controls row next to Add Event
  - `button_action` added to the bubble buttons
  - the standalone pop-up format
- The kiosk URL `/dashboard-skylight/family-calendar` is unchanged.

**Family Quest page** (`path: family-quest`, `panel` + `layout-card` grid)
- Top-left: leaderboard.
- Top-right: Award a chore and Redeem a reward.
- Bottom: the **Parent section** in a collapsible `bubble-card` pop-up opened by a "🔧 Parents" button:
  - The chore and reward lists (`todo-list` cards for `todo.quest_chores` and `todo.quest_rewards`, with the add field shown).
  - The person picker, the `game_adjust_amount` slider and an "Apply correction" button.
  - The `game_todo_points` setting.
- Navigation buttons to the Calendar and Home pages.

**Home page** (`path: home`)
- Top: the 7 to-do lists side by side (about 260px each), with points in the name strips.
- Bottom: this week's dinners and the shopping list.
- Navigation buttons to the other two pages.

## 5. Theme and README

**Theme**
- No new colours needed.
- Optionally add `quest-gold: "#f5b700"` for ★ and progress accents.

**README**
- Feature list: Portrait layout, Family Quest, Home page.
- Setup sections:
  - Portrait: add the tabs.
  - "Family Quest": install `family_game.yaml`; create `quest_chores` and `quest_rewards` with the starter items; tune to-do points; explain how scores, streaks, badges and corrections work, including the known limits.
  - Meals calendar and Shopping List.
- Mark `GAMIFICATION_PLAN.md` as implemented, with a short note on the to-do lists change.

## Files

- `dashboard_portrait.yaml`: bottom panel tabs, points in the to-do headers.
- `dashboard.yaml`: nav buttons, button and pop-up fixes, Family Quest and Home pages.
- `packages/family_calendar.yaml`: the `family_panel` helper (`todo_page_2` already exists).
- `packages/family_game.yaml`: new.
- `themes/skylight.yaml`: optional accent colour.
- `README.md` and `GAMIFICATION_PLAN.md`.

Files keep their current line endings (`README.md` uses CRLF).

## Verification

Use a local Home Assistant test instance (Home Assistant Core in a venv, with the HACS cards in `www/`).

1. Update `configuration.yaml` with:
   - main's 7 `person` entities
   - Local To-do lists `mom` … `peter`, `quest_chores`, `quest_rewards` and `shopping_list`
   - a Local Calendar `meals`
   - the template weather
2. Run `hass --script check_config` with both packages loaded.
3. Behaviour checks through the REST API:
   - Tick a to-do item: +5 points and lifetime, `active_today` on.
   - Untick it: −5. Clear completed: no change.
   - Award "Empty dishwasher (10)": +10.
   - Redeem a reward with too few points: notification, no change. Redeem with enough: cost subtracted, lifetime unchanged.
   - Apply an adjustment of −20: works and never goes below 0.
   - Add an item to `quest_chores`: it appears in the `game_chore` options.
   - Trigger the nightly automation: streak +1 for an active person, 0 for others; best streak updated.
4. Playwright screenshots, checking for no `hui-error-card` and no page scroll:
   - **Portrait 1080×1920:** each tab and both to-do pages.
   - **Landscape 1920×1080:** Calendar, Family Quest (plus the Parents pop-up) and Home.
   - Also tap through Award, Redeem and the navigation buttons.
5. Caveat as before: `week-planner-card`, `config-template-card` and `button-card` are stand-ins in the test. The user should do a final check on the real screen.

## Delivery

- Build on a feature branch.
- Merge to `main` once it has been tested on the real screen.
