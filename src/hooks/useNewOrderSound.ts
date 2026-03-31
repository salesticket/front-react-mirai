import { useCallback, useEffect, useRef, useState } from "react";

// Simple notification sound using Web Audio API
function playNotificationSound() {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    osc.type = "sine";
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.5);

    // Second tone
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.frequency.value = 1100;
    osc2.type = "sine";
    gain2.gain.setValueAtTime(0.3, ctx.currentTime + 0.15);
    gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.65);
    osc2.start(ctx.currentTime + 0.15);
    osc2.stop(ctx.currentTime + 0.65);
  } catch {
    // Audio not supported
  }
}

export function useNewOrderSound(orderIds: string[]) {
  const [muted, setMuted] = useState(false);
  const knownIds = useRef<Set<string>>(new Set());
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      // Initialize with current orders so we don't beep on first render
      orderIds.forEach((id) => knownIds.current.add(id));
      initialized.current = true;
      return;
    }

    if (muted) return;

    const newIds = orderIds.filter((id) => !knownIds.current.has(id));
    if (newIds.length > 0) {
      playNotificationSound();
      newIds.forEach((id) => knownIds.current.add(id));
    }
  }, [orderIds, muted]);

  const toggleMute = useCallback(() => setMuted((m) => !m), []);

  return { muted, toggleMute };
}
