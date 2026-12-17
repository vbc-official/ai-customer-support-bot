# Customer Support Bot Templates (English & Vietnamese)

## 1. English Template: E-commerce Support Bot Blueprint

### Intent Taxonomy & Routing
| Intent ID | Sample Utterances | Required Slots | Bot Action | Escalation Trigger |
| :--- | :--- | :--- | :--- | :--- |
| `order_status` | "Where is my order?", "Track #1234" | `order_id`, `email_or_phone` | Query Shopify/OMS API and return carrier tracking link | Delayed >3 days past SLA |
| `return_refund` | "Want to return", "Wrong size" | `order_id`, `reason`, `photo` | Check 14-day window; issue RMA if eligible | Claim > `$150` or damaged item |
| `sizing_specs` | "Does it run small?", "Size chart" | `sku_or_product`, `height_weight` | Return size guide + fit recommendation | 2 failed clarifications |
| `pricing_promo` | "Any discount code?", "Bulk price" | `promo_code_or_qty` | Share active public promo or bulk tier link | Custom B2B quote >20 units |
| `complaint` | "Terrible service!", "Broken!" | `order_id`, `summary` | Send empathetic acknowledgment + immediate handoff | **Always** (Priority High) |

### Empathetic De-escalation Macros (EN)
- **Damaged Item**: "I am truly sorry your order arrived damaged - that is definitely not the experience we want for you. I have flagged ticket #[TicketID] as urgent and connected you with a senior specialist right now so we can arrange a free replacement or full refund without delay."
- **Order Delay**: "I completely understand how frustrating it is to wait past your expected delivery date. I checked order #[OrderID] and it is currently in transit with [Carrier]. I am escalating this to our logistics desk for a priority update within 2 hours."
- **After-Hours Handoff**: "Our live team is currently offline (operating 09:00-18:00). I have logged your order #[OrderID] as priority, and a specialist will reply to you first thing tomorrow morning."

---

## 2. Mẫu Tiếng Việt: Kịch bản Chatbot CSKH Đa kênh (Zalo / Messenger)

### Bảng Phân loại Ý định (Intent Taxonomy)
| Mã Intent | Câu hỏi mẫu của khách | Thông tin cần thu thập (Slots) | Hành động của Bot | Quy tắc chuyển nhân viên |
| :--- | :--- | :--- | :--- | :--- |
| `tra_cuu_don` | "Đơn của mình tới đâu rồi?", "Kiểm tra đơn" | `ma_don_hang` hoặc `so_dien_thoai` | Gọi API vận chuyển, trả về trạng thái & link tracking | Trễ hẹn giao >2 ngày |
| `doi_tra_hang` | "Muốn đổi size", "Hàng bị lỗi" | `ma_don_hang`, `ly_do`, `anh_chup` | Kiểm tra hạn 7 ngày; hướng dẫn tạo phiếu đổi trả | Hàng lỗi/vỡ hoặc đơn >2 triệu |
| `tu_van_size` | "Cao 1m65 mặc size gì?", "Chất vải?" | `ten_san_pham`, `chieu_cao`, `can_nang` | Tra bảng size chuẩn & gợi ý size phù hợp | Khách phân vân sau 2 lượt hỏi |
| `gia_khuyen_mai` | "Có mã giảm giá không?", "Mua sỉ?" | `so_luong` | Gửi ưu đãi hiện hành & chính sách freeship | Khách hỏi giá sỉ >10 sản phẩm |
| `khieu_nai` | "Làm ăn kiểu gì vậy!", "Hoàn tiền ngay" | `so_dien_thoai`, `noi_dung` | Gửi câu xoa dịu + chuyển ngay cho CSKH trực | **Luôn chuyển ngay** (Ưu tiên Cao) |

### Mẫu câu Xoa dịu Cảm xúc (De-escalation Macros - VI)
- **Hàng lỗi / Vỡ hỏng**: "Dạ [Tên Shop] thành thật xin lỗi anh/chị vì sự bất tiện với đơn hàng #[MaDon] ạ. Em đã ghi nhận đầy đủ thông tin và chuyển ngay cho chuyên viên CSKH cấp cao hỗ trợ xử lý đổi mới miễn phí hoặc hoàn tiền cho mình trong vòng 15 phút tới ạ!"
- **Giao hàng chậm**: "Dạ em rất hiểu cảm giác sốt ruột khi mình chờ đơn lâu hơn dự kiến ạ. Em đã kiểm tra đơn #[MaDon] đang trên đường trung chuyển tại [Đơn vị vận chuyển] và đã gửi yêu cầu thúc đẩy giao gấp trong hôm nay cho mình ạ."
- **Ngoài giờ làm việc**: "Dạ hiện tại đã ngoài khung giờ trực của nhân viên (08:30 - 21:30). Em đã lưu mã đơn #[MaDon] vào danh sách ưu tiên, chuyên viên bên em sẽ liên hệ xử lý cho anh/chị ngay đầu giờ sáng mai ạ."

---

## 3. Machine-Readable Flow Config (YAML)

```yaml
bot_config:
  channels: [website_chat, facebook_messenger, zalo_oa]
  confidence_threshold: 0.75
  max_fallback_retries: 2
  working_hours:
    timezone: "Asia/Ho_Chi_Minh"
    schedule: "08:30-21:30"
  handoff_rules:
    triggers:
      - condition: "confidence < 0.75"
        action: "offer_human_handoff"
      - condition: "intent == 'complaint' or sentiment == 'negative'"
        action: "immediate_handoff"
        priority: "high"
      - condition: "user_requests_agent == true"
        action: "immediate_handoff"
    payload_fields: [customer_id, channel, detected_intent, order_id, transcript_summary]
    after_hours_action: "collect_phone_and_order_id_then_queue"
```
