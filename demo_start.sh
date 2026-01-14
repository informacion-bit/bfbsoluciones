#!/bin/bash

# BFBSOLUCIONES CRM - Demo Launcher
# Automates the Build and Start process for the delivery.

echo "========================================"
echo "   BFBSOLUCIONES CRM - STARTING DEMO    "
echo "========================================"

# 1. Build the application (Compiles code)
echo "[1/2] Building Application..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build Failed. Aborting."
    exit 1
fi

# 2. Start the Production Server (Opens Port 3000)
echo "[2/2] Starting Server on http://localhost:3000"
echo "PRESS CTRL+C TO STOP"
echo "========================================"
npm run start
