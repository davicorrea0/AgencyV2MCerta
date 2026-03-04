import React, { useEffect, useRef } from 'react';

const TorricelliVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;
    let isVisible = true;

    // Intersection Observer to pause animation when off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            // Resume animation if it was paused
            if (!animationFrameId) {
              draw();
            }
          } else {
            // Pause animation
            if (animationFrameId) {
              cancelAnimationFrame(animationFrameId);
              animationFrameId = 0;
            }
          }
        });
      },
      { threshold: 0 } // Trigger as soon as 1 pixel is visible/hidden
    );

    observer.observe(canvas);

    // Mouse tracking
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) return; // Don't track mouse if off-screen
      // Normalize mouse coordinates to range [-1, 1]
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Stars generation (Reduced count for performance)
    const stars = Array.from({ length: 50 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 1.5,
      opacity: Math.random(),
      speed: Math.random() * 0.0002 + 0.0001
    }));

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 600;
      canvas.height = canvas.parentElement?.clientHeight || 400;
    };

    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      if (!ctx || !canvas || !isVisible) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;

      // Smooth mouse interpolation (easing)
      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      // Draw Stars (with slight parallax based on mouse)
      ctx.fillStyle = "#FFFFFF";
      stars.forEach(star => {
        star.y -= star.speed;
        if(star.y < 0) star.y = 1;
        
        const parallaxX = currentMouseX * 20 * star.size;
        const parallaxY = currentMouseY * 20 * star.size;
        
        let drawX = (star.x * width) + parallaxX;
        let drawY = (star.y * height) + parallaxY;
        
        // Wrap around if parallax pushes them off screen
        if (drawX > width) drawX -= width;
        if (drawX < 0) drawX += width;
        if (drawY > height) drawY -= height;
        if (drawY < 0) drawY += height;

        ctx.globalAlpha = star.opacity * 0.8; 
        ctx.beginPath();
        ctx.arc(drawX, drawY, star.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      
      // Wireframe Trumpet (Reduced rings for performance)
      const numRings = 30;
      const maxRadius = Math.min(width, height) * 0.38;
      
      ctx.strokeStyle = '#00F0FF';
      
      for (let i = 0; i < numRings; i++) {
        // Continuous flow for t
        const t = ((i / numRings) + (time * 0.015)) % 1; 
        const z = t * 4 + 0.1; 
        
        const radius = maxRadius / (z * 0.85);
        const scale = 2 / (z + 2);
        const projectedRadius = radius * scale;
        
        // Fade in at the start (t near 0) and fade out at the end (t near 1)
        const fadeIn = Math.min(1, t * 10); // 0 to 1 over the first 10%
        const fadeOut = Math.max(0, (1 - t) * 1.5); // fades out towards the end
        const opacity = fadeIn * fadeOut * 0.6;
        
        ctx.beginPath();
        ctx.lineWidth = i % 5 === 0 ? 2 : 0.8; 
        ctx.strokeStyle = i % 5 === 0 ? `rgba(255, 255, 255, ${opacity})` : `rgba(0, 240, 255, ${opacity * 0.8})`;

        // Rotation based on continuous position t
        const rotation = time * 0.1 + (t * numRings * 0.05);
        
        // Calculate mouse offset for this specific ring
        // Rings closer to the viewer (larger z) move more, creating a 3D bending effect
        const offsetX = currentMouseX * 150 * (1 - t);
        const offsetY = currentMouseY * 100 * (1 - t);
        
        ctx.save();
        ctx.translate(centerX + offsetX, centerY + (z * 60) - 150 + offsetY);
        
        // Tilt the rings slightly based on mouse position
        const tiltX = currentMouseY * 0.2;
        const tiltY = -currentMouseX * 0.2;
        
        // Apply complex transformation
        ctx.transform(1, tiltY, tiltX, 0.4, 0, 0);
        ctx.rotate(rotation * 0.1); 
        
        ctx.arc(0, 0, projectedRadius, 0, Math.PI * 2);
        ctx.restore();
        ctx.stroke();
      }

      // Vertical structural lines (Curves)
      const numLines = 8;
      ctx.lineWidth = 0.5;
      for(let j=0; j<numLines; j++) {
         const angle = (j / numLines) * Math.PI * 2 + time * 0.2;
         ctx.beginPath();
         // Draw the line with high resolution so it's smooth (Reduced segments for performance)
         const segments = 30;
         for(let k=0; k<=segments; k++) {
            const t = k / segments;
            const z = t * 4 + 0.1;
            const radius = maxRadius / (z * 0.85);
            const scale = 2 / (z + 2);
            const projectedRadius = radius * scale;
            
            // Calculate point on the tilted circle
            const rotation = time * 0.1 + (t * numRings * 0.05);
            const effectiveAngle = angle - (rotation * 0.1); // Counter rotation
            
            // Apply the same mouse offset and tilt to the lines
            const offsetX = currentMouseX * 150 * (1 - t);
            const offsetY = currentMouseY * 100 * (1 - t);
            
            const tiltX = currentMouseY * 0.2;
            const tiltY = -currentMouseX * 0.2;
            
            // Base coordinates before tilt
            const baseX = Math.cos(effectiveAngle) * projectedRadius;
            const baseY = Math.sin(effectiveAngle) * projectedRadius;
            
            // Apply tilt transformation manually
            const transformedX = baseX + baseY * tiltY;
            const transformedY = baseX * tiltX + baseY * 0.4;
            
            const x = centerX + offsetX + transformedX;
            const y = (centerY + (z * 60) - 150 + offsetY) + transformedY;
            
            if(k===0) ctx.moveTo(x,y);
            else ctx.lineTo(x,y);
         }
         ctx.strokeStyle = `rgba(255, 255, 255, 0.15)`; // Increased opacity
         ctx.stroke();
      }

      time += 0.005;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full absolute inset-0 z-0 pointer-events-none mix-blend-screen opacity-100"
    />
  );
};

export default TorricelliVisual;