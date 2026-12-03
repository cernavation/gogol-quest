import confetti from 'canvas-confetti';

export function fireCelebrationConfetti(intense = false): void {
  try {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const colors = ['#0075de', '#ffb110', '#f64932', '#62aef0', '#02093a'];

    if (!intense) {
      void confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.7 },
        colors,
      });
      return;
    }

    void confetti({
      particleCount: 80,
      angle: 60,
      spread: 60,
      origin: { x: 0.15, y: 0.68 },
      colors,
    });
    void confetti({
      particleCount: 80,
      angle: 120,
      spread: 60,
      origin: { x: 0.85, y: 0.68 },
      colors,
    });
  } catch {
    // Ignore canvas errors in headless browsers
  }
}
