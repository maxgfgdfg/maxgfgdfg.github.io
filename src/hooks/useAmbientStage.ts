import { useEffect, useRef } from 'react';

export function useAmbientStage() {
  const lightRef = useRef<HTMLDivElement | null>(null);
  const planeRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let scrollRaf = 0;
    const updateScroll = () => {
      scrollRaf = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (!reducedMotion && planeRef.current) {
        const offsetY = Math.round(Math.min(44, window.scrollY * 0.045));
        planeRef.current.style.transform = `translate3d(0, ${-offsetY}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    let pointerRaf = 0;
    let pointerX = 0;
    let pointerY = 0;
    const RADIUS = 340;

    const renderPointer = () => {
      pointerRaf = 0;
      if (lightRef.current) {
        lightRef.current.style.transform = `translate3d(${pointerX - RADIUS}px, ${pointerY - RADIUS}px, 0)`;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !lightRef.current) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      lightRef.current.dataset.active = 'true';
      if (!pointerRaf) {
        pointerRaf = window.requestAnimationFrame(renderPointer);
      }
    };

    const onPointerLeave = () => {
      if (lightRef.current) {
        lightRef.current.dataset.active = 'false';
      }
    };

    if (!reducedMotion && finePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      if (pointerRaf) window.cancelAnimationFrame(pointerRaf);
    };
  }, []);

  return { lightRef, planeRef, progressRef };
}
