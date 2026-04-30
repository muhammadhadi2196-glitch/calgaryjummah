import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from 'gsap';

export default function PageTransition() {
  const overlayRef = useRef(null);
  const location = useLocation();
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    const el = overlayRef.current;
    if (!el) return;

    const tl = gsap.timeline();
    tl.fromTo(el,
      { x: '100%', opacity: 1 },
      { x: '0%', duration: 0.45, ease: 'expo.inOut' }
    ).to(el,
      { x: '-100%', duration: 0.45, ease: 'expo.inOut', delay: 0.05 }
    ).set(el, { x: '100%' });
  }, [location.pathname]);

  return (
    <div
      ref={overlayRef}
      id="page-transition"
      style={{
        position: 'fixed',
        inset: 0,
        background: '#c9a84c',
        zIndex: 9998,
        pointerEvents: 'none',
        transform: 'translateX(100%)',
      }}
    />
  );
}
