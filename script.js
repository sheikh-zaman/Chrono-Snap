// Era selector and photo transformation functionality

document.addEventListener('DOMContentLoaded', function() {
    const eraSelect = document.getElementById('era-select');
    const photoUpload = document.getElementById('photo-upload');
    const beforePhoto = document.getElementById('before-photo');
    const afterPhoto = document.getElementById('after-photo');
    const timeSlider = document.getElementById('time-slider');
    
    let uploadedImage = null;
    let currentEra = '1920s';
    
    // Era selector change handler
    eraSelect.addEventListener('change', function() {
        currentEra = this.value;
        updateTransformation();
        showEraEffect();
    });
    
    // Photo upload handler
    photoUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                uploadedImage = event.target.result;
                displayBeforePhoto(uploadedImage);
                updateTransformation();
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Display uploaded photo in before section
    function displayBeforePhoto(imageSrc) {
        const img = document.createElement('img');
        img.src = imageSrc;
        img.alt = 'Your selfie';
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        beforePhoto.innerHTML = '';
        beforePhoto.appendChild(img);
        beforePhoto.style.cursor = 'default';
    }
    
    // Update transformation based on era
    function updateTransformation() {
        if (!uploadedImage) {
            // Show placeholder if no image uploaded
            afterPhoto.innerHTML = `
                <i class="bi bi-magic placeholder-icon"></i>
                <p class="placeholder-text">Your historical portrait</p>
            `;
            return;
        }
        
        // Display image with era-specific CSS filters
        const img = document.createElement('img');
        img.src = uploadedImage;
        img.alt = 'Historical portrait';
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        
        // Apply era-specific CSS filters
        const filter = getEraFilter(currentEra);
        img.style.filter = filter;
        
        // Add vintage grain effect using pseudo-element
        afterPhoto.innerHTML = '';
        afterPhoto.appendChild(img);
        afterPhoto.style.position = 'relative';
        
        // Add grain overlay
        const grainOverlay = document.createElement('div');
        grainOverlay.style.position = 'absolute';
        grainOverlay.style.top = '0';
        grainOverlay.style.left = '0';
        grainOverlay.style.width = '100%';
        grainOverlay.style.height = '100%';
        grainOverlay.style.backgroundImage = 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.1\'/%3E%3C/svg%3E")';
        grainOverlay.style.pointerEvents = 'none';
        grainOverlay.style.mixBlendMode = 'overlay';
        afterPhoto.appendChild(grainOverlay);
    }
    
    // Get CSS filter string for each era
    function getEraFilter(era) {
        const filters = {
            '1920s': 'sepia(80%) contrast(1.1) brightness(0.9) saturate(0.8)',
            '1930s': 'grayscale(100%) contrast(1.2) brightness(0.85)',
            '1940s': 'sepia(60%) contrast(1.15) brightness(0.9)',
            '1950s': 'contrast(1.1) brightness(1.05) saturate(1.2) hue-rotate(-5deg)',
            '1960s': 'contrast(1.15) brightness(1.1) saturate(1.3) hue-rotate(10deg)',
            '1970s': 'contrast(1.2) brightness(1.05) saturate(1.4) hue-rotate(15deg)',
            '1980s': 'contrast(1.3) brightness(1.1) saturate(1.5) hue-rotate(-10deg)',
            '1990s': 'grayscale(30%) contrast(1.1) brightness(0.95) saturate(0.7)'
        };
        return filters[era] || filters['1920s'];
    }
    
    // Time slider handler for before/after reveal
    timeSlider.addEventListener('input', function() {
        const value = this.value;
        const beforeFrame = document.querySelector('.before-photo');
        const afterFrame = document.querySelector('.after-photo');
        
        // Create a dramatic reveal effect
        // At 0%: show only before, at 100%: show only after
        const beforeOpacity = 1 - (value / 100);
        const afterOpacity = value / 100;
        
        // Scale effect for emphasis
        const beforeScale = 0.9 + (beforeOpacity * 0.1);
        const afterScale = 0.9 + (afterOpacity * 0.1);
        
        beforeFrame.style.opacity = Math.max(0.3, beforeOpacity);
        afterFrame.style.opacity = Math.max(0.3, afterOpacity);
        beforeFrame.style.transform = `scale(${beforeScale})`;
        afterFrame.style.transform = `scale(${afterScale})`;
        
        // Add smooth transition
        beforeFrame.style.transition = 'all 0.2s ease-out';
        afterFrame.style.transition = 'all 0.2s ease-out';
    });
    
    // Show era-specific visual effect
    function showEraEffect() {
        const body = document.body;
        body.style.transition = 'background 0.5s ease';
        
        // Create a temporary glow effect
        const glow = document.createElement('div');
        glow.style.position = 'fixed';
        glow.style.top = '0';
        glow.style.left = '0';
        glow.style.width = '100%';
        glow.style.height = '100%';
        glow.style.pointerEvents = 'none';
        glow.style.zIndex = '9999';
        
        if (currentEra === '1920s') {
            glow.style.background = 'radial-gradient(circle, rgba(212, 175, 55, 0.3) 0%, transparent 70%)';
        } else if (currentEra === '1980s') {
            glow.style.background = 'radial-gradient(circle, rgba(236, 64, 122, 0.3) 0%, transparent 70%)';
        } else {
            glow.style.background = 'radial-gradient(circle, rgba(139, 115, 85, 0.2) 0%, transparent 70%)';
        }
        
        glow.style.animation = 'fadeOut 1s ease-out forwards';
        document.body.appendChild(glow);
        
        setTimeout(() => {
            document.body.removeChild(glow);
        }, 1000);
    }
    
    // Add fadeOut animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Click handler for photo placeholder
    beforePhoto.addEventListener('click', function() {
        if (!uploadedImage) {
            photoUpload.click();
        }
    });
    
    // Initialize
    updateTransformation();
});

