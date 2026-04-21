import { useState, useEffect, useRef, useCallback } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

interface UseTextScrambleOptions {
  /** Final text to resolve to */
  text: string;
  /** Delay before the scramble starts (ms) */
  delay?: number;
  /** How fast characters cycle (ms per frame) */
  speed?: number;
  /** How long each character takes to resolve (ms) */
  revealDuration?: number;
  /** Whether to trigger the animation */
  trigger?: boolean;
}

/**
 * Text scramble effect — characters cycle through random glyphs
 * then lock into their final value one by one, left to right.
 * Returns the current display string.
 */
export function useTextScramble({
  text,
  delay = 0,
  speed = 40,
  revealDuration = 1200,
  trigger = true,
}: UseTextScrambleOptions): string {
  const [displayText, setDisplayText] = useState('');
  const frameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const scramble = useCallback(() => {
    const timePerChar = revealDuration / text.length;

    const animate = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const resolvedCount = Math.min(
        text.length,
        Math.floor(elapsed / timePerChar)
      );

      let result = '';
      for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ') {
          result += ' ';
        } else if (i < resolvedCount) {
          result += text[i];
        } else {
          result += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }

      setDisplayText(result);

      if (resolvedCount < text.length) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayText(text);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
  }, [text, revealDuration]);

  useEffect(() => {
    if (!trigger) {
      setDisplayText('');
      return;
    }

    // Initialize with random characters
    const initial = text
      .split('')
      .map((ch) => (ch === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)]))
      .join('');
    setDisplayText(initial);

    const timeout = setTimeout(() => {
      startTimeRef.current = null;
      scramble();
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [text, delay, trigger, scramble]);

  return displayText;
}
