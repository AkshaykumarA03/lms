/**
 * Video Demo Generator
 * Generates a canvas-based video demonstration for certificate section
 */

(function() {
    // Initialize video fallback on page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initVideoFallback);
    } else {
        initVideoFallback();
    }

    function initVideoFallback() {
        const videoElements = document.querySelectorAll('.video-player video');
        
        videoElements.forEach(video => {
            video.addEventListener('error', function(e) {
                console.log('Video file not found, using fallback display');
                // Fallback is already in HTML
            });
        });
    }

    // Helper function to create a test video (if needed)
    window.createTestVideo = function() {
        const canvas = document.createElement('canvas');
        canvas.width = 1280;
        canvas.height = 720;
        const ctx = canvas.getContext('2d');

        // Create animation frames
        const frames = [];
        for (let i = 0; i < 120; i++) { // 120 frames for 2 seconds at 60fps
            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = canvas.width;
            tempCanvas.height = canvas.height;
            const tempCtx = tempCanvas.getContext('2d');

            // Draw background gradient
            const gradient = tempCtx.createLinearGradient(0, 0, canvas.width, canvas.height);
            gradient.addColorStop(0, '#667eea');
            gradient.addColorStop(1, '#764ba2');
            tempCtx.fillStyle = gradient;
            tempCtx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw text
            tempCtx.fillStyle = 'white';
            tempCtx.font = 'bold 80px Arial';
            tempCtx.textAlign = 'center';
            tempCtx.textBaseline = 'middle';
            
            // Animated text
            const opacity = Math.sin(i * Math.PI / 60) * 0.5 + 0.5;
            tempCtx.globalAlpha = opacity;
            tempCtx.fillText('Certificate Program', canvas.width / 2, canvas.height / 2 - 100);
            
            tempCtx.globalAlpha = 1;
            tempCtx.font = '40px Arial';
            tempCtx.fillText('How to Earn Your Credentials', canvas.width / 2, canvas.height / 2 + 50);
            
            frames.push(tempCanvas);
        }

        return frames;
    };
})();
