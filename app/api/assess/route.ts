import { NextRequest, NextResponse } from 'next/server';
import { SecurityFormData, SecurityAssessment, Vulnerability, Recommendation } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const formData: SecurityFormData = await request.json();

    // Calculate security score
    let score = 100;

    // SSL scoring
    const sslScores: Record<string, number> = {
      'A+': 0, 'A': 0, 'B': -10, 'C': -25, 'D': -40, 'F': -60
    };
    score += sslScores[formData.ssl] || 0;

    // Header scoring
    const headerScores: Record<string, number> = {
      'A+': 0, 'A': 0, 'B': -8, 'C': -20, 'D': -35, 'F': -55
    };
    score += headerScores[formData.header] || 0;

    // Malware scoring
    const malwareScores: Record<string, number> = {
      'Green': 0, 'Yellow': -25, 'Red': -60
    };
    score += malwareScores[formData.malware] || 0;

    // Cookie scoring
    if (formData.cookie === 'Not Ok') score -= 20;

    // WAF scoring
    if (formData.waf === 'No') score -= 10;

    // Email scoring
    if (formData.email === 'Not Ok') score -= 10;

    // Clamp score
    score = Math.max(0, Math.min(100, score));

    // Determine overall rating
    let overall: 'Khá' | 'Trung bình' | 'Rất yếu';
    if (score >= 75) overall = 'Khá';
    else if (score >= 50) overall = 'Trung bình';
    else overall = 'Rất yếu';

    // Build vulnerabilities
    const vulnerabilities: Vulnerability[] = [];
    const recommendations: Recommendation[] = [];

    // SSL vulnerabilities
    if (['B', 'C', 'D', 'F'].includes(formData.ssl)) {
      vulnerabilities.push({
        id: 'ssl_weak',
        title: 'Mã hóa SSL/TLS yếu',
        severity: (formData.ssl === 'F' || formData.ssl === 'D') ? 'High' : 'Medium',
        evidence: `SSL/TLS Grade của bạn là ${formData.ssl}. Điều này cho thấy cấu hình mã hóa chưa đủ mạnh.`,
        recommendation_id: 'fix_ssl'
      });

      recommendations.push({
        id: 'fix_ssl',
        title: 'Nâng cấp cấu hình SSL/TLS',
        priority: (formData.ssl === 'F' || formData.ssl === 'D') ? 'High' : 'Medium',
        estimated_difficulty: 'Medium',
        estimated_cost_tier: 'Low(<1M VND/yr)',
        how_to: [
          'Cập nhật lên TLS 1.2 hoặc TLS 1.3',
          'Vô hiệu hóa các cipher suite yếu',
          'Đảm bảo chứng chỉ SSL còn hạn và từ CA uy tín',
          'Cấu hình HSTS để bắt buộc HTTPS'
        ]
      });
    }

    // Header vulnerabilities
    if (['C', 'D', 'F'].includes(formData.header)) {
      vulnerabilities.push({
        id: 'header_missing',
        title: 'Thiếu HTTP Security Headers',
        severity: formData.header === 'F' ? 'High' : 'Medium',
        evidence: `Security Headers Grade của bạn là ${formData.header}. Website thiếu các header bảo mật quan trọng.`,
        recommendation_id: 'add_headers'
      });

      recommendations.push({
        id: 'add_headers',
        title: 'Thêm HTTP Security Headers',
        priority: formData.header === 'F' ? 'High' : 'Medium',
        estimated_difficulty: 'Low',
        estimated_cost_tier: 'Free',
        how_to: [
          'Thêm Strict-Transport-Security: max-age=31536000',
          'Thêm Content-Security-Policy với chính sách phù hợp',
          'Thêm X-Frame-Options: DENY hoặc SAMEORIGIN',
          'Thêm X-Content-Type-Options: nosniff',
          'Thêm Referrer-Policy: no-referrer-when-downgrade'
        ]
      });
    }

    // Malware vulnerabilities
    if (formData.malware !== 'Green') {
      vulnerabilities.push({
        id: 'malware_detected',
        title: formData.malware === 'Red' ? 'Phát hiện mã độc hoặc bị blacklist' : 'Cảnh báo bảo mật',
        severity: formData.malware === 'Red' ? 'High' : 'Medium',
        evidence: `Trạng thái Malware của bạn là ${formData.malware}. Website có thể chứa mã độc hoặc bị đưa vào blacklist.`,
        recommendation_id: 'clean_malware'
      });

      recommendations.push({
        id: 'clean_malware',
        title: 'Quét và loại bỏ mã độc',
        priority: formData.malware === 'Red' ? 'High' : 'Medium',
        estimated_difficulty: 'Medium',
        estimated_cost_tier: 'Low(<1M VND/yr)',
        how_to: [
          'Sử dụng công cụ quét malware (Sucuri, Wordfence)',
          'Cập nhật tất cả CMS, plugin, theme lên phiên bản mới nhất',
          'Thay đổi tất cả mật khẩu quản trị',
          'Kiểm tra và xóa các file/code đáng ngờ',
          'Yêu cầu gỡ khỏi blacklist sau khi đã dọn dẹp'
        ]
      });
    }

    // Cookie vulnerabilities
    if (formData.cookie === 'Not Ok') {
      vulnerabilities.push({
        id: 'cookie_not_secure',
        title: 'Cookie phiên không an toàn',
        severity: 'High',
        evidence: 'Cookie thiếu cờ HttpOnly hoặc Secure. Dữ liệu phiên dễ bị đánh cắp qua XSS hoặc man-in-the-middle.',
        recommendation_id: 'fix_cookie'
      });

      recommendations.push({
        id: 'fix_cookie',
        title: 'Bảo mật Cookie phiên',
        priority: 'High',
        estimated_difficulty: 'Low',
        estimated_cost_tier: 'Free',
        how_to: [
          'Đặt cờ Secure=true cho tất cả cookie (chỉ truyền qua HTTPS)',
          'Đặt cờ HttpOnly=true để chống XSS',
          'Thêm SameSite=Lax hoặc Strict để chống CSRF',
          'Cấu hình trong server/framework (PHP, Node.js, .NET...)'
        ]
      });
    }

    // WAF recommendation
    if (formData.waf === 'No') {
      vulnerabilities.push({
        id: 'no_waf',
        title: 'Không có Web Application Firewall',
        severity: 'Medium',
        evidence: 'Website không sử dụng WAF hoặc CDN. Thiếu lớp bảo vệ trước các tấn công web phổ biến.',
        recommendation_id: 'add_waf'
      });

      recommendations.push({
        id: 'add_waf',
        title: 'Triển khai Web Application Firewall',
        priority: 'Medium',
        estimated_difficulty: 'Low',
        estimated_cost_tier: 'Free',
        how_to: [
          'Sử dụng Cloudflare Free plan (miễn phí, dễ cài)',
          'Hoặc dùng AWS CloudFront, Azure Front Door',
          'Bật chế độ "I\'m Under Attack" khi bị tấn công',
          'Cấu hình rate limiting và bot protection'
        ]
      });
    }

    // Email security
    if (formData.email === 'Not Ok') {
      vulnerabilities.push({
        id: 'email_not_secure',
        title: 'Email domain thiếu bảo mật',
        severity: 'Medium',
        evidence: 'Thiếu hoặc sai cấu hình SPF/DKIM/DMARC. Email dễ bị giả mạo, gây mất uy tín.',
        recommendation_id: 'fix_email'
      });

      recommendations.push({
        id: 'fix_email',
        title: 'Cấu hình SPF, DKIM, DMARC',
        priority: 'Medium',
        estimated_difficulty: 'Medium',
        estimated_cost_tier: 'Free',
        how_to: [
          'Thêm SPF record vào DNS (v=spf1 include:_spf.google.com ~all)',
          'Cấu hình DKIM signing tại mail server',
          'Thêm DMARC record (v=DMARC1; p=quarantine; rua=mailto:admin@yourdomain.com)',
          'Test lại bằng MXToolBox sau khi cấu hình'
        ]
      });
    }

    // Sort recommendations by priority
    recommendations.sort((a, b) => {
      const priorityOrder: Record<string, number> = { 'High': 0, 'Medium': 1, 'Low': 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });

    const assessment: SecurityAssessment = {
      overall,
      score,
      vulnerabilities: vulnerabilities.slice(0, 10),
      recommendations: recommendations.slice(0, 5),
      explanations: {
        why_overall: `Điểm bảo mật được tính từ 100 điểm ban đầu. SSL ${formData.ssl} (${sslScores[formData.ssl]}đ), Headers ${formData.header} (${headerScores[formData.header]}đ), Malware ${formData.malware} (${malwareScores[formData.malware]}đ), Cookie ${formData.cookie === 'Ok' ? '(0đ)' : '(-20đ)'}, WAF ${formData.waf === 'Yes' ? '(0đ)' : '(-10đ)'}, Email ${formData.email === 'Ok' ? '(0đ)' : '(-10đ)'}. Tổng điểm: ${score}/100.`,
        scoring_rule: 'Score >= 75: Khá | 50-74: Trung bình | < 50: Rất yếu'
      },
      raw_input_echo: formData
    };

    return NextResponse.json(assessment);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Có lỗi xảy ra khi phân tích dữ liệu' },
      { status: 500 }
    );
  }
}
