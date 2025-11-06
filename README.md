# Self-Check Security Tool

🔒 Landing page đơn giản giúp chủ website SME tự kiểm tra mức độ bảo mật

## Tính năng

- ✅ Hướng dẫn chi tiết 7 yếu tố bảo mật quan trọng
- 🔍 Form nhập kết quả scan từ các công cụ miễn phí
- 🤖 Phân tích tự động bằng AI
- 📊 Báo cáo đánh giá trực quan với điểm số và mức độ
- 💡 Khuyến nghị cải thiện cụ thể, dễ triển khai

## Các công cụ scan được hỗ trợ

1. **SSL Labs** - Kiểm tra mã hóa SSL/TLS
2. **SecurityHeaders.com** - Kiểm tra HTTP Security Headers
3. **Sucuri SiteCheck** - Phát hiện malware & blacklist
4. **WhatCMS** - Phát hiện CMS & lỗ hổng
5. **Browser DevTools** - Kiểm tra bảo mật Cookies
6. **BuiltWith** - Kiểm tra WAF/CDN
7. **MXToolBox** - Kiểm tra Email Security (SPF/DKIM/DMARC)

## Cài đặt

### Yêu cầu

- Node.js 18.17 trở lên
- npm hoặc yarn

### Các bước cài đặt

1. Cài đặt dependencies:

\`\`\`bash
npm install
\`\`\`

2. Chạy development server:

\`\`\`bash
npm run dev
\`\`\`

3. Mở trình duyệt tại [http://localhost:3000](http://localhost:3000)

## Build cho Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Cấu trúc thư mục

\`\`\`
├── app/
│   ├── api/
│   │   └── assess/
│   │       └── route.ts          # API endpoint phân tích bảo mật
│   ├── layout.tsx                # Layout chính
│   ├── page.tsx                  # Trang chủ
│   └── globals.css              # CSS toàn cục
├── components/
│   ├── SecurityCard.tsx         # Card hướng dẫn từng bước
│   ├── SecurityForm.tsx         # Form nhập kết quả scan
│   └── ResultsPanel.tsx         # Hiển thị kết quả đánh giá
├── lib/
│   └── securityChecks.ts        # Dữ liệu 7 yếu tố bảo mật
├── types/
│   └── index.ts                 # TypeScript types
└── package.json
\`\`\`

## Công nghệ sử dụng

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **App Router** - Routing mới của Next.js

## Tích hợp AI API (Tùy chọn)

Hiện tại, logic phân tích được implement trực tiếp trong API route. Bạn có thể tích hợp AI API thực tế bằng cách:

1. Tạo file `.env.local`:

\`\`\`env
OPENAI_API_KEY=your_api_key_here
# hoặc
ANTHROPIC_API_KEY=your_api_key_here
\`\`\`

2. Sửa file \`app/api/assess/route.ts\` để gọi AI API:

\`\`\`typescript
// Ví dụ với OpenAI
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  const formData = await request.json();
  
  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      {
        role: "system",
        content: "Bạn là chuyên gia bảo mật website..."
      },
      {
        role: "user",
        content: JSON.stringify(formData)
      }
    ],
  });
  
  // Parse và return kết quả
}
\`\`\`

## PROMPT cho AI

File README bao gồm prompt chi tiết để gửi cho AI API. Xem phần "Prompt Template" trong code.

### Input JSON Format

\`\`\`json
{
  "ssl": "A+|A|B|C|D|F",
  "header": "A+|A|B|C|D|F",
  "malware": "Green|Yellow|Red",
  "cookie": "Ok|Not Ok",
  "waf": "Yes|No",
  "email": "Ok|Not Ok"
}
\`\`\`

### Output JSON Format

\`\`\`json
{
  "overall": "Rất yếu|Trung bình|Khá",
  "score": 0-100,
  "vulnerabilities": [...],
  "recommendations": [...],
  "explanations": {...}
}
\`\`\`

## Quy tắc tính điểm

- **Điểm ban đầu**: 100
- **SSL/TLS**: A+/A (0đ), B (-10đ), C (-25đ), D (-40đ), F (-60đ)
- **Headers**: A+/A (0đ), B (-8đ), C (-20đ), D (-35đ), F (-55đ)
- **Malware**: Green (0đ), Yellow (-25đ), Red (-60đ)
- **Cookie**: Ok (0đ), Not Ok (-20đ)
- **WAF**: Yes (0đ), No (-10đ)
- **Email**: Ok (0đ), Not Ok (-10đ)

### Phân loại

- **≥ 75 điểm**: Khá 🟢
- **50-74 điểm**: Trung bình 🟡
- **< 50 điểm**: Rất yếu 🔴

## License

MIT

## Hỗ trợ

Để được hỗ trợ, vui lòng tạo issue trên GitHub hoặc liên hệ team.
