// Performance optimization utilities

// Force hardware acceleration
export const forceHardwareAcceleration = (element) => {
  if (element) {
    element.style.transform = 'translateZ(0)';
    element.style.backfaceVisibility = 'hidden';
    element.style.perspective = '1000px';
    element.style.willChange = 'transform';
  }
};

// Optimize scrolling performance
export const optimizeScrolling = (container) => {
  if (container) {
    container.style.scrollBehavior = 'smooth';
    container.style.webkitOverflowScrolling = 'touch';
    container.style.transform = 'translateZ(0)';
    container.style.willChange = 'scroll-position';
  }
};

// Debounce function for smooth hover effects
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Throttle function for scroll events
export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Optimize image loading
export const preloadImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
};

// Smooth scroll to element
export const smoothScrollTo = (element, offset = 0) => {
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

// Optimize hover effects
export const optimizeHover = (element) => {
  if (element) {
    element.addEventListener('mouseenter', () => {
      element.style.transform = 'translateZ(0) translateY(-2px)';
    }, { passive: true });
    
    element.addEventListener('mouseleave', () => {
      element.style.transform = 'translateZ(0) translateY(0)';
    }, { passive: true });
  }
};

// Prevent layout shifts
export const preventLayoutShift = (element) => {
  if (element) {
    element.style.contain = 'layout style paint';
    element.style.transform = 'translateZ(0)';
    element.style.backfaceVisibility = 'hidden';
  }
};

// Optimize animations
export const optimizeAnimation = (element) => {
  if (element) {
    element.style.willChange = 'transform, opacity';
    element.style.transform = 'translateZ(0)';
    element.style.backfaceVisibility = 'hidden';
  }
}; 