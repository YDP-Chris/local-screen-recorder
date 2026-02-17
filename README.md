# Local Screen Recorder

A privacy-first, browser-based screen recorder that eliminates the limitations of tools like Loom while keeping all your recordings completely local.

## Features

- **Unlimited Recording** - No 5-minute limits or video caps
- **Complete Privacy** - All processing happens locally in your browser
- **No Accounts Required** - Start recording immediately
- **Local Downloads** - Files save directly to your device
- **Recording History** - Track your past recordings with duration and file size
- **Mobile Responsive** - Works on all screen sizes
- **Modern Browser Support** - Chrome 72+, Firefox 66+, Safari 13+

## How It Works

1. **Click "Start Recording"** - Browser prompts you to select your screen or window
2. **Record Away** - No time limits, pause/resume as needed
3. **Stop & Download** - Recording automatically downloads as WebM file
4. **Complete Privacy** - No data ever leaves your device

## Browser Compatibility

| Browser | Version | Support |
|---------|---------|---------|
| Chrome  | 72+     | ✅ Full |
| Firefox | 66+     | ✅ Full |
| Safari  | 13+     | ✅ Full |
| Edge    | 79+     | ✅ Full |

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Technical Details

- **Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS
- **Recording**: MediaRecorder API with getDisplayMedia()
- **File Format**: WebM (with VP9/VP8 codec fallback)
- **Storage**: Browser localStorage for recording history only
- **No Backend**: Completely client-side application

## Privacy & Security

- **Zero Data Collection**: No analytics, tracking, or data collection
- **Local Processing**: All recording happens in your browser memory
- **No Cloud Storage**: Files download directly to your device
- **No Network Requests**: Application works offline after initial load
- **Browser Permissions**: Only requests screen capture when recording

## File Management

- **Auto-naming**: Files named as `recording-YYYY-MM-DD-HHMMSS.webm`
- **Local History**: Recording metadata stored in localStorage
- **No File Retention**: Video files only exist during recording/download
- **Size Warnings**: Alerts for very long recordings that may impact browser memory

## Error Handling

- **Permission Denied**: Clear instructions to re-enable screen sharing
- **Browser Incompatibility**: Helpful upgrade suggestions
- **Recording Failures**: Graceful error messages with retry options
- **Memory Management**: Automatic cleanup of streams and temporary data

## Development

The application is built with modern React patterns:

- **Custom Hooks**: `useScreenRecorder` for recording logic, `useRecordingHistory` for persistence
- **Component Architecture**: Modular components for controls, display, history, and errors
- **TypeScript**: Full type safety for recording states and API interfaces
- **Responsive Design**: Mobile-first approach with touch-friendly controls

## Use Cases

- **Demo Recording**: Capture product demos without time limits
- **Tutorial Creation**: Record step-by-step tutorials locally
- **Bug Reporting**: Create screen recordings for issue tracking
- **Personal Archive**: Record important screen content privately
- **Presentation Capture**: Save presentations for later review

## Why Local Screen Recorder?

**vs. Loom:**
- ✅ No 5-minute recording limit
- ✅ No 25-video storage cap
- ✅ Complete privacy (no cloud upload)
- ✅ Free forever

**vs. OBS:**
- ✅ No software installation required
- ✅ Simple one-click recording
- ✅ Works in any browser
- ✅ Mobile-friendly interface

**vs. Built-in Screen Recording:**
- ✅ Cross-platform compatibility
- ✅ Recording history tracking
- ✅ Pause/resume functionality
- ✅ Consistent experience across devices

## License

This project is open source and available under the MIT License.

## Support

Since this is a client-side application, support is community-based. The application includes comprehensive error messages and browser compatibility detection to help troubleshoot issues.

For the best experience:
- Use the latest version of Chrome, Firefox, or Safari
- Ensure you have sufficient memory for longer recordings
- Grant screen capture permissions when prompted