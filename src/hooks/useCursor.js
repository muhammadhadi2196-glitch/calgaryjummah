import { useEffect } from 'react';

export default function useCursor() {
  useEffect(() => {
    if (window.matchMedia('(max-width: 768px)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const dot = document.getElementById('cursor-dot');
    if (!dot) return;

    let x = 0, y = 0;
    let curX = 0, curY = 0;
    let raf;

    function lerp(a, b, t) { return a + (b - a) * t; }

    function onMove(e) {
      x = e.clientX;
      y = e.clientY;
    }

    function tick() {
      curX = lerp(curX, x, 0.18);
      curY = lerp(curY, y, 0.18);
      dot.style.left = curX + 'px';
      dot.style.top = curY + 'px';
      raf = requestAnimationFrame(tick);
    }

    function onEnter(e) {
      const el = e.target.closest('a, button, [role="button"], .card');
      if (el) dot.classList.add('expanded');
    }

    function onLeave() {
      dot.classList.remove('expanded');
    }

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);
    raf = requestAnimationFrame(tick);

    dot.style.opacity = '1';

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);
}
