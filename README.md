
<div align="right">
  <details>
    <summary >🌐 Language</summary>
    <div>
      <div align="center">
        <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=en">English</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=zh-CN">简体中文</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=zh-TW">繁體中文</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=ja">日本語</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=ko">한국어</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=hi">हिन्दी</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=th">ไทย</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=fr">Français</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=de">Deutsch</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=es">Español</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=it">Italiano</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=ru">Русский</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=pt">Português</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=nl">Nederlands</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=pl">Polski</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=ar">العربية</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=fa">فارسی</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=tr">Türkçe</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=vi">Tiếng Việt</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=id">Bahasa Indonesia</a>
        | <a href="https://openaitx.github.io/view.html?user=mohesles&project=my-skylight-calendar&lang=as">অসমীয়া</
      </div>
    </div>
  </details>
</div>

# DIY Smart Home Family Calendar (Skylight Clone)

![Sklylight calendar](assets/main_view.jpeg)
![DIY Skylight](assets/sky2.png)

## 📖 Introduction

My wife has been recently bombarded in social media with ads for smart home calendars (Skylight, Cozyla, Hearth) and was ready to spend over $300 on one. Before giving her the green light, I asked for a chance to research them.

I realized most offered similar functionality but differed significantly in price. Most importantly, I didn't see any outstanding feature that I couldn't implement in **Home Assistant**.

**The Goal:** A WAF-approved (Wife Acceptance Factor), countertop-friendly touchscreen calendar that integrates deep into our smart home without monthly fees.

## 💡 Why DIY?

Choosing the DIY route with Home Assistant provided several benefits over buying a Skylight/Hearth display:

* **No Monthly Fees:** Avoids subscriptions for "premium" features.
* **Seamless Integration:** It talks to our lights, chores (Grocy), and presence sensors.
* **Old Hardware:** Repurposed a Mini PC and a standard monitor.
* **Privacy:** No vendor lock-in or risk of the company shutting down.

## 🛠 Hardware Selection

This is currently built to show the dashboard on any HD (1920x1080) display.

In my case, the requirement was for it to "look like" skylight, be touchscreen, be countertop, possibility to move it to different locations. Therefore I went with the hardware described below.
Nevertheless, you case might be different and will need you to adjust it as needed, for example if you want to display it on a tablet or something else.

The hardware I originally used I chose based on what I mentioned above plus with the hope to be able to extend functionality using the webcam, speaker and microphone. Currently I would probably build it differently now in hindsight, since I havent had time to address these additional hardware ideas.

* **Monitor:** [HP Engage 15-inch Touchscreen](https://computers.woot.com/offers/hp-engage-16t-fhd-monitor). I chose this over generic portable monitors because it includes a built-in **Speaker, Webcam, and Microphone**, allowing for future voice control or video calls.
* **Computer:** An old Mini PC (NUC/Tiny PC) running Windows/Linux in Kiosk mode, or a Raspberry Pi 4.~~


## ✨ Features

* **Family-wide & Individual Views:** Toggle specific family members' calendars on/off.
* **Two-way Sync:** Edit events on the screen or on our phones (Google Calendar).
* **"Add Event" Popup:** A custom UI to add events to specific calendars directly from the screen.
* **Weather & Date:** Beautiful, glanceable header.
* **Responsive:** Font sizes and spacing adapt to narrower screens (tablet and phone). The number of days shown follows the view selector (Today, Tomorrow, Week, Biweek, Month).
* **Portrait Layout with To-Do Lists:** A separate dashboard for a screen mounted in portrait, with per-person checklists, half-screen Family Quest tab, and Meals & Shopping tab. See [Portrait Layout](#-portrait-layout-optional).
* **Family Quest & Home Views:** Daily task progress tied directly to an illustrated storybook adventure trail, points (`★`), streaks, badges, character customization shop (costumes, hats, chore gear, companions), family reward shop, and a streak-unlocked one-room cottage decorator across Landscape, Portrait Full-Screen, and Portrait Half-Screen modes. See [Family Quest Setup](#-family-quest-setup).

---

## ⚙️ Installation Guide

*Note: This setup uses a **YAML Package** to automatically create all the necessary helpers, scripts, and variables for you. You do not need to create them manually.*

### 1. Prerequisites (HACS)

You must have [HACS](https://hacs.xyz/) installed. Please install the following **Frontend** integrations:

* `week-planner-card`
* `bubble-card`
* `config-template-card`
* `card-mod`
* `better-moment-card`
* `weather-card`
* `browser_mod` (Required for the popups to work)
* `layout-card` (Required for the Sections view)
* `button-card` (Required for the popup to add event and parent controls)
* **Local Custom Card:** Copy `www/skylight-quest/` (including `skylight-quest-card.js` and `art/`) to `/config/www/skylight-quest/` and register `/local/skylight-quest/skylight-quest-card.js` (JavaScript Module) under **Settings → Dashboards → Resources**.

*Note: In Settings → Devices & Services, make sure Browser Mod appears as an Integration (tile) and not only under HACS. 
If it isn’t there, click Add Integration → Browser Mod and finish the flow, then restart HA.
Installing via HACS only downloads files; you must add the integration so HA registers its actions/entities.

### 2. The Backend (The Brains)

1. Open your `configuration.yaml` file in Home Assistant.
2. Ensure you have this line added under `homeassistant:` to enable packages:

   ```yaml
   homeassistant:
     packages: !include_dir_named packages
   ```

3. Create a folder named `packages` in your HA config directory (if you don't have one).
4. Download [packages/family_calendar.yaml](packages/family_calendar.yaml) and [packages/family_game.yaml](packages/family_game.yaml) from this repo.
5. Search for string [ #<--- UPDATE THIS ENTITY]  and update the calendar / to-do entity IDs to match your environment. Check section 3 and the Family Quest section for more details.
6. Place the file inside your `packages/` folder.
7. **Restart Home Assistant**.

### 3. The Calendars

You can use **Google Calendars** or **Local Calendars**.

#### Option A: Reuse Calendar Names (Easiest)


1. Go to **Settings > Devices & Services**.
2. Add the **Local Calendar** integration.
3. Create calendars named exactly: `calendar1`, `calendar2`, `calendar3`, `calendar4`, `Family`.
    * *If you use these names, the code works out of the box!*

#### Option B: Custom Calendar

1. Go to **Settings > Devices & Services**.
2. Add the **Local Calendar** integration. or **Google Calendar**.
3. Navigate to **Configuration > Integrations > Local Calendar** or **Google Calendar** and select "Add Entry"
4. For each created entry, get the entity ID for updating the dashboard.yaml file.
5. Open `dashboard.yaml`.
6. Search for `# <--- UPDATE THIS ENTITY`.
7. Update the entity ID matching your environment


#### Setting up Holidays

Since Home Assistant updates, Holidays are now added via UI:

1. Go to **Settings > Devices & Services > Add Integration > Holiday**.
2. Select your country.
3. Check the entity ID (e.g., `calendar.holidays`). If it differs from the default, update it in the dashboard YAML.

### 4. The Dashboard (The Look)

1. Go to **Settings > Dashboard**
2. Click on **Add Dashboard** (Select option "New Dashboard from Scratch" make sure to select "Add to sidebar").
3. On the left menu, select the new created dashboard and click on the pencil icon to edit it.
5. Select the 3 dots icon and select "Raw configurator editor".
6. Copy and paste the code from [dashboard.yaml](dashboard.yaml).

### Step 5: The Theme (Optional)

To get the specific font look (Ovo):

1. Ensure your `configuration.yaml` has this line under `frontend:`

   ```yaml
   frontend:
     themes: !include_dir_merge_named themes
   ```

2. Create a folder named `themes` in your config directory.
3. Download [themes/skylight.yaml](themes/skylight.yaml) and place it in that folder.
4. Use File Editor and upload calbackgrd.png to /www/ folder, that translates internally to /local on the dashboard.
5. Restart Home Assistant.
6. Go to your Profile (User Icon bottom left) and change **Theme** to `Skylight`.
NOTE: The theme is not comprehensive, so keep that in mind

---

## 📱 Portrait Layout (Optional)

[dashboard_portrait.yaml](dashboard_portrait.yaml) is a separate dashboard for a 1080x1920 touchscreen mounted in portrait (for example a 21" monitor turned on its side). It does not replace `dashboard.yaml`; use whichever fits your screen, or both.

From top to bottom it shows:

1. **Header:** clock, date, current weather and forecast.
2. **Controls:** the 7 people's filter buttons on one row; Family, Birthdays, Holidays, the view selector and Add Event on the next.
3. **Calendar:** fills all the remaining height. Week is one tall row of 7 days, Biweek two rows, Month five or six. Today and Tomorrow use full-width columns.
4. **Bottom Panel (Half-Screen):** 3 tabs (`To-Do Lists | Family Quest | Meals & Shopping`).
   * **To-Do Lists:** one checklist per person with live `★` points in each colored name strip (4 on page 1, 3 on page 2).
   * **Family Quest:** half-screen game mode with the illustrated quest map, today's task progress, hero studio, full game shop, and streak-unlocked cottage decorator — plus a `⛶ Full` button to switch to the full-screen `family-quest-portrait` view.
   * **Meals & Shopping:** weekly dinners from `calendar.meals` beside `todo.shopping_list`.

### Setup

1. Install everything from the main Installation Guide first. The portrait dashboard uses the same package, theme and HACS cards.
   * It needs **Bubble Card v3.2.0 or higher** (it uses the standalone pop-up format).
   * If you installed the package before this layout was added, download [packages/family_calendar.yaml](packages/family_calendar.yaml) again and restart. It adds the helper `input_boolean.todo_page_2`.
2. Create the to-do lists: **Settings > Devices & Services > Add Integration > Local To-do**, once per person, named Mom, Dad, Henry, Liesel, Alvin, Laurel and Peter (giving `todo.mom` ... `todo.peter`). Any other to-do integration (Google Tasks, Todoist, ...) works too.
3. Add a new dashboard as in step 4 of the Installation Guide and paste the code from [dashboard_portrait.yaml](dashboard_portrait.yaml).
4. Search for `# <--- UPDATE THIS ENTITY` and update the calendar, weather and to-do entities if yours have different IDs. Search for `# <--- UPDATE THIS NAME` to change the name shown on each list.
5. Each list's header uses that person's calendar color from [themes/skylight.yaml](themes/skylight.yaml) (e.g. `henry-default-primary-color`).

### Notes

* **Sizing:** the band heights are set near the top of the file (`grid-template-rows`). If you change them, or hide the Home Assistant top bar with a kiosk mode, also update the line marked `CALENDAR HEIGHT`. The comments there explain the numbers.
* **Fewer or more people:** remove or add `todo-list` cards in the two pages of the To-Do section.
* **Kiosk:** to show this layout with the Windows kiosk scripts, pass the portrait dashboard's URL (ending in `/family-calendar-portrait`) to `windows-kiosk/3-install-kiosk.ps1 -Url ...`.
* **Adding items:** the lists are check-off only on this screen. Add items from the Home Assistant app or the To-do lists panel. To clear ticked items, use the menu next to "Completed".
* **Page arrow:** the current page is stored in a helper, so it is shared by every screen showing this dashboard.

---

## ⚔️ Family Quest Setup

Family Quest turns everyone's daily Home Assistant to-do tasks into progress along an illustrated storybook adventure trail in **Landscape (`1920×1080`)**, **Portrait Full-Screen (`1080×1920`)**, and **Portrait Half-Screen (`1080×1920`)**.

### 1. Copy the Game Card & Artwork
1. Copy the entire `www/skylight-quest/` folder (`skylight-quest-card.js` and `art/`) into `/config/www/skylight-quest/` in Home Assistant.
2. In Home Assistant go to **Settings → Dashboards → ⋮ → Resources → Add Resource**:
   * **URL:** `/local/skylight-quest/skylight-quest-card.js`
   * **Resource type:** `JavaScript Module`

### 2. Create Required To-Do Lists, Meals Calendar & Shopping List
Under **Settings → Devices & Services → Add Integration → Local To-do**:
1. Create per-person lists (if not already created): `Mom`, `Dad`, `Henry`, `Liesel`, `Alvin`, `Laurel`, `Peter` (`todo.mom` … `todo.peter`).
2. Create `Quest Chores` (`todo.quest_chores`) and seed starter bonus chores with points in brackets, e.g.:
   * `Make bed (5)`, `Empty dishwasher (10)`, `Feed the dog (5)`, `Take out trash (10)`, `Homework done (10)`, `Tidy room (10)`, `Help with dinner (15)`, `Laundry folded (10)`
3. Create `Quest Rewards` (`todo.quest_rewards`) and seed starter family rewards with costs in brackets, e.g.:
   * `30 min screen time (50)`, `Pick dinner (75)`, `Stay up 30 min late (100)`, `Movie night pick (60)`, `Treat from the store (80)`, `Skip a chore (40)`
4. Create `Shopping List` (`todo.shopping_list`) and a Local Calendar named `Meals` (`calendar.meals`) for weekly dinners.

### 3. How Scoring, Customization & the Cozy Cottage Work
* **Daily Task Progress:** Ticking an item on a person's daily `todo.<name>` list (either in the To-Do tab/Home page or directly inside Family Quest) earns `game_todo_points` (default `5 ★`), marks them active today, and moves their hero token along the 11-step Quest Trail toward Chore Castle. Unticking reverses the points.
* **Levels & Badges:** Level = `lifetime ÷ 100 + 1` (spending points never lowers your level). Badges celebrate 🌱 First Quest, ⭐ 100 ★, 🏆 500 ★, 🔥 7-Day Streak, 🏡 Cottage Keeper, 💎 30-Day Legend, and 👑 Points Leader.
* **Character Customization & Shop (All 3 Viewing Modes):** Spend `★` points in the Shop on 6 Costumes, 5 Hats, 5 Chore Gear props, 4 Sidekick Companions, 10 Cottage Decorations, or real-world Family Rewards.
* **Streak-Unlocked One-Room Cottage:** Achieving a **7-day best streak** (configurable via `input_number.game_home_unlock_streak`) permanently unlocks each player's personal one-room cottage (`14d` expands decor slots and unlocks Evening Lantern Glow; `30d` unlocks unlimited decor slots). Drag furniture anywhere inside the room to save its layout.
* **Parent Controls (`🔧 Parents`):** Edit `todo.quest_chores` / `todo.quest_rewards`, adjust points, tune `game_todo_points` or `game_home_unlock_streak`, and tap **Start New Day** to clear yesterday's completed tasks without deducting earned points.

### 4. Local Interactive Browser Preview (No Home Assistant Required)
Run a static web server from the repo root and open `/preview/` in your browser to test Landscape, Portrait Full-Screen, and Portrait Half-Screen modes with interactive mock family data:

```sh
python -m http.server 8123
# Open http://localhost:8123/preview/
```

---

## 📐 How It Works (Under the Hood)

### Filter Logic

The `week-planner-card` does not natively support hiding specific calendars on the fly. To solve this, I used **Input Texts** acting as Regex filters.

* When you click a person's button, it toggles their filter between `^$` (show their events) and `.*` (hide their events). `week-planner-card` hides any event whose title matches the filter, so `.*` hides everything and `^$` hides nothing.
* `config-template-card` injects these variables into the calendar card dynamically.

### Event Creation Script

The "Add Event" popup uses a single script that handles logic for multiple people and event types (All Day vs Timed).

```yaml
# Simplified Logic Example
target_calendar: "{{ calendar_map.get(states('input_select.calendar_select')) }}"

choose:
  - conditions: "All Day Event is ON"
    action: calendar.create_event (start_date, end_date)
  - conditions: "All Day Event is OFF"
    action: calendar.create_event (start_date_time, end_date_time)
```

## NOTES

My original post was just to give a high level overview of how to do it and allow people to adjust code to make it work in their specific scenarios.

In particular I did this because every display and need is different. I can't develop for all potential sizes of displays, dashboards, etc. So it is built to work in the display I mentioned or any (1920x1080) but should be editable for others.

Talking about display, I originally suggested that one because it was on sale at Woot and was a very economic way to get a touchscreen display at the time. This might not be the case now, so use whatever display works for you. Tablet, touchscreen, phone, whatever. The main thing youll need to edit is the dashboard.

