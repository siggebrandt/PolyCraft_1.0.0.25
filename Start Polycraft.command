#!/bin/bash
cd "$(dirname "$0")"

echo "==========================================="
echo "   Starting Polycraft..."
echo "==========================================="

# Find node
NODE_BIN=$(which node 2>/dev/null)
if [ -z "$NODE_BIN" ]; then
    if [ -f "/opt/homebrew/bin/node" ]; then
        NODE_BIN="/opt/homebrew/bin/node"
    elif [ -f "/usr/local/bin/node" ]; then
        NODE_BIN="/usr/local/bin/node"
    else
        echo "Could not find Node.js. Please install Node.js from https://nodejs.org/"
        read -p "Press enter to exit..."
        exit 1
    fi
fi

"$NODE_BIN" server.js
