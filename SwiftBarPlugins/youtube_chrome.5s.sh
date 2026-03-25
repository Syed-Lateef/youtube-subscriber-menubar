#!/bin/bash

ICON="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"

source ~/Projects/YouTubeMonitor/config.sh

TITLE=$(
osascript <<'EOF'
tell application "System Events"
    set chromeRunning to exists process "Google Chrome"
end tell

if chromeRunning then
    tell application "Google Chrome"
        repeat with w in windows
            repeat with t in tabs of w
                set tabUrl to URL of t
                if tabUrl contains "studio.youtube.com" and tabUrl contains "explore_type=SUBSCRIBERS" then
                    return title of t
                end if
            end repeat
        end repeat
    end tell
end if

return "ERR:NO_TAB"
EOF
)

if [[ "$TITLE" == "ERR:NO_TAB" ]]; then
  /Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --app="$YOUTUBE_STUDIO_URL" >/dev/null 2>&1 &

  echo "Opening... | image=$ICON"
  echo "---"
  echo "YouTube subscribers page was not open"
  echo "Opening Chrome app window"
  exit 0
fi

if [[ -z "$TITLE" ]]; then
  echo "ERR | image=$ICON"
  echo "---"
  echo "Empty title"
  exit 0
fi

echo "$TITLE | image=$ICON"
echo "---"
echo "Source: Chrome tab title"
echo "Title: $TITLE"
echo "Refresh | refresh=true"