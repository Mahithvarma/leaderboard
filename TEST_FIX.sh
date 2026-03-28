#!/bin/bash

API="http://localhost:5000/api"
ADMIN_PASSWORD="leaderboard123"

echo "🧪 Testing Leaderboard API Fix"
echo "==============================="

# 1. Create leaderboard
echo "1️⃣  Creating leaderboard..."
LEADERBOARD=$(curl -s -X POST "$API/leaderboards" \
  -H "Content-Type: application/json" \
  -H "x-admin-password: $ADMIN_PASSWORD" \
  -d '{"name":"Test Leaderboard"}')

echo "$LEADERBOARD" | jq '.'
LEADERBOARD_ID=$(echo "$LEADERBOARD" | jq -r '.data._id')

if [ -z "$LEADERBOARD_ID" ] || [ "$LEADERBOARD_ID" == "null" ]; then
  echo "❌ Failed to create leaderboard"
  exit 1
fi

echo "✅ Leaderboard created: $LEADERBOARD_ID"
echo ""

# 2. Check if leaderboard has players and rounds arrays
echo "2️⃣  Checking leaderboard structure..."
if echo "$LEADERBOARD" | jq -e '.data.players' > /dev/null && echo "$LEADERBOARD" | jq -e '.data.rounds' > /dev/null; then
  echo "✅ Leaderboard has players and rounds arrays"
else
  echo "❌ Leaderboard missing players or rounds arrays"
fi

echo ""

# 3. Add a player
echo "3️⃣  Adding player..."
PLAYER=$(curl -s -X POST "$API/players/leaderboard/$LEADERBOARD_ID" \
  -H "Content-Type: application/json" \
  -H "x-admin-password: $ADMIN_PASSWORD" \
  -d '{"name":"Test Player","avatar":"TP","color":"#FF6B6B"}')

echo "$PLAYER" | jq '.'
PLAYER_ID=$(echo "$PLAYER" | jq -r '.data._id')

if [ -z "$PLAYER_ID" ] || [ "$PLAYER_ID" == "null" ]; then
  echo "❌ Failed to add player"
  exit 1
fi

echo "✅ Player created: $PLAYER_ID"
echo ""

# 4. Fetch all leaderboards and check structure
echo "4️⃣  Fetching all leaderboards..."
ALL_LEADERBOARDS=$(curl -s -X GET "$API/leaderboards" \
  -H "x-admin-password: $ADMIN_PASSWORD")

echo "$ALL_LEADERBOARDS" | jq '.data[0] | {name, players: (.players | length), rounds: (.rounds | length)}'

PLAYERS_COUNT=$(echo "$ALL_LEADERBOARDS" | jq '.data[0].players | length')
if [ "$PLAYERS_COUNT" -eq 1 ]; then
  echo "✅ Leaderboard has 1 player"
else
  echo "❌ Expected 1 player, got $PLAYERS_COUNT"
fi

echo ""
echo "🎉 All tests completed!"
