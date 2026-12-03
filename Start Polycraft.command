#!/bin/bash
cd "$(dirname "$0")"

echo "==========================================="
echo "   Startar Polycraft..."
echo "==========================================="

# Hitta node
NODE_BIN=$(which node 2>/dev/null)
if [ -z "$NODE_BIN" ]; then
    if [ -f "/opt/homebrew/bin/node" ]; then
        NODE_BIN="/opt/homebrew/bin/node"
    elif [ -f "/usr/local/bin/node" ]; then
        NODE_BIN="/usr/local/bin/node"
    else
        echo "Kunde inte hitta Node.js. Installera Node.js från https://nodejs.org/"
        read -p "Tryck enter för att avsluta..."
        exit 1
    fi
fi

"$NODE_BIN" server.js
