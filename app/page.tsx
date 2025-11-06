'use client';

import { useState } from 'react';
import SecurityCard from '@/components/SecurityCard';
import SecurityForm from '@/components/SecurityForm';
import ResultsPanel from '@/components/ResultsPanel';
import { securityChecks } from '@/lib/securityChecks';
import { SecurityFormData, SecurityAssessment } from '@/types';

export default function Home() {
  const [assessment, setAssessment] = useState<SecurityAssessment | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (formData: SecurityFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/assess', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Có lỗi xảy ra khi phân tích');
      }

      const data: SecurityAssessment = await response.json();
      setAssessment(data);
      
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAssessment(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="text-4xl"></div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Self-Check Security Tool</h1>
              <p className="text-gray-600 mt-1">Công cụ tự kiểm tra bảo mật website</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Intro */}
        <section className="card mb-12 bg-white">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Công cụ này giúp bạn kiểm tra mức độ bảo mật website TMĐT
            </h2>
            <p className="text-gray-600 text-lg">
              Nhận khuyến nghị cải thiện dễ thực hiện, chi phí thấp, phù hợp cho SME
            </p>
          </div>
        </section>

        {/* Instructions */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Hướng dẫn 7 bước kiểm tra bảo mật
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {securityChecks.map((check) => (
              <SecurityCard key={check.id} check={check} />
            ))}
          </div>
        </section>

        {/* Form */}
        <section className="mb-12">
          <SecurityForm onSubmit={handleSubmit} isLoading={isLoading} />
          
          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800">❌ {error}</p>
            </div>
          )}
        </section>

        {/* Results */}
        {assessment && (
          <section id="results" className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
               Kết quả đánh giá
            </h2>
            <ResultsPanel assessment={assessment} onReset={handleReset} />
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center space-y-2">
            <p className="text-gray-600">
              <strong>⚠️ Disclaimer:</strong> Công cụ này chỉ dùng cho mục đích đánh giá bảo mật.
              Không thực hiện bất kỳ hành động tấn công nào.
            </p>
            <p className="text-gray-500 text-sm">
              Để được hỗ trợ chi tiết, vui lòng liên hệ chuyên gia bảo mật.
            </p>
            <p className="text-gray-400 text-xs mt-4">
              © 2025 Self-Check Security Tool. Made with ❤️ for SME websites.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
