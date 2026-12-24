// Vindt Playwright, ook als het alleen op het systeem staat (zoals in een cloudsessie van Claude Code).
let playwright; try { playwright = require('playwright'); } catch { playwright = require('/opt/node22/lib/node_modules/playwright'); }
exports.playwright = playwright;
