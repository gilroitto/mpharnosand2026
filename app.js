// Touch Gesture Handler
class TouchGestureHandler {
    constructor(element) {
        this.element = element;
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.touchEndX = 0;
        this.touchEndY = 0;
        this.touchStartTime = 0;
        this.touchEndTime = 0;
        
        // Thresholds
        this.swipeThreshold = 50; // Minimum distance for swipe (px)
        this.flickVelocityThreshold = 0.5; // Minimum velocity for flick (px/ms)
        
        this.init();
    }
    
    init() {
        this.element.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: true });
        this.element.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: true });
        this.element.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: true });
        
        // Also support mouse events for desktop testing
        this.element.addEventListener('mousedown', this.handleMouseDown.bind(this));
        this.element.addEventListener('mousemove', this.handleMouseMove.bind(this));
        this.element.addEventListener('mouseup', this.handleMouseUp.bind(this));
    }
    
    handleTouchStart(e) {
        this.touchStartX = e.changedTouches[0].screenX;
        this.touchStartY = e.changedTouches[0].screenY;
        this.touchStartTime = Date.now();
    }
    
    handleTouchMove(e) {
        // Can track live movement here if needed
        const currentX = e.changedTouches[0].screenX;
        const currentY = e.changedTouches[0].screenY;
        const deltaX = currentX - this.touchStartX;
        const deltaY = currentY - this.touchStartY;
        
        // Visual feedback during drag
        this.element.querySelector('.card').style.transform = 
            `translate(${deltaX * 0.3}px, ${deltaY * 0.3}px)`;
    }
    
    handleTouchEnd(e) {
        this.touchEndX = e.changedTouches[0].screenX;
        this.touchEndY = e.changedTouches[0].screenY;
        this.touchEndTime = Date.now();
        
        // Reset visual position
        this.element.querySelector('.card').style.transform = '';
        
        this.handleGesture();
    }
    
    // Mouse event handlers for desktop testing
    handleMouseDown(e) {
        this.isMouseDown = true;
        this.touchStartX = e.screenX;
        this.touchStartY = e.screenY;
        this.touchStartTime = Date.now();
    }
    
    handleMouseMove(e) {
        if (!this.isMouseDown) return;
        
        const deltaX = e.screenX - this.touchStartX;
        const deltaY = e.screenY - this.touchStartY;
        
        this.element.querySelector('.card').style.transform = 
            `translate(${deltaX * 0.3}px, ${deltaY * 0.3}px)`;
    }
    
    handleMouseUp(e) {
        if (!this.isMouseDown) return;
        
        this.isMouseDown = false;
        this.touchEndX = e.screenX;
        this.touchEndY = e.screenY;
        this.touchEndTime = Date.now();
        
        this.element.querySelector('.card').style.transform = '';
        
        this.handleGesture();
    }
    
    handleGesture() {
        const deltaX = this.touchEndX - this.touchStartX;
        const deltaY = this.touchEndY - this.touchStartY;
        const deltaTime = this.touchEndTime - this.touchStartTime;
        
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const velocity = distance / deltaTime;
        
        const absX = Math.abs(deltaX);
        const absY = Math.abs(deltaY);
        
        let direction = null;
        let gestureType = null;
        
        // Determine if it's a swipe or flick
        if (distance >= this.swipeThreshold) {
            if (velocity >= this.flickVelocityThreshold) {
                gestureType = 'Flick';
            } else {
                gestureType = 'Swipe';
            }
            
            // Determine direction
            if (absX > absY) {
                direction = deltaX > 0 ? 'Right' : 'Left';
            } else {
                direction = deltaY > 0 ? 'Down' : 'Up';
            }
            
            // Trigger animation
            this.animateGesture(direction.toLowerCase());
            
            // Update UI
            this.updateDebugInfo(direction, distance, velocity, gestureType);
            
            // Dispatch custom event
            this.element.dispatchEvent(new CustomEvent('gesture', {
                detail: {
                    direction,
                    distance,
                    velocity,
                    type: gestureType,
                    deltaX,
                    deltaY,
                    deltaTime
                }
            }));
        }
    }
    
    animateGesture(direction) {
        const card = this.element.querySelector('.card');
        
        // Remove all animation classes
        card.classList.remove('swipe-left', 'swipe-right', 'swipe-up', 'swipe-down');
        
        // Force reflow to restart animation
        void card.offsetWidth;
        
        // Add new animation class
        card.classList.add(`swipe-${direction}`);
    }
    
    updateDebugInfo(direction, distance, velocity, type) {
        document.getElementById('direction').textContent = direction;
        document.getElementById('distance').textContent = Math.round(distance);
        document.getElementById('velocity').textContent = velocity.toFixed(2);
        document.getElementById('type').textContent = type;
    }
}

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    const swipeArea = document.getElementById('swipe-area');
    
    // Only initialize gesture handler if swipe area exists
    if (swipeArea) {
        const gestureHandler = new TouchGestureHandler(swipeArea);
        
        // Listen for custom gesture events
        swipeArea.addEventListener('gesture', (e) => {
            console.log('Gesture detected:', e.detail);
            
            // You can add custom logic here based on the gesture
            // For example:
            // if (e.detail.direction === 'Left' && e.detail.type === 'Flick') {
            //     // Navigate to next page
            // }
        });
    }
    
    // Handle clickable area links
    const areaLinks = document.querySelectorAll('.area-link');
    areaLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const topic = link.getAttribute('data-topic');
            console.log('Area clicked:', topic);
            // Link will navigate naturally, but you can add custom logic here if needed
        });
    });
});
