# 🎨 UI/UX Flow - Self-Check Security Tool

## Trang chủ (Home Page)

\`\`\`
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  🔒  Self-Check Security Tool                                  │
│      Công cụ tự kiểm tra bảo mật website                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                            HEADER

┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   Công cụ này giúp bạn kiểm tra mức độ bảo mật website TMĐT   │
│   Nhận khuyến nghị cải thiện dễ thực hiện, chi phí thấp       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                            INTRO

┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│          📋 Hướng dẫn 7 bước kiểm tra bảo mật                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ 🔐 SSL/TLS   │  │ 🛡️ Headers   │  │ 🦠 Malware   │
│              │  │              │  │              │
│ Kiểm tra...  │  │ Kiểm tra...  │  │ Kiểm tra...  │
│              │  │              │  │              │
│ Tool: SSL... │  │ Tool: Sec... │  │ Tool: Suc... │
│              │  │              │  │              │
│ [🔽 Mở hướng │  │ [🔽 Mở hướng │  │ [🔽 Mở hướng │
│  dẫn chi tiết]│  │  dẫn chi tiết]│  │  dẫn chi tiết]│
└──────────────┘  └──────────────┘  └──────────────┘

┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ 🔍 CMS       │  │ 🍪 Cookie    │  │ 🔥 WAF       │
│ Detection    │  │ Security     │  │              │
│ ...          │  │ ...          │  │ ...          │
└──────────────┘  └──────────────┘  └──────────────┘

┌──────────────┐
│ 📧 Email     │
│ Security     │
│ ...          │
└──────────────┘

                    7 CARDS - GRID LAYOUT
\`\`\`

## Card mở rộng (Expanded)

\`\`\`
┌─────────────────────────────────────────────────────────────────┐
│ 🔐 Mã hóa kết nối (SSL/TLS)                                    │
│                                                                 │
│ Kiểm tra chứng chỉ SSL/TLS hợp lệ và cấu hình mã hóa mạnh...  │
│                                                                 │
│ Công cụ: SSL Labs ↗                                           │
│                                                                 │
│ [ 🔼 Ẩn hướng dẫn ]                                            │
│                                                                 │
│ ┌───────────────────────────────────────────────────────────┐ │
│ │ Các bước thực hiện:                                       │ │
│ │                                                           │ │
│ │ 1. Truy cập website SSL Labs                             │ │
│ │ 2. Nhập tên miền vào ô "Hostname"                        │ │
│ │ 3. Nhấn Submit và chờ vài phút                           │ │
│ │ 4. Xem Overall Rating (mong muốn: A hoặc A+)             │ │
│ │                                                           │ │
│ │ ⚠️ Lưu ý: Nếu kết quả thấp (C, D, F): Mã hóa yếu...      │ │
│ └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
\`\`\`

## Form nhập kết quả

\`\`\`
┌─────────────────────────────────────────────────────────────────┐
│ 📝 Nhập kết quả scan của bạn                                   │
│                                                                 │
│ 1. SSL/TLS Grade (từ SSL Labs)                                │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ A                                              ▼        │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│ 2. HTTP Security Headers Grade (từ SecurityHeaders.com)       │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ A                                              ▼        │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│ 3. Malware & Blacklist Status (từ Sucuri)                     │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ Green (An toàn)                                ▼        │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│ 4. CMS phát hiện (từ WhatCMS) - Không bắt buộc                │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ WordPress 6.4.2                                         │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│ 5. Cookie Security (từ Browser DevTools)                      │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ Ok (Có HttpOnly & Secure)                      ▼        │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│ 6. Web Application Firewall (từ BuiltWith)                    │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ Yes (Có WAF/CDN)                               ▼        │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│ 7. Email Domain Security (từ MXToolBox)                       │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ Ok (Đã cấu hình SPF/DKIM/DMARC)                ▼        │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│ ┌───────────────────────────────────────────────────────────┐ │
│ │           🔍 Phân tích bảo mật                           │ │
│ └───────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
\`\`\`

## Kết quả - Trường hợp "Khá" (Green)

\`\`\`
┌─────────────────────────────────────────────────────────────────┐
│             📊 Kết quả đánh giá                                │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ ║ Đánh giá tổng thể                    [ 🔄 Kiểm tra khác ]   │
│ ║                                                               │
│ ║ Khá                                                           │
│ ║ Điểm số: 100/100                                              │
│ ║                                                               │
│ ║ Score bắt đầu từ 100, tất cả yếu tố đạt chuẩn => 100 điểm    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
        🟢 XANH - BẢO MẬT TỐT

┌─────────────────────────────────────────────────────────────────┐
│ 💡 Khuyến nghị cải thiện                                       │
│                                                                 │
│ ┌───────────────────────────────────────────────────────────┐ │
│ │ Duy trì và cải tiến liên tục            [Ưu tiên: Medium]│ │
│ │                                                           │ │
│ │ Độ khó: Low                 Chi phí: Free                │ │
│ │                                                           │ │
│ │ Cách thực hiện:                                          │ │
│ │ 1. Kiểm tra định kỳ hàng tháng                           │ │
│ │ 2. Cập nhật CMS/plugin khi có bản mới                    │ │
│ │ 3. Monitor logs cho hoạt động bất thường                 │ │
│ └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
\`\`\`

## Kết quả - Trường hợp "Rất yếu" (Red)

\`\`\`
┌─────────────────────────────────────────────────────────────────┐
│ ║ Đánh giá tổng thể                    [ 🔄 Kiểm tra khác ]   │
│ ║                                                               │
│ ║ Rất yếu                                                       │
│ ║ Điểm số: 28/100                                               │
│ ║                                                               │
│ ║ Score = 100 - SSL B(-10) - Header C(-20) - Malware...        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
        🔴 ĐỎ - CẦN KHẮC PHỤC GẤP

┌─────────────────────────────────────────────────────────────────┐
│ 🚨 Lỗ hổng phát hiện                                           │
│                                                                 │
│ ┌───────────────────────────────────────────────────────────┐ │
│ │ SSL/TLS yếu                                   [ High ]   │ │
│ │ SSL Grade của bạn là B. Cấu hình mã hóa chưa đủ mạnh... │ │
│ └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌───────────────────────────────────────────────────────────┐ │
│ │ Header bảo mật thiếu                          [ High ]   │ │
│ │ Header Grade là C. Website thiếu nhiều header quan...   │ │
│ └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌───────────────────────────────────────────────────────────┐ │
│ │ Cookie phiên không an toàn                    [ High ]   │ │
│ │ Cookie thiếu cờ HttpOnly/Secure, dễ bị đánh cắp...      │ │
│ └───────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 💡 Khuyến nghị cải thiện                                       │
│                                                                 │
│ ┌───────────────────────────────────────────────────────────┐ │
│ │ Cấu hình SSL/TLS an toàn                [Ưu tiên: High] │ │
│ │                                                           │ │
│ │ Độ khó: Medium          Chi phí: Low(<1M VND/yr)         │ │
│ │                                                           │ │
│ │ Cách thực hiện:                                          │ │
│ │ 1. Cập nhật TLS 1.2+                                     │ │
│ │ 2. Chọn cipher mạnh (AES-GCM)                            │ │
│ │ 3. Vô hiệu hóa SSL 3.0, TLS 1.0, TLS 1.1                │ │
│ │ 4. Bật HSTS trong header                                 │ │
│ └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌───────────────────────────────────────────────────────────┐ │
│ │ Thêm HTTP Security Headers              [Ưu tiên: High] │ │
│ │                                                           │ │
│ │ Độ khó: Low                     Chi phí: Free            │ │
│ │                                                           │ │
│ │ Cách thực hiện:                                          │ │
│ │ 1. Thêm Strict-Transport-Security                        │ │
│ │ 2. Thêm Content-Security-Policy                          │ │
│ │ 3. Thêm X-Frame-Options: DENY                            │ │
│ │ 4. Thêm X-Content-Type-Options: nosniff                  │ │
│ └───────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
\`\`\`

## Footer

\`\`\`
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│ ⚠️ Disclaimer: Công cụ này chỉ dùng cho mục đích đánh giá      │
│ bảo mật. Không thực hiện bất kỳ hành động tấn công nào.        │
│                                                                 │
│ Để được hỗ trợ chi tiết, vui lòng liên hệ chuyên gia bảo mật.  │
│                                                                 │
│ © 2025 Self-Check Security Tool. Made with ❤️ for SME websites │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
\`\`\`

## Mobile View (Responsive)

\`\`\`
┌──────────────────────┐
│ 🔒 Self-Check        │
│    Security Tool     │
└──────────────────────┘

┌──────────────────────┐
│ Công cụ tự kiểm tra │
│ bảo mật website TMĐT│
└──────────────────────┘

┌──────────────────────┐
│ 🔐 SSL/TLS           │
│                      │
│ Kiểm tra chứng...    │
│                      │
│ Tool: SSL Labs ↗     │
│                      │
│ [🔽 Mở hướng dẫn]    │
└──────────────────────┘

┌──────────────────────┐
│ 🛡️ HTTP Headers     │
│ ...                  │
└──────────────────────┘

(Cards stack vertically)
\`\`\`

## Color Scheme

- **Primary Blue**: #2563eb (buttons, links)
- **Success Green**: #16a34a (Khá status)
- **Warning Yellow**: #f59e0b (Trung bình status)
- **Danger Red**: #dc2626 (Rất yếu status)
- **Gray Scale**: 50-900 (text, borders, backgrounds)

## Typography

- **Headings**: Bold, 1.5-2.5rem
- **Body**: Regular, 0.875-1rem
- **Small**: 0.75rem (labels, hints)
- **Font**: Inter (from Google Fonts)

## Spacing

- **Cards**: 1.5rem padding, 1.5rem gap
- **Sections**: 3rem margin bottom
- **Form fields**: 1.5rem gap
- **Button**: 0.75-1rem padding

## Interaction States

- **Hover**: Subtle shadow increase on cards
- **Active**: Darker background on buttons
- **Loading**: Spinner + disabled state
- **Expanded**: Smooth slide-down animation
- **Focus**: Blue ring on form inputs

---

## User Journey

1. **Land** → Read intro
2. **Scroll** → See 7 cards
3. **Click** → Expand card to read instructions
4. **External** → Go to scan tool (new tab)
5. **Scan** → Get results from tool
6. **Return** → Come back to website
7. **Scroll** → Find form
8. **Fill** → Enter scan results
9. **Submit** → Click analyze button
10. **Wait** → Loading state (1-2s)
11. **View** → Results appear below
12. **Read** → Overall score
13. **Review** → Vulnerabilities list
14. **Study** → Recommendations
15. **Reset** → Click to check another site

---

Thiết kế tập trung vào:
✅ **Đơn giản** - Không phức tạp
✅ **Rõ ràng** - Mỗi bước dễ hiểu
✅ **Trực quan** - Màu sắc, icons phân biệt
✅ **Hướng dẫn** - Step-by-step instructions
✅ **Actionable** - Recommendations cụ thể
