'use client';

import { useState } from 'react';
import { SecurityCheckCard } from '@/types';

interface SecurityCardProps {
  check: SecurityCheckCard;
}

export default function SecurityCard({ check }: SecurityCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{check.title}</h3>
        <p className="text-gray-600 text-sm mb-3">{check.description}</p>
        
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm font-medium text-gray-700">Công cụ:</span>
          {check.toolUrl !== '#' ? (
            <a 
              href={check.toolUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline text-sm font-medium"
            >
              {check.toolName} ↗
            </a>
          ) : (
            <span className="text-gray-900 text-sm font-medium">{check.toolName}</span>
          )}
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="btn-secondary text-sm w-full sm:w-auto"
        >
          {isExpanded ? '🔼 Ẩn hướng dẫn' : '🔽 Mở hướng dẫn chi tiết'}
        </button>
      </div>

      {isExpanded && (
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-gray-900 mb-3">Các bước thực hiện:</h4>
          <ol className="list-decimal list-inside space-y-2 mb-4">
            {check.instructions.map((instruction, idx) => (
              <li key={idx} className="text-gray-700 text-sm">{instruction}</li>
            ))}
          </ol>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded">
            <p className="text-sm text-yellow-800">
              <strong>⚠️ Lưu ý:</strong> {check.warningText}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
