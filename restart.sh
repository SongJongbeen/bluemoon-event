#!/bin/bash

# PM2 앱 재시작
pm2 restart bluemoon-event

echo "restarting Bluemoon Event App"
pm2 logs bluemoon-event --lines 50
