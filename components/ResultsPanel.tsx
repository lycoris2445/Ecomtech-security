'use client';

import { SecurityAssessment } from '@/types';

interface ResultsPanelProps {
  assessment: SecurityAssessment;
  onReset: () => void;
}

export default function ResultsPanel({ assessment, onReset }: ResultsPanelProps) {
  const getOverallColor = (overall: string) => {
    switch (overall) {
      case 'Khá':
        return 'bg-green-100 border-green-500 text-green-800';
      case 'Trung bình':
        return 'bg-yellow-100 border-yellow-500 text-yellow-800';
      case 'Rất yếu':
        return 'bg-red-100 border-red-500 text-red-800';
      default:
        return 'bg-gray-100 border-gray-500 text-gray-800';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <div className={`card border-l-4 ${getOverallColor(assessment.overall)}`}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold mb-2">Đánh giá tổng thể</h2>
            <p className="text-3xl font-bold">{assessment.overall}</p>
            <p className="text-lg mt-1">Điểm số: {assessment.score}/100</p>
          </div>
          <button onClick={onReset} className="btn-secondary">
            Kiểm tra website khác
          </button>
        </div>
        <div className="mt-4 p-4 bg-white bg-opacity-50 rounded-lg">
          <p className="text-sm">{assessment.explanations.why_overall}</p>
        </div>
      </div>

      {/* Vulnerabilities */}
      {assessment.vulnerabilities.length > 0 && (
        <div className="card">
          <h3 className="text-xl font-bold text-gray-900 mb-4">🚨 Lỗ hổng phát hiện</h3>
          <div className="space-y-3">
            {assessment.vulnerabilities.map((vuln) => (
              <div key={vuln.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <h4 className="font-semibold text-gray-900">{vuln.title}</h4>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(vuln.severity)}`}>
                    {vuln.severity}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-2">{vuln.evidence}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {assessment.recommendations.length > 0 && (
        <div className="card">
          <h3 className="text-xl font-bold text-gray-900 mb-4"> Khuyến nghị cải thiện</h3>
          <div className="space-y-4">
            {assessment.recommendations.map((rec) => (
              <div key={rec.id} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
                  <h4 className="font-semibold text-gray-900">{rec.title}</h4>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityColor(rec.priority)}`}>
                    Ưu tiên: {rec.priority}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3 text-sm">
                  <div>
                    <span className="font-medium">Độ khó:</span> {rec.estimated_difficulty}
                  </div>
                  <div>
                    <span className="font-medium">Chi phí:</span> {rec.estimated_cost_tier}
                  </div>
                </div>

                <div className="mt-3">
                  <p className="font-medium text-gray-900 mb-2">Cách thực hiện:</p>
                  <ol className="list-decimal list-inside space-y-1">
                    {rec.how_to.map((step, idx) => (
                      <li key={idx} className="text-sm text-gray-700">{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
