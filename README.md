# Mobile Touch Gesture Project

A vanilla JavaScript mobile web project with swipe and flick gesture support.

## Features

- ✨ **Swipe Detection** - Recognizes left, right, up, and down swipes
- 🚀 **Flick Recognition** - Differentiates between slow swipes and fast flicks
- 📱 **Mobile Optimized** - Full touch event support with proper viewport settings
- 🖱️ **Desktop Testing** - Mouse event support for testing on desktop browsers
- 🎨 **Visual Feedback** - Real-time animations and gesture information display

## Getting Started

### Option 1: Node.js Server (Recommended)
```bash
# Install dependencies (none required - uses built-in Node modules)
npm start
```

The server will start at `http://localhost:3000`

### Option 2: Direct File Access
Simply open `index.html` in your browser.

### Option 3: Other Local Servers
```bash
# Python 3
python -m http.server 8000

# Or using npx
npx http-server -p 8000
```

## How It Works

### Touch Event Flow
1. **touchstart** - Records initial touch position and timestamp
2. **touchmove** - Provides visual feedback during drag
3. **touchend** - Calculates gesture type, direction, and velocity

### Gesture Detection
- **Swipe**: Touch movement > 50px with velocity < 0.5 px/ms
- **Flick**: Touch movement > 50px with velocity ≥ 0.5 px/ms
- **Direction**: Determined by comparing horizontal vs vertical delta

### Customization

You can adjust gesture thresholds in `app.js`:

```javascript
this.swipeThreshold = 50; // Minimum distance (px)
this.flickVelocityThreshold = 0.5; // Minimum velocity (px/ms)
```

### Using Gesture Events

Listen for custom gesture events:

```javascript
swipeArea.addEventListener('gesture', (e) => {
    const { direction, distance, velocity, type } = e.detail;
    
    if (direction === 'Left' && type === 'Flick') {
        // Your custom logic here
    }
});
```

## Browser Support

Works on all modern browsers with touch support:
- iOS Safari 10+
- Chrome Mobile
- Firefox Mobile
- Edge Mobile

## Next Steps

- Add multi-touch support (pinch, rotate)
- Implement gesture history tracking
- Create swipeable carousel/slider
- Add haptic feedback for supported devices

## License

MIT - Feel free to use in your projects!
