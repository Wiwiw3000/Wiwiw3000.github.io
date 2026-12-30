#!/bin/bash
cd "$(dirname "$0")"; mkdir -p .lock
while :; do for i in 1 2 3; do exec 9>.lock/$i; flock -n 9 && { timeout 280 node mon.js "$@"; exit $?; }; done; sleep .7; done
