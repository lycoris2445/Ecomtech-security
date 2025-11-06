# 🚀 Hướng dẫn Khởi động Nhanh

## Cài đặt và chạy dự án

### 1. Cài đặt dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Chạy development server
\`\`\`bash
npm run dev
\`\`\`

### 3. Mở trình duyệt
Truy cập: **http://localhost:3000**

---

## Hướng dẫn sử dụng cho người dùng cuối

### Bước 1: Đọc hướng dẫn 7 yếu tố bảo mật
Trang chủ hiển thị 7 card, mỗi card hướng dẫn cách scan:
1. SSL/TLS (SSL Labs)
2. HTTP Security Headers (SecurityHeaders.com)
3. Malware & Blacklist (Sucuri)
4. Phát hiện CMS (WhatCMS)
5. Bảo mật Cookies (Browser DevTools)
6. Web Application Firewall (BuiltWith)
7. Email Security (MXToolBox)

**Nhấn nút "Mở hướng dẫn chi tiết"** để xem các bước thực hiện.

### Bước 2: Thực hiện scan website
- Mở từng công cụ theo link được cung cấp
- Nhập domain của bạn (ví dụ: `example.com`)
- Ghi nhận kết quả (grade, status, màu sắc...)

### Bước 3: Nhập kết quả vào form
Kéo xuống phần **"📝 Nhập kết quả scan của bạn"**

Điền các thông tin:
- **SSL/TLS Grade**: Chọn A+, A, B, C, D, hoặc F
- **HTTP Headers Grade**: Chọn A+, A, B, C, D, hoặc F
- **Malware Status**: Chọn Green, Yellow, hoặc Red
- **CMS** (không bắt buộc): Ví dụ "WordPress 6.4.2"
- **Cookie Security**: Ok hoặc Not Ok
- **WAF**: Yes hoặc No
- **Email Security**: Ok hoặc Not Ok

### Bước 4: Nhấn "Phân tích bảo mật"
Hệ thống sẽ:
- ✅ Tính điểm bảo mật (0-100)
- 🎯 Xác định mức độ: Khá / Trung bình / Rất yếu
- 🚨 Liệt kê các lỗ hổng phát hiện
- 💡 Đưa ra khuyến nghị cải thiện

### Bước 5: Xem kết quả
Kết quả hiển thị:

**1. Đánh giá tổng thể**
- Màu xanh (Khá): ≥ 75 điểm
- Màu vàng (Trung bình): 50-74 điểm
- Màu đỏ (Rất yếu): < 50 điểm

**2. Lỗ hổng phát hiện**
- Tên lỗ hổng
- Mức độ nghiêm trọng (High/Medium/Low)
- Evidence cụ thể

**3. Khuyến nghị cải thiện**
- Tiêu đề khuyến nghị
- Mức độ ưu tiên
- Độ khó triển khai
- Chi phí ước tính
- Các bước thực hiện chi tiết

### Bước 6: Kiểm tra website khác
Nhấn nút **"🔄 Kiểm tra website khác"** để reset và nhập dữ liệu mới.

---

## Ví dụ kết quả

### Trường hợp 1: Website bảo mật tốt
**Input:**
- SSL: A+
- Headers: A
- Malware: Green
- Cookie: Ok
- WAF: Yes
- Email: Ok

**Kết quả:** 
- 🟢 **Khá** (100 điểm)
- Không có lỗ hổng nghiêm trọng
- Một số khuyến nghị nhỏ

### Trường hợp 2: Website cần cải thiện
**Input:**
- SSL: B
- Headers: C
- Malware: Yellow
- Cookie: Not Ok
- WAF: No
- Email: Not Ok

**Kết quả:**
- 🔴 **Rất yếu** (28 điểm)
- 5-6 lỗ hổng nghiêm trọng
- Khuyến nghị ưu tiên cao

---

## Build cho Production

### 1. Build
\`\`\`bash
npm run build
\`\`\`

### 2. Start production server
\`\`\`bash
npm start
\`\`\`

### 3. Deploy
Có thể deploy lên:
- **Vercel** (khuyến nghị, free)
- **Netlify**
- **AWS / Azure / Google Cloud**
- **VPS** (chạy với PM2)

### Deploy lên Vercel (Nhanh nhất)

1. Tạo tài khoản tại [vercel.com](https://vercel.com)
2. Kết nối GitHub repository
3. Vercel tự động detect Next.js và deploy
4. Domain: `your-project.vercel.app`

---

## Tích hợp AI API thực tế (Nâng cao)

Hiện tại logic phân tích đã được implement sẵn. Nếu muốn dùng AI API thực:

### Với OpenAI

1. Cài package:
\`\`\`bash
npm install openai
\`\`\`

2. Tạo file \`.env.local\`:
\`\`\`
OPENAI_API_KEY=sk-...
\`\`\`

3. Sửa \`app/api/assess/route.ts\`:
\`\`\`typescript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  const formData = await request.json();
  
  const prompt = \`
Bạn là chuyên gia bảo mật. Phân tích dữ liệu sau:
\${JSON.stringify(formData, null, 2)}

Trả về JSON theo format trong AI_PROMPT.md
  \`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      { role: "system", content: "Chuyên gia bảo mật website" },
      { role: "user", content: prompt }
    ],
    response_format: { type: "json_object" }
  });
  
  return NextResponse.json(
    JSON.parse(completion.choices[0].message.content)
  );
}
\`\`\`

### Với Anthropic Claude

\`\`\`bash
npm install @anthropic-ai/sdk
\`\`\`

File \`.env.local\`:
\`\`\`
ANTHROPIC_API_KEY=sk-ant-...
\`\`\`

---

## Troubleshooting

### Port 3000 đã được sử dụng
\`\`\`bash
# Chạy trên port khác
PORT=3001 npm run dev
\`\`\`

### Lỗi khi build
\`\`\`bash
# Xóa cache và rebuild
rm -rf .next
npm run build
\`\`\`

### Dependencies lỗi
\`\`\`bash
# Xóa và cài lại
rm -rf node_modules package-lock.json
npm install
\`\`\`

---

## Liên hệ & Hỗ trợ

- 📧 Email: support@example.com
- 💬 GitHub Issues: [Tạo issue mới](https://github.com/your-repo/issues)
- 📖 Docs: Xem `README.md` và `AI_PROMPT.md`

---

## License

MIT - Tự do sử dụng cho dự án thương mại và phi thương mại.
