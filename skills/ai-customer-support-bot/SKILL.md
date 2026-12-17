---
name: ai-customer-support-bot
description: Design omnichannel AI support flows, intent trees, escalation rules, and empathetic macros. / Thiết kế kịch bản chatbot chăm sóc khách hàng đa kênh, phân loại ý định và quy tắc chuyển nhân viên.
metadata:
  title: AI Customer Support Bot
  group: Global Bilingual
  target_users: CX Teams, E-commerce Shops / Đội CSKH, Chủ shop
  menu_categories:
    - Automation
    - Business
    - E-commerce
  version: "1.0.0"
---

# AI Customer Support Bot

Design production-ready omnichannel customer support chatbot architectures covering intent taxonomies, conversation trees, confidence-threshold human handoffs, empathetic de-escalation macros, and exportable JSON/YAML flow specs. / Thiết kế hệ thống chatbot chăm sóc khách hàng đa kênh sẵn sàng triển khai thực tế: bộ phân loại ý định (intent), cây hội thoại, quy tắc chuyển nhân viên theo ngưỡng tin cậy, mẫu câu xoa dịu cảm xúc và cấu hình xuất JSON/YAML.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

Activate this skill when the user needs to:
- Build a new AI support bot or rule+LLM hybrid flow for Website, Facebook Messenger, Zalo OA, Instagram, or WhatsApp.
- Organize messy customer FAQs into a structured intent taxonomy with slot/entity extraction.
- Define strict human-handoff (escalation) triggers for angry customers, refunds, VIPs, or low-confidence AI replies.
- Write empathetic, brand-aligned response macros and export a clean JSON or YAML flow specification.
- Reduce first-response time and repetitive ticket volume without sacrificing CSAT.

Kích hoạt kỹ năng này khi người dùng cần:
- Thiết kế chatbot CSKH mới cho Website, Facebook Messenger, Zalo OA, Instagram hoặc WhatsApp.
- Hệ thống hóa các câu hỏi thường gặp thành cây ý định (intent taxonomy) kèm thông tin cần thu thập (slots).
- Xây dựng quy tắc chuyển tiếp cho nhân viên thật khi khách hàng bức xúc, yêu cầu hoàn tiền, khách VIP hoặc AI không chắc chắn.
- Soạn bộ mẫu câu trả lời đồng cảm, khéo léo và xuất đặc tả luồng hội thoại dạng JSON hoặc YAML.
- Giảm thời gian phản hồi đầu tiên và giảm tải tin nhắn lặp lại nhưng vẫn giữ điểm hài lòng (CSAT) cao.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Collect or infer from the user's prompt:
1. **Business Type & Channels**: E-commerce, SaaS, Clinic, Agency; channels (Web chat, Zalo, Messenger, Email).
2. **Brand Voice**: Friendly/Warm, Concise/Professional, or Luxury/Polite.
3. **Top Customer Intents**: Typical inquiries (Order Status, Returns/Refunds, Sizing/Specs, Pricing/Promos, Complaints).
4. **Backend Integrations**: Order lookup API, CRM/Helpdesk (Zendesk, Pancake, Haravan, Shopify), or manual spreadsheet.
5. **Support Hours & SLA**: Live-agent operating hours and out-of-hours fallback behavior.

Nếu thiếu thông tin, áp dụng mặc định thông minh:
- Áp dụng 5 nhóm ý định cốt lõi: `Order Status`, `Returns & Refunds`, `Sizing / Product Specs`, `Pricing & Promotions`, và `Complaint / Escalation`.
- Đặt ngưỡng chuyển nhân viên mặc định: `confidence < 0.75`, khách nhắn "gặp nhân viên / human", hoặc phát hiện cảm xúc tiêu cực mạnh (sentiment negative).
- Ngoài giờ làm việc, bot tự động thu thập mã đơn + số điện thoại và hẹn SLA phản hồi vào sáng hôm sau.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Intent Taxonomy & Slot Design**:
   - Define primary intents, sample user utterances (EN/VI), required slots (e.g., `order_id`, `phone`, `sku`), and backend action.
2. **Conversation Flow & Guardrails**:
   - Map `Welcome -> Intent Detection -> Slot Collection -> Resolution / Verification -> CSAT Check`.
   - Add a bounded fallback loop (max 2 clarification retries before offering human handoff).
   - Never hallucinate policies, tracking links, or refund approvals when API data is missing.
3. **Escalation & Human Handoff Rules**:
   - Define hard triggers: low confidence (`< 0.75`), negative sentiment / profanity, high-value refund/damage claim, legal/chargeback threat, or explicit agent request.
   - Specify handoff payload passed to the live agent (customer ID, channel, detected intent, transcript summary, order link).
4. **Empathetic De-escalation Macros**:
   - Write ready-to-use templates for Order Delay, Damaged Item/Return, Sizing Help, Pricing Objection, and After-Hours Handoff.
   - Follow the `Acknowledge -> Empathize -> Act/Clarify -> Next Step` pattern.
5. **Machine-Readable Flow Export**:
   - Provide a clean JSON or YAML snippet representing the intents, thresholds, and handoff routing so engineers or no-code builders can import/adapt it directly.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver the bot blueprint in this structured format:
1. **Bot Architecture Overview**: Channels, brand persona, confidence threshold, and fallback policy.
2. **Intent Taxonomy Table**: Columns for `Intent ID`, `Sample Utterances`, `Required Slots`, `Bot Action`, and `Escalation Trigger`.
3. **Escalation & Handoff Matrix**: Trigger conditions, priority level, target team, and context payload.
4. **Empathetic Response Macros**: Ready-to-use scripts for core scenarios and de-escalation.
5. **JSON / YAML Flow Config**: Valid, well-structured configuration snippet for core intents and handoff rules.

### Conversational UX & Safety Guardrails / Nguyên tắc trải nghiệm & An toàn hội thoại
- Keep bot replies under 3 short sentences per bubble on mobile channels (Zalo, Messenger) and offer quick-reply buttons wherever possible.
- Never trap users in an endless bot loop: after 2 unrecognized inputs, immediately offer a "Chat with Support Agent" button.
- Mask sensitive PII (full national ID, card numbers) in logs and never ask for passwords or OTPs in chat.
- Trong tiếng Việt, điều chỉnh đại từ xưng hô nhất quán theo thương hiệu (ví dụ: `Em - Anh/Chị` cho bán lẻ thân thiện, hoặc `Chúng tôi - Quý khách` cho tài chính/B2B).
- Track deflection rate, handoff rate, and post-chat CSAT weekly to tune low-performing intents.

### Channel-Specific Adaptation / Tùy biến theo kênh triển khai
- **Website Live Chat**: Use rich product cards, order-lookup forms, and proactive triggers on checkout/pricing pages.
- **Facebook Messenger / Instagram DM**: Pair short text with quick-reply pills and persistent menu shortcuts (Track Order, Size Guide, Talk to Human).
- **Zalo OA**: Respect Zalo ZNS/template messaging rules for proactive order updates and keep verification steps lightweight via phone number.
- **Omnichannel Unified Inbox**: Pass full bot transcript and collected slots to the human agent so customers never repeat themselves.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Before finalizing the response, verify every item:
- [ ] All 5 core intent categories (Order Status, Returns, Sizing, Pricing, Complaint) are covered or adapted to the user's domain.
- [ ] Human handoff rules include explicit confidence threshold, retry cap, and sentiment/keyword triggers.
- [ ] De-escalation macros validate customer feelings without blaming or making unauthorized promises.
- [ ] JSON/YAML export block is syntactically valid and uses only standard ASCII characters.
- [ ] Templates and bilingual examples align with [references/templates.md](./references/templates.md).
- [ ] Out-of-hours fallback behavior and agent handoff payload fields are clearly specified.
- [ ] No em-dash or en-dash characters appear anywhere in the output.
- [ ] Bilingual EN/VI sample utterances are included for every core intent.
