#!/bin/bash

# PM2 앱 중지
pm2 stop bluemoon-event

echo "stopping Bluemoon Event App"
pm2 status
