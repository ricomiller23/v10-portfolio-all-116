import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type CameraPresetId = 'white' | 'top' | 'black' | 'cinematic' | 'bar' | 'tray' | 'portrait';

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  shortLabel: string;
  shortcut: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

export const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  white: {
    id: 'white',
    label: 'White Seat (Play)',
    shortLabel: 'White Seat',
    shortcut: '1',
    position: new THREE.Vector3(0, 11.2, 12.1),
    target: new THREE.Vector3(0, 0.05, 0.15),
  },
  top: {
    id: 'top',
    label: 'Overhead Tactical',
    shortLabel: 'Top-Down',
    shortcut: '2',
    position: new THREE.Vector3(0, 19.5, 0.04),
    target: new THREE.Vector3(0, 0, 0),
  },
  black: {
    id: 'black',
    label: 'Black Seat (Grandmaster)',
    shortLabel: 'Black Seat',
    shortcut: '3',
    position: new THREE.Vector3(0, 11.2, -12.1),
    target: new THREE.Vector3(0, 0.05, -0.15),
  },
  cinematic: {
    id: 'cinematic',
    label: 'Salon Sweeping Angle',
    shortLabel: 'Salon',
    shortcut: '4',
    position: new THREE.Vector3(-12.5, 8.5, 10.5),
    target: new THREE.Vector3(0.5, 0.2, -0.2),
  },
  bar: {
    id: 'bar',
    label: 'Dice & Bar Close-Up',
    shortLabel: 'Close-Up',
    shortcut: '5',
    position: new THREE.Vector3(0.15, 6.8, 6.2),
    target: new THREE.Vector3(0, 0.22, 0),
  },
  tray: {
    id: 'tray',
    label: 'Bear-Off Tray',
    shortLabel: 'Side Tray',
    shortcut: '6',
    position: new THREE.Vector3(13.8, 8.8, 5.5),
    target: new THREE.Vector3(3.2, 0.1, 0),
  },
  portrait: {
    id: 'portrait',
    label: 'Portrait Safe Frame',
    shortLabel: 'Portrait',
    shortcut: 'P',
    position: new THREE.Vector3(0, 28.5, 25.5),
    target: new THREE.Vector3(0, 0.05, 0.35),
  },
};

export class FlyingCameraController {
  public camera: THREE.PerspectiveCamera;
  public controls: OrbitControls;
  public activePreset: CameraPresetId | 'free' = 'white';

  public isInteracting = false;
  public reducedMotion = false;
  public dynamicCamera = true;

  private isFlying = false;
  private flightElapsed = 0;
  private flightDuration = 0.65;
  private startPos = new THREE.Vector3();
  private midControlPos = new THREE.Vector3();
  private endPos = new THREE.Vector3();
  private startTarget = new THREE.Vector3();
  private endTarget = new THREE.Vector3();

  // Screen Shake & Micro Push
  private shakeElapsed = 0;
  private shakeDuration = 0;
  private shakeIntensity = 0;
  private shakeOffset = new THREE.Vector3();

  private pushElapsed = 0;
  private pushDuration = 0;
  private pushAmount = 0;
  private pushOffset = new THREE.Vector3();

  // Idle Camera Breathing
  private breathTime = 0;

  private pressedKeys = new Set<string>();
  private victoryOrbitActive = false;
  private onPresetChange?: (preset: CameraPresetId | 'free') => void;

  constructor(
    camera: THREE.PerspectiveCamera,
    domElement: HTMLElement,
    onPresetChange?: (preset: CameraPresetId | 'free') => void
  ) {
    this.camera = camera;
    this.onPresetChange = onPresetChange;

    this.controls = new OrbitControls(camera, domElement);
    // Lock controls completely so mouse movements never perturb or rotate the board
    this.controls.enableDamping = false;
    this.controls.enableRotate = false;
    this.controls.enablePan = false;
    this.controls.enableZoom = false;

    this.camera.position.set(0, 11.2, 12.1);
    this.controls.target.set(0, 0.05, 0.15);
    this.controls.update();

    this.controls.addEventListener('start', () => {
      this.isInteracting = true;
      if (this.isFlying || this.victoryOrbitActive) {
        this.isFlying = false;
        this.victoryOrbitActive = false;
        this.setPresetState('free');
      }
    });

    this.controls.addEventListener('end', () => {
      this.isInteracting = false;
    });

    this.bindKeyboard();
  }

  private setPresetState(p: CameraPresetId | 'free'): void {
    if (this.activePreset !== p) {
      this.activePreset = p;
      this.onPresetChange?.(p);
    }
  }

  private bindKeyboard(): void {
    if (typeof window === 'undefined') return;
    window.addEventListener('keydown', (e) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      const code = e.code;
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE'].includes(code)) {
        this.pressedKeys.add(code);
        this.isFlying = false;
        this.victoryOrbitActive = false;
        this.setPresetState('free');
      }
    });

    window.addEventListener('keyup', (e) => {
      this.pressedKeys.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.pressedKeys.clear();
    });
  }

  public setSafeFrame(camY: number, camZ: number, targetZ: number, isPortrait: boolean): void {
    const key: CameraPresetId = isPortrait ? 'portrait' : 'white';
    CAMERA_PRESETS[key].position.set(0, camY, camZ);
    CAMERA_PRESETS[key].target.set(0, 0.05, targetZ);

    if (!this.isInteracting && (this.activePreset === 'white' || this.activePreset === 'portrait')) {
      this.camera.position.set(0, camY, camZ);
      this.controls.target.set(0, 0.05, targetZ);
      this.controls.update();
    }
  }

  /**
   * Triggers a subtle, realistic screen shake (e.g. 4px / ~0.08u on hits).
   */
  public triggerShake(_intensity = 0.08, _duration = 0.12): void {
    // Keep camera stable in place
  }

  /**
   * Momentary push handler. Kept for interface compatibility; camera stays in place.
   */
  public triggerPush(_amount = 0.04, _duration = 0.22): void {
    // Screen must stay in place without zooming in during moves
  }

  public flyToPreset(presetId: CameraPresetId, duration = 0.65): void {
    const preset = CAMERA_PRESETS[presetId];
    if (!preset) return;
    this.victoryOrbitActive = false;
    this.setPresetState(presetId);
    this.flyTo(preset.position, preset.target, duration);
  }

  public flyTo(destPos: THREE.Vector3, destTarget: THREE.Vector3, duration = 0.65): void {
    if (this.reducedMotion) {
      duration = 0.15;
    }
    this.startPos.copy(this.camera.position);
    this.endPos.copy(destPos);
    this.startTarget.copy(this.controls.target);
    this.endTarget.copy(destTarget);

    const mid = new THREE.Vector3().addVectors(this.startPos, this.endPos).multiplyScalar(0.5);
    const chordLen = this.startPos.distanceTo(this.endPos);

    if (this.startPos.z * this.endPos.z < -20 && Math.abs(mid.x) < 3.0) {
      mid.x += 8.5;
    }
    mid.y = Math.max(this.startPos.y, this.endPos.y) + Math.min(3.5, chordLen * 0.14);
    this.midControlPos.copy(mid);

    this.flightElapsed = 0;
    this.flightDuration = Math.max(0.15, duration);
    this.isFlying = true;
  }

  public startVictoryOrbit(): void {
    this.isFlying = false;
    this.victoryOrbitActive = false;
  }

  public stopVictoryOrbit(): void {
    this.victoryOrbitActive = false;
  }

  public update(dt: number): void {
    this.breathTime += dt;

    // 1. Scripted Bezier Flying Camera Transition
    if (this.isFlying) {
      this.flightElapsed += dt;
      const rawT = Math.min(1, this.flightElapsed / this.flightDuration);
      // Quintic smootherstep
      const t = rawT * rawT * rawT * (rawT * (rawT * 6 - 15) + 10);

      const omt = 1 - t;
      this.camera.position
        .set(0, 0, 0)
        .addScaledVector(this.startPos, omt * omt)
        .addScaledVector(this.midControlPos, 2 * omt * t)
        .addScaledVector(this.endPos, t * t);

      this.controls.target.lerpVectors(this.startTarget, this.endTarget, t);

      if (rawT >= 1) {
        this.isFlying = false;
      }
      this.controls.update();
      return;
    }

    // 2. Free-Flight Drone WASD + Q/E
    if (this.pressedKeys.size > 0) {
      const speed = 11.0 * dt;
      const forward = new THREE.Vector3();
      this.camera.getWorldDirection(forward);
      forward.y = 0;
      if (forward.lengthSq() > 1e-5) forward.normalize();

      const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();
      const delta = new THREE.Vector3();

      if (this.pressedKeys.has('KeyW')) delta.addScaledVector(forward, speed);
      if (this.pressedKeys.has('KeyS')) delta.addScaledVector(forward, -speed);
      if (this.pressedKeys.has('KeyD')) delta.addScaledVector(right, speed);
      if (this.pressedKeys.has('KeyA')) delta.addScaledVector(right, -speed);
      if (this.pressedKeys.has('KeyE')) delta.y += speed * 0.85;
      if (this.pressedKeys.has('KeyQ')) delta.y -= speed * 0.85;

      this.camera.position.add(delta);
      this.controls.target.add(new THREE.Vector3(delta.x, 0, delta.z));
      this.camera.position.y = THREE.MathUtils.clamp(this.camera.position.y, 2.2, 48.0);
      this.controls.target.x = THREE.MathUtils.clamp(this.controls.target.x, -12.0, 12.0);
      this.controls.target.z = THREE.MathUtils.clamp(this.controls.target.z, -12.0, 12.0);
    }

    // Board stays in place - no continuous victory orbit

    // Camera stays firmly in place during gameplay moves - no drift or zooming
    this.controls.update();
  }
}
