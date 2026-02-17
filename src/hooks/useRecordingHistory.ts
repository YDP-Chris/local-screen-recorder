import { useState, useEffect } from 'react';

export interface RecordingHistoryEntry {
  id: string;
  filename: string;
  duration: number;
  timestamp: string;
  fileSize?: number;
}

export const useRecordingHistory = () => {
  const [history, setHistory] = useState<RecordingHistoryEntry[]>([]);

  useEffect(() => {
    const loadHistory = () => {
      try {
        const stored = localStorage.getItem('recordingHistory');
        if (stored) {
          setHistory(JSON.parse(stored));
        }
      } catch (error) {
        console.error('Error loading recording history:', error);
      }
    };

    loadHistory();

    // Listen for storage changes from other tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'recordingHistory') {
        loadHistory();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem('recordingHistory');
    setHistory([]);
  };

  const removeEntry = (id: string) => {
    const newHistory = history.filter(entry => entry.id !== id);
    localStorage.setItem('recordingHistory', JSON.stringify(newHistory));
    setHistory(newHistory);
  };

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

  const formatFileSize = (bytes?: number): string => {
    if (!bytes) return 'Unknown size';

    const units = ['B', 'KB', 'MB', 'GB'];
    let size = bytes;
    let unitIndex = 0;

    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024;
      unitIndex++;
    }

    return `${size.toFixed(1)} ${units[unitIndex]}`;
  };

  const formatTimestamp = (timestamp: string): string => {
    try {
      const date = new Date(timestamp);
      return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'Unknown date';
    }
  };

  return {
    history,
    clearHistory,
    removeEntry,
    formatDuration,
    formatFileSize,
    formatTimestamp
  };
};