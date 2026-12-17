# AI Customer Support Bot

> **EN:** Design omnichannel AI support flows, intent trees, escalation rules, and empathetic macros | **VI:** Thiết kế kịch bản chatbot chăm sóc khách hàng đa kênh, phân loại ý định và quy tắc chuyển nhân viên
> **Target Users / Đối tượng:** CX Teams, E-commerce Shops / Đội CSKH, Chủ shop | **Group:** Global Bilingual | **Categories:** `Automation, Business, E-commerce`

Design omnichannel AI support flows, intent trees, escalation rules, and empathetic macros. Thiết kế kịch bản chatbot chăm sóc khách hàng đa kênh, phân loại ý định và quy tắc chuyển nhân viên.

---

## When to Use / Khi nào sử dụng

- Build a new AI support bot or rule+LLM hybrid flow for Website, Facebook Messenger, Zalo OA, Instagram, or WhatsApp.
- Organize messy customer FAQs into a structured intent taxonomy with slot/entity extraction.
- Define strict human-handoff (escalation) triggers for angry customers, refunds, VIPs, or low-confidence AI replies.
- Write empathetic, brand-aligned response macros and export a clean JSON or YAML flow specification.
- Reduce first-response time and repetitive ticket volume without sacrificing CSAT.

## Workflow / Quy trình thực hiện

1. **Intent Taxonomy & Slot Design**:
2. **Conversation Flow & Guardrails**:
3. **Escalation & Human Handoff Rules**:
4. **Empathetic De-escalation Macros**:
5. **Machine-Readable Flow Export**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-customer-support-bot/SKILL.md](./skills/ai-customer-support-bot/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-customer-support-bot/references/templates.md](./skills/ai-customer-support-bot/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-customer-support-bot.git
```

### Antigravity (Plugin)
Copy `ai-customer-support-bot/` into your plugins directory / Chép thư mục `ai-customer-support-bot/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-customer-support-bot\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-customer-support-bot/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-customer-support-bot/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-customer-support-bot/SKILL.md` and bilingual templates in `skills/ai-customer-support-bot/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Build a new AI support bot or rule+LLM hybrid flow for Website, Facebook Messenger, Zalo OA, Instagram, or WhatsApp"*
- *"Organize messy customer FAQs into a structured intent taxonomy with slot/entity extraction"*
- *"Define strict human-handoff (escalation) triggers for angry customers, refunds, VIPs, or low-confidence AI replies"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
