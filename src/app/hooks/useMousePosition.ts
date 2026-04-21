import { useState, useEffect, useRef, useCallback } from 'react';

interface MousePosition {
  x: number;
  y: number;
  // Normalized values (0-1) relative to the container
  normalizedX: number;
  normalizedY: number;
}

/**
 * Tracks mouse position relative to a container element.
 * Returns both absolute and normalized (0-1) coordinates.
 * On touch devices, returns center position and disables tracking.
 */
export function useMousePosition(containerRef: React.RefObject<HTMLElement | null>) {
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    normalizedX: 0.5,
    normalizedY: 0.5,
  });
  const isTouchDevice = useRef(false);

  useEffect(() => {
    isTouchDevice.current = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isTouchDevice.current || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePosition({
      x,
      y,
      normalizedX: Math.max(0, Math.min(1, x / rect.width)),
      normalizedY: Math.max(0, Math.min(1, y / rect.height)),
    });
  }, [containerRef]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, [containerRef, handleMouseMove]);

  return mousePosition;
}
