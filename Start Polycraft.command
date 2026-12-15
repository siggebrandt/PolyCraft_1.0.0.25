#!/bin/bash
cd "$(dirname "$0")"

echo "==========================================="
echo "   Starting Polycraft..."
echo "==========================================="

if command -v node >/dev/null 2>&1; then
    echo "Using Node.js..."
    exec node server.js
fi

if command -v python3 >/dev/null 2>&1; then
    echo "Using Python 3..."
    exec python3 server.py
fi

echo "Could not find Node.js or Python 3."
echo "Install Node.js from https://nodejs.org/ or install Python 3."
read -r -p "Press enter to exit..."
exit 1
