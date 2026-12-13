# Family Quest – Gamification Plan

> **Status: Implemented** on the `family-quest` branch, expanded into the illustrated storybook `custom:skylight-quest-card` experience (`www/skylight-quest/`) alongside `packages/family_game.yaml`. Note: editable chore and reward lists live in `todo.quest_chores` and `todo.quest_rewards` (synced into `input_select.game_chore` and `input_select.game_reward` automatically) so parents can edit them directly in the Home Assistant UI and survive restarts. Also adds daily-task-driven quest map progression, character customization (costumes, hats, gear, companions), a unified shop across all 3 viewing modes, and a streak-unlocked one-room cottage decorator.

Adds points, streaks, badges and a reward shop to the family calendar for all 7 family members (Mom, Dad, Henry, Liesel, Alvin, Laurel, Peter).

## 1. New backend package: `packages/family_game.yaml`

It sits next to `family_calendar.yaml` and is loaded the same way, so the existing calendar setup doesn't change.

### Saved values for each person
- `input_number.<name>_points`: points they can spend in the shop.
- `input_number.<name>_lifetime`: total points ever earned. This sets their level and badges, so spending never lowers them.
- `input_number.<name>_streak` and `input_number.<name>_best_streak`: days in a row with at least one chore done, plus their record.
- `input_boolean.<name>_active_today`: switches on when they finish a chore that day.

None of these get a starting value, so Home Assistant keeps the scores through restarts.

### Lists parents can edit
- `input_select.game_player`: whose turn it is.
- `input_select.game_chore`: chores written like `Make bed (5)`. The number in brackets is the points.
- `input_select.game_reward`: rewards written like `30 min screen time (50)`. The number is the cost.

### Scripts
- `script.game_award`: adds the chore's points to both totals, switches on "active today" and writes a logbook entry.
- `script.game_redeem`: if they have enough points, takes off the cost and logs it. If not, it shows a "not enough points" notice.
- `script.game_adjust`: lets a parent undo a mistake or give bonus points.

### Nightly automation (23:59)
For each person, the streak goes up by 1 if they were active that day and resets to 0 if not. It also updates their best streak and clears "active today".

## 2. Levels and badges

These are worked out from the saved values, so nothing extra is stored.

- **Level** = lifetime points ÷ 100, plus 1.
- **Badges**, for example 🌱 First chore, ⭐ 100 points, 🏆 500 points, 🔥 7-day streak, 💎 30-day streak, 👑 leader this week.

## 3. New "Family Quest" page on the dashboard

A second page in `dashboard.yaml`, using the Skylight theme and each person's colour.

- **Leaderboard:** everyone ranked by points, with their level, streak 🔥 and badges.
- **Do a chore:** pick a person and a chore, then tap ✅ Award.
- **Reward shop:** pick a person and a reward, then tap 🎁 Redeem.
- **Parent section:** edit the chore and reward lists, and correct points.
- A button on the calendar page to switch between the two pages.

This uses the card types the dashboard already has (bubble-card and button-card) plus Home Assistant's built-in cards, so there's nothing new to install.

## 4. Wrap-up

- Run a YAML syntax check on both files. This can't confirm it works inside Home Assistant, so it still needs an HA restart and a test there.
- Add a "Family Quest" setup section to the README.
- Commit on the `family-setup` branch.

## Default choices (change any before building)

- Mom and Dad compete on the same leaderboard as the kids.
- Anyone at the screen can award points, so it runs on trust.
- Points never expire.
- Starter lists of about 8 chores and 6 rewards that you can edit.
