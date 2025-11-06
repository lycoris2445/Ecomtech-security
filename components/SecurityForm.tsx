'use client';

import { useState } from 'react';
import { SecurityFormData } from '@/types';

interface SecurityFormProps {
  onSubmit: (data: SecurityFormData) => void;
  isLoading: boolean;
}

export default function SecurityForm({ onSubmit, isLoading }: SecurityFormProps) {
  const [formData, setFormData] = useState<SecurityFormData>({
    ssl: 'A',
    header: 'A',
    malware: 'Green',
    cookie: 'Ok',
    waf: 'Yes',
    email: 'Ok',
    cms: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Nhập kết quả scan của bạn</h2>

      {/* SSL/TLS */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          1. SSL/TLS Grade (từ SSL Labs)
        </label>
        <select
          value={formData.ssl}
          onChange={(e) => setFormData({ ...formData, ssl: e.target.value as any })}
          className="select-field"
          required
        >
          <option value="A+">A+</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
          <option value="D">D</option>
          <option value="F">F</option>
        </select>
      </div>

      {/* HTTP Headers */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          2. HTTP Security Headers Grade (từ SecurityHeaders.com)
        </label>
        <select
          value={formData.header}
          onChange={(e) => setFormData({ ...formData, header: e.target.value as any })}
          className="select-field"
          required
        >
          <option value="A+">A+</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
          <option value="D">D</option>
          <option value="F">F</option>
        </select>
      </div>

      {/* Malware */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          3. Malware & Blacklist Status (từ Sucuri)
        </label>
        <select
          value={formData.malware}
          onChange={(e) => setFormData({ ...formData, malware: e.target.value as any })}
          className="select-field"
          required
        >
          <option value="Green">Green (An toàn)</option>
          <option value="Yellow">Yellow (Cảnh báo)</option>
          <option value="Red">Red (Nguy hiểm)</option>
        </select>
      </div>

      {/* CMS */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          4. CMS phát hiện (từ WhatCMS) - Không bắt buộc
        </label>
        <input
          type="text"
          value={formData.cms}
          onChange={(e) => setFormData({ ...formData, cms: e.target.value })}
          placeholder="Ví dụ: WordPress 6.4.2"
          className="input-field"
        />
      </div>

      {/* Cookie */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          5. Cookie Security (từ Browser DevTools)
        </label>
        <select
          value={formData.cookie}
          onChange={(e) => setFormData({ ...formData, cookie: e.target.value as any })}
          className="select-field"
          required
        >
          <option value="Ok">Ok (Có HttpOnly & Secure)</option>
          <option value="Not Ok">Not Ok (Thiếu HttpOnly hoặc Secure)</option>
        </select>
      </div>

      {/* WAF */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          6. Web Application Firewall (từ BuiltWith)
        </label>
        <select
          value={formData.waf}
          onChange={(e) => setFormData({ ...formData, waf: e.target.value as any })}
          className="select-field"
          required
        >
          <option value="Yes">Yes (Có WAF/CDN)</option>
          <option value="No">No (Không có WAF)</option>
        </select>
      </div>

      {/* Email Security */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          7. Email Domain Security (từ MXToolBox)
        </label>
        <select
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value as any })}
          className="select-field"
          required
        >
          <option value="Ok">Ok (Đã cấu hình SPF/DKIM/DMARC)</option>
          <option value="Not Ok">Not Ok (Thiếu hoặc sai cấu hình)</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full text-lg py-4"
      >
        {isLoading ? '🔄 Đang phân tích...' : ' Phân tích bảo mật'}
      </button>
    </form>
  );
}
