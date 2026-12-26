"use client";

/**
 * Tiny coordinator so page animations wait for the intro curtain.
 * `onIntroDone(cb)` runs `cb` immediately if the intro has finished
 * (or was skipped), otherwise queues it.
 */
let done = false;
const queue: Array<() => void> = [];

export function onIntroDone(cb: () => void): void {
  if (done) cb();
  else queue.push(cb);
}

export function markIntroDone(): void {
  if (done) return;
  done = true;
  // Next task, not now: this is called from inside the intro's own GSAP timeline, and
  // animations created there would belong to (and be reset with) the intro's context.
  setTimeout(() => {
    while (queue.length) queue.shift()?.();
  }, 0);
}

export function isIntroDone(): boolean {
  return done;
}
