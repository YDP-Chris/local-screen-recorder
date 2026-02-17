import React from 'react';
import { useRecordingHistory } from '../hooks/useRecordingHistory';

export const RecordingHistory: React.FC = () => {
  const { history, clearHistory, removeEntry, formatDuration, formatFileSize, formatTimestamp } = useRecordingHistory();

  if (history.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 bg-gray-50 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Recording History</h3>
        <button
          onClick={clearHistory}
          className="text-sm text-red-600 hover:text-red-800 underline"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-3">
        {history.map((entry) => (
          <div
            key={entry.id}
            className="bg-white rounded-lg p-4 border border-gray-200 hover:border-gray-300 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="font-medium text-gray-900 mb-1">
                  {entry.filename}
                </div>
                <div className="text-sm text-gray-600 space-x-4">
                  <span>{formatDuration(entry.duration)}</span>
                  <span>{formatFileSize(entry.fileSize)}</span>
                  <span>{formatTimestamp(entry.timestamp)}</span>
                </div>
              </div>

              <button
                onClick={() => removeEntry(entry.id)}
                className="text-gray-400 hover:text-red-600 ml-4"
                aria-label="Remove recording from history"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-xs text-gray-500">
        Files are downloaded to your device. This history is stored locally in your browser.
      </div>
    </div>
  );
};