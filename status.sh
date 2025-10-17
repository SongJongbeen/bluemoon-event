#!/bin/bash

echo "status for PM2:"
pm2 status

echo ""
echo "recent logs:"
pm2 logs bluemoon-event --lines 30 --nostream