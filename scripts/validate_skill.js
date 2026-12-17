#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-customer-support-bot",
  "title": "AI Customer Support Bot - Design omnichannel AI support flows, intent trees, escalation rules, and empathetic macros | Thiết kế kịch bản chatbot chăm sóc khách hàng đa kênh, phân loại ý định và quy tắc chuyển nhân viên",
  "description": "Design omnichannel AI support flows, intent trees, escalation rules, and empathetic macros. Thiết kế kịch bản chatbot chăm sóc khách hàng đa kênh, phân loại ý định và quy tắc chuyển nhân viên. Target: CX Teams, E-commerce Shops / Đội CSKH, Chủ shop.",
  "prompts": [
    "Build a new AI support bot or rule+LLM hybrid flow for Website, Facebook Messenger, Zalo OA, Instagram, or WhatsApp",
    "Organize messy customer FAQs into a structured intent taxonomy with slot/entity extraction",
    "Define strict human-handoff (escalation) triggers for angry customers, refunds, VIPs, or low-confidence AI replies"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
