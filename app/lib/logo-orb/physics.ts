import { cancelFrame, frame, inertia, spring } from "motion";
import type { OrbRenderer } from "./renderer";
import {
  clampAngularVelocity,
  easeOutCubic,
  exponentialAlpha,
  pressStrength,
  screenToSphereDirection,
} from "./math";
import type { OrbBurst, OrbRenderState, Vec3 } from "./types";

interface OrbControllerOptions {
  paused?: boolean;
  reducedMotion?: boolean;
}

interface NumberGenerator {
  next(time: number): { value: number; done: boolean };
}

export interface OrbController {
  start(): void;
  stop(): void;
  resize(): void;
  setPaused(paused: boolean): void;
  setVisible(visible: boolean): void;
  setReducedMotion(reduced: boolean): void;
  dispose(): void;
}

export function createOrbController(
  canvas: HTMLCanvasElement,
  renderer: OrbRenderer,
  options: OrbControllerOptions = {},
): OrbController {
  let running = false;
  let paused = options.paused ?? false;
  let reducedMotion = options.reducedMotion ?? false;
  let visible = true;
  let disposed = false;
  let frameActive = false;
  let activeTime = 0;
  let idleYaw = 0;
  let yaw = 0;
  let pitch = 0.12;
  let previousYaw = 0;
  let previousPitch = pitch;
  let velocityYaw = 0;
  let velocityPitch = 0;
  let inertiaYaw: NumberGenerator | null = null;
  let inertiaPitch: NumberGenerator | null = null;
  let inertiaElapsed = 0;
  let pulseGenerator: NumberGenerator | null = null;
  let pulseElapsed = 0;
  let dragging = false;
  let pointerId = -1;
  let downX = 0;
  let downY = 0;
  let lastX = 0;
  let lastY = 0;
  let lastPointerTime = 0;
  let pressStart = 0;
  let targetPointerActive = 0;
  let targetPointerX = 0;
  let targetPointerY = 0;
  let nextRipple = 0;
  let nextSpinBurst = 0;
  let impactCursor = 0;
  let burstSequence = 0;

  const state: OrbRenderState = {
    time: 0,
    size: [1, 1],
    center: [0.53, 0.47],
    rotation: [0, pitch],
    pointer: [0, 0, 0],
    enter: [0, 0],
    impacts: Array.from({ length: 4 }, () => ({
      direction: [0, 0, 1] as Vec3,
      startTime: -100,
      strength: 0,
    })),
    bursts: [],
    pulse: 0,
    debris: false,
  };

  const render = () => {
    state.time = activeTime;
    state.rotation[0] = yaw;
    state.rotation[1] = pitch;
    renderer.render(state);
  };

  const resize = () => {
    const bounds = canvas.getBoundingClientRect();
    const width = Math.max(1, bounds.width);
    const height = Math.max(1, bounds.height);
    state.size[0] = width;
    state.size[1] = height;
    state.center[0] = width < 768 ? 0.5 : 0.53;
    state.center[1] = width < 768 ? 0.34 : 0.47;
    renderer.resize(width, height, window.devicePixelRatio || 1);
    if (reducedMotion || paused) render();
  };

  const stopFrame = () => {
    if (frameActive) cancelFrame(tick);
    frameActive = false;
  };

  const addImpact = (direction: Vec3, strength: number) => {
    const impact = state.impacts[impactCursor]!;
    impact.direction = direction;
    impact.startTime = activeTime;
    impact.strength = strength;
    impactCursor = (impactCursor + 1) % state.impacts.length;
  };

  const addBurst = (direction: Vec3, power = 0.7) => {
    if (state.bursts.length >= 12) state.bursts.shift();
    burstSequence += 1;
    const burst: OrbBurst = {
      direction,
      rotation: [0, 0],
      spin:
        (burstSequence % 2 === 0 ? 1 : -1) * (1.2 + (burstSequence % 5) * 0.17),
      startTime: activeTime,
      seed: (burstSequence * 0.61803398875) % 1,
      life: 1.8 + (burstSequence % 4) * 0.12,
      power,
    };
    state.bursts.push(burst);
    state.debris = true;
  };

  const directionAt = (x: number, y: number): Vec3 =>
    screenToSphereDirection(x, y, state.size, state.center, [yaw, pitch]);

  const pointerPosition = (event: PointerEvent) => {
    const bounds = canvas.getBoundingClientRect();
    return [event.clientX - bounds.left, event.clientY - bounds.top] as const;
  };

  const pointerInsideOrb = () => {
    const radius = Math.min(state.size[0] * 0.29, state.size[1] * 0.275);
    const centerX = state.size[0] * state.center[0];
    const centerY = state.size[1] * state.center[1];
    return (
      Math.hypot(state.pointer[0] - centerX, state.pointer[1] - centerY) <
      radius * 1.03
    );
  };

  const beginPulse = () => {
    pulseGenerator = spring({ keyframes: [0, 1], stiffness: 100, damping: 8 });
    pulseElapsed = 0;
  };

  const releaseInertia = () => {
    inertiaYaw = inertia({
      keyframes: [yaw],
      velocity: velocityYaw,
      power: 1.6,
      timeConstant: 1600,
      restDelta: 0.001,
    });
    inertiaPitch = inertia({
      keyframes: [pitch],
      velocity: velocityPitch,
      power: 1.6,
      timeConstant: 1600,
      restDelta: 0.001,
    });
    inertiaElapsed = 0;
  };

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0 || reducedMotion || paused) return;
    const [x, y] = pointerPosition(event);
    dragging = true;
    pointerId = event.pointerId;
    downX = x;
    downY = y;
    targetPointerX = x;
    targetPointerY = y;
    lastX = x;
    lastY = y;
    lastPointerTime = event.timeStamp;
    pressStart = event.timeStamp;
    inertiaYaw = null;
    inertiaPitch = null;
    targetPointerActive = 1;
    canvas.setPointerCapture(event.pointerId);
    event.preventDefault();
  };

  const onPointerMove = (event: PointerEvent) => {
    if (reducedMotion || paused) return;
    const [x, y] = pointerPosition(event);
    targetPointerX = x;
    targetPointerY = y;
    targetPointerActive = 1;
    if (!dragging || event.pointerId !== pointerId) return;
    const dx = x - lastX;
    const dy = y - lastY;
    const dt = Math.max(0.001, (event.timeStamp - lastPointerTime) / 1000);
    const alpha = exponentialAlpha(dt, 0.04);
    const yawDelta = dx * 0.003;
    const pitchDelta = -dy * 0.003;
    yaw += yawDelta;
    pitch = Math.max(-1.45, Math.min(1.45, pitch + pitchDelta));
    idleYaw = yaw;
    velocityYaw += (clampAngularVelocity(yawDelta / dt) - velocityYaw) * alpha;
    velocityPitch +=
      (clampAngularVelocity(pitchDelta / dt) - velocityPitch) * alpha;
    lastX = x;
    lastY = y;
    lastPointerTime = event.timeStamp;
  };

  const finishDrag = (event: PointerEvent, allowClick: boolean) => {
    if (!dragging || event.pointerId !== pointerId) return;
    const [x, y] = pointerPosition(event);
    const travel = Math.hypot(x - downX, y - downY);
    dragging = false;
    if (canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }
    pointerId = -1;
    if (allowClick && travel < 6) {
      const direction = directionAt(x, y);
      addImpact(direction, pressStrength(event.timeStamp - pressStart));
      addBurst(direction, 0.8);
      beginPulse();
    } else {
      releaseInertia();
    }
  };

  const onPointerUp = (event: PointerEvent) => finishDrag(event, true);
  const onPointerCancel = (event: PointerEvent) => finishDrag(event, false);
  const onPointerEnter = () => {
    if (!reducedMotion) targetPointerActive = 1;
  };
  const onPointerLeave = () => {
    if (!dragging) targetPointerActive = 0;
  };
  const onContextMenu = (event: MouseEvent) => event.preventDefault();
  const onKeyDown = (event: KeyboardEvent) => {
    if (reducedMotion || paused) return;
    const amount = event.shiftKey ? 0.16 : 0.08;
    if (event.key === "ArrowLeft") yaw -= amount;
    else if (event.key === "ArrowRight") yaw += amount;
    else if (event.key === "ArrowUp") pitch += amount;
    else if (event.key === "ArrowDown") pitch -= amount;
    else if (event.key === " " || event.key === "Enter") {
      const direction = directionAt(
        state.size[0] * state.center[0],
        state.size[1] * state.center[1],
      );
      addImpact(direction, 1);
      addBurst(direction, 0.8);
      beginPulse();
    } else return;
    idleYaw = yaw;
    pitch = Math.max(-1.45, Math.min(1.45, pitch));
    event.preventDefault();
  };
  const onVisibilityChange = () => schedule();

  const tick = ({ delta }: { delta: number }) => {
    const dt = Math.min(0.064, Math.max(0.001, delta / 1000));
    activeTime += dt;
    state.time = activeTime;
    state.enter[0] = easeOutCubic(activeTime / 1.4);
    state.enter[1] = easeOutCubic((activeTime - 0.16) / 1.4);

    const pointerAlpha = exponentialAlpha(dt, 0.045);
    state.pointer[0] += (targetPointerX - state.pointer[0]) * pointerAlpha;
    state.pointer[1] += (targetPointerY - state.pointer[1]) * pointerAlpha;
    state.pointer[2] +=
      (targetPointerActive - state.pointer[2]) * exponentialAlpha(dt, 0.1);

    if (inertiaYaw && inertiaPitch) {
      inertiaElapsed += delta;
      const nextYaw = inertiaYaw.next(inertiaElapsed);
      const nextPitch = inertiaPitch.next(inertiaElapsed);
      yaw = nextYaw.value;
      pitch = nextPitch.value;
      velocityYaw = (yaw - previousYaw) / dt;
      velocityPitch = (pitch - previousPitch) / dt;
      idleYaw = yaw;
      if (nextYaw.done && nextPitch.done) {
        inertiaYaw = null;
        inertiaPitch = null;
        velocityYaw *= 0.2;
        velocityPitch *= 0.2;
      }
    } else if (!dragging) {
      idleYaw += dt * 0.06;
      const idleAlpha = exponentialAlpha(dt, 2.4);
      yaw += (idleYaw + Math.sin(activeTime * 0.3) * 0.22 - yaw) * idleAlpha;
      pitch += (0.12 - pitch) * idleAlpha;
      velocityYaw = (yaw - previousYaw) / dt;
      velocityPitch = (pitch - previousPitch) / dt;
    }

    const introYaw = (1 - easeOutCubic(activeTime / 2.5)) * (Math.PI / 2);
    state.rotation[0] = yaw + introYaw;
    state.rotation[1] = pitch;
    state.time = activeTime;

    if (
      targetPointerActive > 0 &&
      pointerInsideOrb() &&
      activeTime >= nextRipple
    ) {
      addImpact(directionAt(state.pointer[0], state.pointer[1]), 0.5);
      nextRipple = activeTime + 0.22;
    }
    if (
      Math.hypot(velocityYaw, velocityPitch) > 0.5 &&
      activeTime >= nextSpinBurst
    ) {
      const angle = activeTime * 2.7;
      addBurst(
        [Math.cos(angle), Math.sin(activeTime * 1.3) * 0.35, Math.sin(angle)],
        0.45,
      );
      nextSpinBurst = activeTime + 0.14;
    }

    for (let i = state.bursts.length - 1; i >= 0; i -= 1) {
      if (activeTime > state.bursts[i]!.startTime + state.bursts[i]!.life) {
        state.bursts.splice(i, 1);
      }
    }
    state.debris = state.bursts.length > 0;

    if (pulseGenerator) {
      pulseElapsed += delta;
      const result = pulseGenerator.next(pulseElapsed);
      state.pulse = result.done
        ? 0
        : 2 * (result.value < 0.5 ? result.value : 1 - result.value);
      if (result.done) pulseGenerator = null;
    } else {
      state.pulse = 0;
    }
    previousYaw = yaw;
    previousPitch = pitch;
    renderer.render(state);
  };

  const schedule = () => {
    stopFrame();
    if (disposed || !running) return;
    if (reducedMotion) {
      state.enter[0] = 1;
      state.enter[1] = 1;
      state.pointer[2] = 0;
      state.bursts.length = 0;
      state.debris = false;
      render();
      return;
    }
    if (!paused && visible && !document.hidden) {
      resize();
      frame.update(tick, true);
      frameActive = true;
    }
  };

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove, { passive: true });
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerCancel);
  canvas.addEventListener("pointerenter", onPointerEnter);
  canvas.addEventListener("pointerleave", onPointerLeave);
  canvas.addEventListener("contextmenu", onContextMenu);
  canvas.addEventListener("keydown", onKeyDown);
  document.addEventListener("visibilitychange", onVisibilityChange);

  return {
    start() {
      if (running || disposed) return;
      running = true;
      resize();
      schedule();
    },
    stop() {
      running = false;
      stopFrame();
    },
    resize,
    setPaused(value) {
      paused = value;
      schedule();
    },
    setVisible(value) {
      visible = value;
      schedule();
    },
    setReducedMotion(value) {
      reducedMotion = value;
      schedule();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      stopFrame();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerCancel);
      canvas.removeEventListener("pointerenter", onPointerEnter);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("contextmenu", onContextMenu);
      canvas.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    },
  };
}
