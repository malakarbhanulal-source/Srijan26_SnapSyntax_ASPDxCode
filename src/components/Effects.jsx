import React, { useState, useEffect, useRef } from 'react';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import gsap from 'gsap';

export default function Effects({ phase, onFlashComplete }) {
  const [intensity, setIntensity] = useState(1.0);
  const [threshold, setThreshold] = useState(0.8);
  const hasFlashed = useRef(false);

  useEffect(() => {
    if (phase === 'flash' && !hasFlashed.current) {
      hasFlashed.current = true;

      // Use a proxy object for GSAP to tween since React State can't be directly tweened
      // This perfectly cleanly unmounts the ref issue previously seen
      const bloomTarget = { intensity: 1.0, threshold: 0.8 };

      const tl = gsap.timeline();
      
      // Spike immediately
      tl.to(bloomTarget, {
        intensity: 40,
        threshold: 0.0,
        duration: 0.7,
        ease: 'power3.in',
        onUpdate: () => {
          setIntensity(bloomTarget.intensity);
          setThreshold(bloomTarget.threshold);
        },
        onComplete: () => {
          if (onFlashComplete) onFlashComplete();
        }
      });
      
      // Fade back down immediately after
      tl.to(bloomTarget, {
        intensity: 0.2,
        threshold: 1.0,
        duration: 6.0,
        ease: 'sine.inOut',
        onUpdate: () => {
          setIntensity(bloomTarget.intensity);
          setThreshold(bloomTarget.threshold);
        }
      });
      
      return () => {
        tl.kill();
      };
    }
    
    // Reset if restarted
    if (phase === 'tunnel') {
      hasFlashed.current = false;
      setIntensity(1.0);
      setThreshold(0.8);
    }
  }, [phase, onFlashComplete]);

  return (
    <EffectComposer disableNormalPass>
      <Bloom
        intensity={intensity}
        luminanceThreshold={threshold}
        luminanceSmoothing={0.025}
      />
    </EffectComposer>
  );
}
