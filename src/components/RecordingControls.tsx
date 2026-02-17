import React from 'react';
import type { RecorderAPI } from '../hooks/useScreenRecorder';

interface RecordingControlsProps {
  recorder: RecorderAPI;
}

export const RecordingControls: React.FC<RecordingControlsProps> = ({ recorder }) => {
  const { recordingState, startRecording, stopRecording, pauseRecording, resumeRecording } = recorder;
  const { isRecording, isPaused, isSupported } = recordingState;

  if (!isSupported) {
    return (
      <div className="text-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
          <div className="text-red-800 font-semibold mb-2">Browser Not Supported</div>
          <div className="text-red-600 text-sm">
            Screen recording requires Chrome 72+, Firefox 66+, or Safari 13+
          </div>
        </div>
      </div>
    );
  }

  if (!isRecording) {
    return (
      <div className="text-center">
        <button
          onClick={startRecording}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-8 rounded-lg text-xl transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
        >
          Start Recording
        </button>
        <p className="text-gray-600 mt-4 text-sm">
          Click to select your screen or window to record
        </p>
      </div>
    );
  }

  return (
    <div className="text-center space-y-4">
      <div className="flex justify-center space-x-4">
        {isPaused ? (
          <button
            onClick={resumeRecording}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md"
          >
            Resume
          </button>
        ) : (
          <button
            onClick={pauseRecording}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md"
          >
            Pause
          </button>
        )}

        <button
          onClick={stopRecording}
          className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md"
        >
          Stop & Download
        </button>
      </div>

      <div className="text-sm text-gray-600">
        {isPaused ? 'Recording paused' : 'Recording in progress...'}
      </div>
    </div>
  );
};