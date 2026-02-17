import React from 'react';
import type { RecordingState } from '../hooks/useScreenRecorder';

interface RecordingDisplayProps {
  recordingState: RecordingState;
}

export const RecordingDisplay: React.FC<RecordingDisplayProps> = ({ recordingState }) => {
  const { isRecording, isPaused, duration } = recordingState;

  const formatDuration = (seconds: number): string => {
    if (seconds < 3600) {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    } else {
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const remainingSeconds = seconds % 60;
      return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
  };

  if (!isRecording) {
    return null;
  }

  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center space-x-3 mb-4">
        <div
          className={`w-4 h-4 rounded-full ${isPaused ? 'bg-yellow-500' : 'bg-red-500 recording-pulse'
            }`}
        />
        <span className="text-2xl font-mono font-bold text-gray-800">
          {formatDuration(duration)}
        </span>
      </div>

      <div className="text-sm text-gray-600">
        {isPaused ? (
          <span className="flex items-center justify-center space-x-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span>Recording Paused</span>
          </span>
        ) : (
          <span className="flex items-center justify-center space-x-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            <span>Recording Active</span>
          </span>
        )}
      </div>

      {duration > 300 && ( // Show warning after 5 minutes
        <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <div className="text-yellow-800 text-sm">
            Long recording detected. Large files may take time to process when you stop recording.
          </div>
        </div>
      )}
    </div>
  );
};