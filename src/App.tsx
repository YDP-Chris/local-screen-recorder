import { useScreenRecorder } from './hooks/useScreenRecorder';
import { RecordingControls } from './components/RecordingControls';
import { RecordingDisplay } from './components/RecordingDisplay';
import { RecordingHistory } from './components/RecordingHistory';
import { ErrorMessage } from './components/ErrorMessage';

function App() {
  const recorder = useScreenRecorder();
  const { recordingState, clearError } = recorder;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Local Screen Recorder
          </h1>
          <p className="text-gray-600">
            Record your screen with no limits, no accounts, and complete privacy
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <ErrorMessage error={recordingState.error || ''} onDismiss={clearError} />

          <RecordingDisplay recordingState={recordingState} />

          <RecordingControls recorder={recorder} />

          {!recordingState.isRecording && (
            <div className="mt-8 text-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Unlimited Duration</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  <span>Complete Privacy</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  <span>Local Download</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <RecordingHistory />

        <div className="mt-12 text-center text-sm text-gray-500">
          <p>
            Works in Chrome 72+, Firefox 66+, Safari 13+. All processing happens locally in your browser.
          </p>
          <p className="mt-2">
            No accounts, no cloud storage, no tracking. Your recordings stay private.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
