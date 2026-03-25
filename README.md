# YouTube Subscriber Menu Bar

See your live YouTube subscriber count directly in your Mac menu bar — no API, no backend, no server.

Built for YouTubers who are tired of opening YouTube Studio every 10 minutes just to check their count.

---

## How It Works

The system runs as a simple 4-step chain:

```
Chrome: YouTube Studio Tab
    ↓  (Chrome extension reads raw subscriber data)
Tab Title: "1243 (+2)"
    ↓  (AppleScript reads the tab title)
Shell Script in SwiftBar
    ↓  (script outputs to stdout)
macOS Menu Bar: 1243 (+2)
```

**Why not the YouTube API?**
The API gives you a rounded public number (e.g. 1.3M). This reads the raw internal data YouTube uses for its own charts — the precise count, every single subscriber.

---

## Prerequisites

- macOS
- Google Chrome (not Chromium or Brave — Chrome specifically)
- [SwiftBar](https://swiftbar.app) — free menu bar plugin runner

---

## Setup

### 1. Download the repo

Click **Code → Download ZIP** and unzip it, or clone it:

```bash
git clone https://github.com/Syed-Lateef/youtube-subscriber-menubar.git
```

### 2. Copy SwiftBar scripts

Move both files from `SwiftBarPlugins/` into your SwiftBar plugin folder:

```
_alive.1s.sh
youtube_chrome.5s.sh
```

To find your SwiftBar plugin folder: open SwiftBar → it will show you the folder path.

### 3. Copy YouTubeMonitor folder

Move the entire `YouTubeMonitor/` folder anywhere on your Mac. I keep mine at:

```
~/Projects/YouTubeMonitor
```

### 4. Get your YouTube Studio subscribers URL

1. Open YouTube Studio
2. Go to **Analytics → Overview**
3. Click on the **Subscribers** card to open the detailed view
4. Copy the URL from your browser

### 5. Paste your URL in config.sh

Open `YouTubeMonitor/config.sh` and replace the placeholder:

```bash
YOUTUBE_STUDIO_URL="YOUR_YOUTUBE_STUDIO_SUBSCRIBERS_URL_HERE"
```

⚠️ Use your own channel's URL — not someone else's.

### 6. Update the source path in youtube_chrome.5s.sh

Open `SwiftBarPlugins/youtube_chrome.5s.sh` and make sure this line points to where you placed the YouTubeMonitor folder:

```bash
source ~/Projects/YouTubeMonitor/config.sh
```

Update the path if you placed it somewhere else.

### 7. Make scripts executable

```bash
chmod +x /path/to/SwiftBarPlugins/youtube_chrome.5s.sh
chmod +x /path/to/SwiftBarPlugins/_alive.1s.sh
```

### 8. Load the Chrome extension

1. Open Chrome → go to `chrome://extensions`
2. Turn on **Developer Mode** (top right)
3. Click **Load unpacked**
4. Select the `YouTubeMonitor/yt_title_extension/` folder

You should see **YT Studio Title Bridge** appear with a green toggle.

### 9. Grant Automation permission

When SwiftBar runs for the first time, macOS will ask for permission to let SwiftBar control Google Chrome via AppleScript.

Go to **System Settings → Privacy & Security → Automation** and enable:
- SwiftBar → Google Chrome: **ON**

⚠️ Don't skip this — the whole system depends on it.

### 10. Open YouTube Studio

Open Chrome and navigate to your YouTube Studio subscribers analytics page (the URL you copied in Step 4).

Keep this window **open in the background** — do not minimize it. The extension needs the page active to read the data.

If you accidentally close it — it reopens automatically within 5 seconds.

---

## Files

| File | What it does |
|---|---|
| `yt_title_extension/manifest.json` | Tells Chrome the extension exists and when to activate |
| `yt_title_extension/content.js` | Bridge that loads the main script into YouTube Studio |
| `yt_title_extension/page.js` | Reads subscriber data from the page, writes it to tab title every 3s |
| `YouTubeMonitor/config.sh` | Stores your YouTube Studio subscribers URL |
| `SwiftBarPlugins/youtube_chrome.5s.sh` | Reads Chrome tab title every 5s, displays it in menu bar |
| `SwiftBarPlugins/_alive.1s.sh` | Shows ⚡ in menu bar every second — confirms SwiftBar is running |

---

## Troubleshooting

| Issue | Cause | Fix |
|---|---|---|
| Menu bar shows "ERR" | Tab not open | Let it auto-open, wait 10s |
| Menu bar not updating | Wrong plugin folder | Verify plugin folder path in SwiftBar preferences |
| Tab title not changing | Extension not loaded or wrong URL | Check `chrome://extensions`; verify URL contains `explore_type=SUBSCRIBERS` |
| AppleScript error | Automation not granted | System Settings → Privacy → Automation → SwiftBar → Chrome: ON |
| Title stays as "YouTube Studio" | Chart not loaded yet | Wait 15–20s for data to load |
| ⚡ not visible in menu bar | SwiftBar not running | Reopen SwiftBar, re-select plugin folder |

---

## Notes

- macOS only — uses AppleScript and SwiftBar
- No API key, no authentication, no rate limits
- The menu bar updates every 5 seconds (controlled by `.5s.` in the filename)
- The subscriber count shown is the precise internal number — not rounded

---

Made by [Syed Lateef](https://github.com/Syed-Lateef) · [myCodeVerse](https://www.youtube.com/@myCodeVerse)
