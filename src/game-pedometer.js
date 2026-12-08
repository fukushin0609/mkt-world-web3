import { useEffect, useState } from 'react';

export function usePedometer(sessionId, paused) {
  const [steps, setSteps] = useState(0);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    setSteps(0);
    setSupported(false);
  }, [sessionId]);

  useEffect(() => {
    if (!sessionId || paused) return;
    if (typeof window.DeviceMotionEvent === 'undefined') return;

    let baseline = null;
    let filtered = 0;
    let lastStep = 0;
    let armed = true;
    let started = performance.now();

    function onMotion(event) {
      const a = event.accelerationIncludingGravity;

      if (!a) return;

      if (![a.x, a.y, a.z].every(Number.isFinite)) {
        return;
      }

      setSupported(true);

      const now = performance.now();

      const magnitude = Math.sqrt(
        a.x * a.x +
        a.y * a.y +
        a.z * a.z
      );

      if (baseline === null) {
        baseline = magnitude;
      }

      baseline =
        baseline * 0.92 + magnitude * 0.08;

      filtered =
        filtered * 0.65 +
        (magnitude - baseline) * 0.35;

      if (now - started < 1000) return;

      if (filtered < 0.25) {
        armed = true;
      }

      if (
        armed &&
        filtered > 1.1 &&
        now - lastStep >= 300
      ) {
        armed = false;
        lastStep = now;

        setSteps(prev => prev + 1);
      }
    }

    window.addEventListener(
      'devicemotion',
      onMotion
    );

    return () => {
      window.removeEventListener(
        'devicemotion',
        onMotion
      );
    };
  }, [sessionId, paused]);

  return { steps, supported };
}
