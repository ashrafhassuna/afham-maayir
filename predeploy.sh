#!/bin/sh
# Delivery gate: run before building any zip. A failure blocks the zip.
set -e
node check-content.js
node check-reconcile.js
echo "gate clear: content parity + reconciliation both pass"
