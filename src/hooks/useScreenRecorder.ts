import { useState, useRef, useCallback } from 'react';

export interface RecordingState {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  error: string | null;
  isSupported: boolean;
}

export interface RecorderAPI {
  startRecording: () => Promise<void>;
  stopRecording: () => Promise<void>;
  pauseRecording: () => void;
  resumeRecording: () => void;
  recordingState: RecordingState;
  clearError: () => void;
}

export const useScreenRecorder = (): RecorderAPI => {
  const [recordingState, setRecordingState] = useState<RecordingState>({
    isRecording: false,
    isPaused: false,
    duration: 0,
    error: null,
    isSupported: typeof navigator !== 'undefined' &&
                 'mediaDevices' in navigator &&
                 'getDisplayMedia' in navigator.mediaDevices &&
                 'MediaRecorder' in window
  });

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedDurationRef = useRef<number>(0);

  const updateDuration = useCallback(() => {
    if (recordingState.isRecording && !recordingState.isPaused) {
      const now = Date.now();
      const elapsed = now - startTimeRef.current - pausedDurationRef.current;
      setRecordingState(prev => ({
        ...prev,
        duration: Math.floor(elapsed / 1000)
      }));
    }
  }, [recordingState.isRecording, recordingState.isPaused]);

  const startTimer = useCallback(() => {
    timerRef.current = window.setInterval(updateDuration, 1000);
  }, [updateDuration]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const cleanupResources = useCallback(() => {
    stopTimer();

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    mediaRecorderRef.current = null;

    chunksRef.current = [];
    pausedDurationRef.current = 0;
  }, [stopTimer]);

  const downloadRecording = useCallback((blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const timestamp = new Date().toISOString()
      .replace(/[:T]/g, '-')
      .replace(/\..+/, '')
      .replace(/-/g, (_, offset) => offset < 10 ? '-' : '');

    const filename = `recording-${timestamp}.webm`;

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Cleanup the URL after a short delay
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    // Save to history
    const historyEntry = {
      id: crypto.randomUUID(),
      filename,
      duration: recordingState.duration,
      timestamp: new Date().toISOString(),
      fileSize: blob.size
    };

    const existingHistory = JSON.parse(localStorage.getItem('recordingHistory') || '[]');
    localStorage.setItem('recordingHistory', JSON.stringify([historyEntry, ...existingHistory]));
  }, [recordingState.duration]);

  const startRecording = useCallback(async () => {
    if (!recordingState.isSupported) {
      setRecordingState(prev => ({
        ...prev,
        error: 'Screen recording is not supported in this browser. Please use Chrome 72+, Firefox 66+, or Safari 13+.'
      }));
      return;
    }

    try {
      setRecordingState(prev => ({ ...prev, error: null }));

      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          width: { ideal: 1920 },
          height: { ideal: 1080 },
          frameRate: { ideal: 30 }
        },
        audio: false
      });

      streamRef.current = stream;
      chunksRef.current = [];

      // Check for WebM support, fallback to available format
      const options: MediaRecorderOptions = {};
      if (MediaRecorder.isTypeSupported('video/webm;codecs=vp9')) {
        options.mimeType = 'video/webm;codecs=vp9';
      } else if (MediaRecorder.isTypeSupported('video/webm;codecs=vp8')) {
        options.mimeType = 'video/webm;codecs=vp8';
      } else if (MediaRecorder.isTypeSupported('video/webm')) {
        options.mimeType = 'video/webm';
      }

      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.addEventListener('dataavailable', (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      });

      mediaRecorder.addEventListener('stop', () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        downloadRecording(blob);
        cleanupResources();

        setRecordingState(prev => ({
          ...prev,
          isRecording: false,
          isPaused: false,
          duration: 0
        }));
      });

      mediaRecorder.addEventListener('error', (event) => {
        console.error('MediaRecorder error:', event);
        setRecordingState(prev => ({
          ...prev,
          error: 'Recording failed. Please try again.',
          isRecording: false,
          isPaused: false
        }));
        cleanupResources();
      });

      // Handle stream ending (user stopped sharing)
      stream.getVideoTracks()[0].addEventListener('ended', () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
          mediaRecorderRef.current.stop();
        }
      });

      startTimeRef.current = Date.now();
      pausedDurationRef.current = 0;

      mediaRecorder.start(1000); // Collect data every second
      startTimer();

      setRecordingState(prev => ({
        ...prev,
        isRecording: true,
        isPaused: false,
        duration: 0
      }));

    } catch (error) {
      console.error('Error starting recording:', error);

      let errorMessage = 'Failed to start recording. ';
      if (error instanceof Error) {
        if (error.name === 'NotAllowedError') {
          errorMessage += 'Screen capture permission was denied. Please allow screen sharing and try again.';
        } else if (error.name === 'NotSupportedError') {
          errorMessage += 'Screen recording is not supported in this browser.';
        } else {
          errorMessage += error.message;
        }
      }

      setRecordingState(prev => ({
        ...prev,
        error: errorMessage,
        isRecording: false,
        isPaused: false
      }));

      cleanupResources();
    }
  }, [recordingState.isSupported, downloadRecording, cleanupResources, startTimer]);

  const stopRecording = useCallback(async () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  }, []);

  const pauseRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.pause();
      stopTimer();

      setRecordingState(prev => ({
        ...prev,
        isPaused: true
      }));
    }
  }, [stopTimer]);

  const resumeRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'paused') {
      const pauseStart = Date.now();

      mediaRecorderRef.current.resume();
      startTimer();

      // Track paused duration to maintain accurate total duration
      pausedDurationRef.current += Date.now() - pauseStart;

      setRecordingState(prev => ({
        ...prev,
        isPaused: false
      }));
    }
  }, [startTimer]);

  const clearError = useCallback(() => {
    setRecordingState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    recordingState,
    clearError
  };
};