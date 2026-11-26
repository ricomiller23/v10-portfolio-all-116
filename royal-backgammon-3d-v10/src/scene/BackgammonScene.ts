import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  BOARD_CONSTANTS,
  CheckerLocation,
  PlayerColor,
  getCheckerTransform,
  getDieOrientation,
  getPointCoord,
} from '../game/boardCoords';
import {
  BackgammonState,
  DestinationOption,
  SingleStepMove,
} from '../game/engine';
import { CameraPresetId, FlyingCameraController } from './FlyingCameraController';

export type BoardPaletteId = 'emerald' | 'sapphire' | 'bordeaux';

export interface BoardPaletteSpec {
  id: BoardPaletteId;
  label: string;
  baizeCenter: string;
  baizeEdge: string;
  baizeWeaveDark: string;
  baizeWeaveLight: string;
  trayVelvet: string;
  oddPointCore: string;
  oddPointGrain: string;
  evenPointCore: string;
  evenPointGrain: string;
  pointBorder: string;
  pointInnerPin: string;
  woodBase: string;
  woodGrain: string;
  cubeColor: string;
}

export const BOARD_PALETTES: Record<BoardPaletteId, BoardPaletteSpec> = {
  emerald: {
    id: 'emerald',
    label: 'Royal Emerald & Ruby',
    baizeCenter: '#05442d',
    baizeEdge: '#022115',
    baizeWeaveDark: '#032d1d',
    baizeWeaveLight: '#0a5c3e',
    trayVelvet: '#021f14',
    oddPointCore: '#c41224',
    oddPointGrain: '#8f0917',
    evenPointCore: '#c97d12',
    evenPointGrain: '#9c5c07',
    pointBorder: '#120603',
    pointInnerPin: '#f5cb5c',
    woodBase: '#210b05',
    woodGrain: '#3d160a',
    cubeColor: '#0e36b5',
  },
  sapphire: {
    id: 'sapphire',
    label: 'Monte Carlo Sapphire',
    baizeCenter: '#07285c',
    baizeEdge: '#031330',
    baizeWeaveDark: '#051c42',
    baizeWeaveLight: '#0e3b82',
    trayVelvet: '#03122b',
    oddPointCore: '#cf2217',
    oddPointGrain: '#96130b',
    evenPointCore: '#cc8214',
    evenPointGrain: '#9e6008',
    pointBorder: '#0a0710',
    pointInnerPin: '#f7d36f',
    woodBase: '#180c08',
    woodGrain: '#301910',
    cubeColor: '#b51224',
  },
  bordeaux: {
    id: 'bordeaux',
    label: 'Imperial Bordeaux & Jade',
    baizeCenter: '#4d081c',
    baizeEdge: '#24030c',
    baizeWeaveDark: '#360513',
    baizeWeaveLight: '#690d28',
    trayVelvet: '#21030b',
    oddPointCore: '#08754d',
    oddPointGrain: '#045235',
    evenPointCore: '#cc8014',
    evenPointGrain: '#9c5e08',
    pointBorder: '#120407',
    pointInnerPin: '#f5ce64',
    woodBase: '#170906',
    woodGrain: '#2e130c',
    cubeColor: '#103ab8',
  },
};

interface StoneMotionTask {
  mesh: THREE.Object3D;
  fromPos: THREE.Vector3;
  toPos: THREE.Vector3;
  fromQuat: THREE.Quaternion;
  toQuat: THREE.Quaternion;
  targetScale: THREE.Vector3;
  peakHeight: number;
  elapsed: number;
  duration: number;
  delay: number;
  isHitVictim: boolean;
  isBearOff: boolean;
  isBarEntry: boolean;
  onImpact?: (isHit: boolean) => void;
  impactFired?: boolean;
  phase: 'lift' | 'flight' | 'squash' | 'settle';
}

interface DieRollAnim {
  mesh: THREE.Object3D;
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  finalQuat: THREE.Quaternion;
  spinAxis: THREE.Vector3;
  elapsed: number;
  duration: number;
}

export interface SceneCallbacks {
  onClickLocation: (loc: CheckerLocation) => void;
  onHoverLocation: (loc: CheckerLocation | null) => void;
  onCameraPresetChange: (preset: CameraPresetId | 'free') => void;
  onAssetLoaded: () => void;
}

export class BackgammonScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  public cameraController: FlyingCameraController;
  private callbacks: SceneCallbacks;

  // The primary table container that rotates 90 degrees on portrait mobile
  public boardGroup = new THREE.Group();
  private salonRoomGroup = new THREE.Group();

  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2();
  private pointerDownPos = { x: 0, y: 0 };

  private whiteCheckers: THREE.Object3D[] = [];
  private blackCheckers: THREE.Object3D[] = [];
  private dieMeshes: THREE.Object3D[] = [];
  private doublingCubeGroup = new THREE.Group();
  private doublingCubeLabelMat: THREE.MeshBasicMaterial | null = null;

  // Lighting & Props
  private pendantLampGroup = new THREE.Group();
  private pendantPointLight!: THREE.PointLight;
  private lampSwingAngle = 0;
  private lampSwingVelocity = 0;

  // Dust motes & idle particle pool
  private dustPoints!: THREE.Points;
  private cigarSmokePoints!: THREE.Points;

  // Ghost stones & warm interaction highlights
  private ghostStoneGroup = new THREE.Group();
  private warmHighlightGroup = new THREE.Group();
  private hintArcGroup = new THREE.Group();
  private railLabelsGroup = new THREE.Group();
  private shockwaveRingMesh: THREE.Mesh | null = null;
  private shockwaveElapsed = 0;
  private shockwaveDuration = 0.45;

  private boardMaterials: {
    wood: THREE.MeshStandardMaterial[];
    felt: THREE.MeshStandardMaterial[];
    velvet: THREE.MeshStandardMaterial[];
    oddPoint: THREE.MeshStandardMaterial[];
    evenPoint: THREE.MeshStandardMaterial[];
    lapisCube: THREE.MeshStandardMaterial[];
  } = {
    wood: [],
    felt: [],
    velvet: [],
    oddPoint: [],
    evenPoint: [],
    lapisCube: [],
  };
  private currentPalette: BoardPaletteId = 'emerald';
  private activePaletteTextures: THREE.Texture[] = [];

  private interactiveHitboxes: THREE.Mesh[] = [];

  private activeMotionTasks: StoneMotionTask[] = [];
  private activeDieAnims: DieRollAnim[] = [];

  private hoveredLoc: CheckerLocation | null = null;
  private selectedLoc: CheckerLocation | null = null;
  private validDestinations: DestinationOption[] = [];
  private movableSources = new Set<CheckerLocation>();

  private clock = new THREE.Clock();
  private rafId = 0;
  private pulseTime = 0;
  private pointLabelsVisible = true;
  public reducedMotion = false;
  private isVisible = true;

  constructor(container: HTMLElement, callbacks: SceneCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x06080d);
    this.scene.fog = new THREE.FogExp2(0x06080d, 0.016);

    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    const aspect = w / h;
    const isMobile = w <= 1024 || aspect < 1.05;

    this.camera = new THREE.PerspectiveCamera(42, aspect, 0.2, 120);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    // Cap DPR at 2.0 desktop / 1.5 mobile as mandated
    const maxDpr = isMobile ? 1.5 : 2.0;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 0.94;
    this.container.appendChild(this.renderer.domElement);

    // Controlled Salon IBL
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.scene.environment = pmrem.fromScene(roomEnv, 0.04).texture;
    roomEnv.dispose();
    pmrem.dispose();

    this.cameraController = new FlyingCameraController(
      this.camera,
      this.renderer.domElement,
      this.callbacks.onCameraPresetChange
    );

    // Setup hierarchy
    this.scene.add(this.salonRoomGroup);
    this.scene.add(this.boardGroup);

    this.boardGroup.add(this.warmHighlightGroup);
    this.boardGroup.add(this.ghostStoneGroup);
    this.boardGroup.add(this.hintArcGroup);
    this.boardGroup.add(this.railLabelsGroup);
    this.boardGroup.add(this.doublingCubeGroup);

    this.buildMidnightSalonRoom();
    this.buildInteractiveHitboxes();
    this.buildRailPointNumbers();
    this.buildShockwaveRing();
    this.buildAtmosphereParticles();

    this.bindPointerEvents();
    window.addEventListener('resize', this.handleResize);

    // Pause rendering when window/tab is hidden to preserve battery
    document.addEventListener('visibilitychange', () => {
      this.isVisible = !document.hidden;
      if (this.isVisible) {
        this.clock.start();
      }
    });

    this.loadHeadlessBlenderAssets();
    this.fitCameraToBoard();
    this.animate();
  }

  public setReducedMotion(reduced: boolean): void {
    this.reducedMotion = reduced;
    this.cameraController.reducedMotion = reduced;
  }

  /**
   * Safe-frame camera fit with 8-12% padding and 56px/64px HUD insets.
   * On portrait screens, smoothly rotates the table 90 degrees into a vertical table.
   */
  public fitCameraToBoard(): void {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    const aspect = w / h;
    const isPortrait = aspect < 1.0;

    // Board stays firmly in place - no rotation
    this.boardGroup.rotation.y = 0;

    const topInset = isPortrait ? 64 : 56;
    const bottomInset = isPortrait ? 64 : 56;
    const usableHeightRatio = Math.max(0.62, (h - topInset - bottomInset) / h);

    this.camera.fov = 42;
    this.camera.aspect = aspect;

    const elevAngle = (isPortrait ? 48 : 43) * (Math.PI / 180);
    const padding = 1.10;

    const vFovRad = this.camera.fov * (Math.PI / 180) * usableHeightRatio;
    const hFovRad = 2 * Math.atan(Math.tan((this.camera.fov * Math.PI) / 360) * aspect);

    const bW = 18.2;
    const bD = 12.8;

    const distW = (bW * padding * 0.5) / Math.tan(hFovRad * 0.5);
    const projectedDepth = bD * Math.sin(elevAngle) + 1.2 * Math.cos(elevAngle);
    const distH = (projectedDepth * padding * 0.5) / Math.tan(vFovRad * 0.5);

    const dist = Math.max(distW, distH);
    const targetZ = 0.15;
    const camY = dist * Math.sin(elevAngle);
    const camZ = targetZ + dist * Math.cos(elevAngle);

    this.cameraController.setSafeFrame(camY, camZ, targetZ, isPortrait);
    this.camera.updateProjectionMatrix();
  }

  /**
   * Procedural Midnight Salon Room:
   * Warm overhead pendant lamp, walnut wall paneling, rain-streaked window with bokeh,
   * dark parquet floor, velvet rug, side table with crystal tumbler and brass clock.
   */
  private buildMidnightSalonRoom(): void {
    // 1. Dark Herringbone Parquet Floor
    const floorGeo = new THREE.PlaneGeometry(64, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x090c12,
      roughness: 0.82,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.92;
    floor.receiveShadow = true;
    this.salonRoomGroup.add(floor);

    // 2. Rich Velvet Persian Rug underneath pedestal
    const rugGeo = new THREE.PlaneGeometry(28, 22);
    const rugMat = new THREE.MeshStandardMaterial({
      color: 0x1a060b,
      roughness: 0.94,
      metalness: 0.01,
    });
    const rug = new THREE.Mesh(rugGeo, rugMat);
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0, -0.91, 0);
    rug.receiveShadow = true;
    this.salonRoomGroup.add(rug);

    // 3. Deep Matte Mahogany Salon Pedestal Table
    const tableTex = this.createProceduralWoodTexture('#0f0a07', '#1a110c', 512, true);
    const tableGeo = new THREE.CylinderGeometry(16.5, 15.2, 0.9, 64);
    const tableMat = new THREE.MeshStandardMaterial({
      map: tableTex,
      roughness: 0.84,
      metalness: 0.04,
      envMapIntensity: 0.12,
    });
    const tableMesh = new THREE.Mesh(tableGeo, tableMat);
    tableMesh.position.set(0, -0.88, 0);
    tableMesh.receiveShadow = true;
    this.salonRoomGroup.add(tableMesh);

    // Gold Trim Bezel around Salon Table
    const ringGeo = new THREE.TorusGeometry(16.48, 0.065, 16, 96);
    ringGeo.rotateX(Math.PI / 2);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xd4a441,
      metalness: 0.92,
      roughness: 0.24,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0, -0.45, 0);
    this.salonRoomGroup.add(ringMesh);

    // 4. Rainy Window with Soft City Bokeh on Back Wall
    const windowCanvas = document.createElement('canvas');
    windowCanvas.width = 512;
    windowCanvas.height = 256;
    const wctx = windowCanvas.getContext('2d')!;
    wctx.fillStyle = '#050810';
    wctx.fillRect(0, 0, 512, 256);
    // Bokeh circles
    const bokehColors = ['rgba(245, 196, 90, 0.28)', 'rgba(235, 87, 87, 0.24)', 'rgba(86, 160, 240, 0.22)'];
    for (let i = 0; i < 36; i++) {
      const bx = Math.random() * 512;
      const by = Math.random() * 256;
      const br = 8 + Math.random() * 24;
      wctx.fillStyle = bokehColors[i % bokehColors.length];
      wctx.beginPath();
      wctx.arc(bx, by, br, 0, Math.PI * 2);
      wctx.fill();
    }
    // Vertical rain streaks
    wctx.strokeStyle = 'rgba(180, 210, 255, 0.12)';
    wctx.lineWidth = 1.2;
    for (let i = 0; i < 60; i++) {
      const rx = Math.random() * 512;
      const ry = Math.random() * 200;
      wctx.beginPath();
      wctx.moveTo(rx, ry);
      wctx.lineTo(rx + 4, ry + 35);
      wctx.stroke();
    }
    const windowTex = new THREE.CanvasTexture(windowCanvas);
    const windowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 12),
      new THREE.MeshBasicMaterial({ map: windowTex, transparent: true, opacity: 0.85 })
    );
    windowMesh.position.set(0, 8.5, -28);
    this.salonRoomGroup.add(windowMesh);

    // 5. Overhead Brass Pendant Lamp with Green Glass Shade
    const lampCord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 7.5, 12),
      new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.8, roughness: 0.3 })
    );
    lampCord.position.set(0, 11.8, 0);
    this.pendantLampGroup.add(lampCord);

    const shadeGeo = new THREE.ConeGeometry(1.65, 0.85, 32, 1, true);
    shadeGeo.rotateX(Math.PI);
    const shadeMat = new THREE.MeshStandardMaterial({
      color: 0x074e36,
      roughness: 0.22,
      metalness: 0.1,
      transparent: true,
      opacity: 0.88,
    });
    const shadeMesh = new THREE.Mesh(shadeGeo, shadeMat);
    shadeMesh.position.set(0, 8.2, 0);
    this.pendantLampGroup.add(shadeMesh);

    // Warm Key Light from bulb
    this.pendantPointLight = new THREE.PointLight(0xffdf8e, 2.6, 26.0, 1.8);
    this.pendantPointLight.position.set(0, 8.0, 0);
    this.pendantPointLight.castShadow = true;
    this.pendantPointLight.shadow.mapSize.set(1024, 1024);
    this.pendantPointLight.shadow.bias = -0.0004;
    this.pendantLampGroup.add(this.pendantPointLight);

    // Subtle warm cone glow
    const coneGlowGeo = new THREE.ConeGeometry(8.5, 9.2, 32, 1, true);
    coneGlowGeo.translate(0, -4.6, 0);
    const coneGlowMat = new THREE.MeshBasicMaterial({
      color: 0xffdf8e,
      transparent: true,
      opacity: 0.045,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coneGlow = new THREE.Mesh(coneGlowGeo, coneGlowMat);
    coneGlow.position.set(0, 8.0, 0);
    this.pendantLampGroup.add(coneGlow);

    this.salonRoomGroup.add(this.pendantLampGroup);

    // 6. Cool 6500K Moonlight Rim Light from window
    const windowRim = new THREE.DirectionalLight(0x7da4e8, 0.38);
    windowRim.position.set(0, 12, -24);
    this.salonRoomGroup.add(windowRim);

    // 7. Subtle Warm Hearth Fill
    const hearthFill = new THREE.HemisphereLight(0xffecd1, 0x060910, 0.22);
    this.salonRoomGroup.add(hearthFill);

    // 8. Side Table with Crystal Tumbler & Brass Clock
    const sideTable = new THREE.Group();
    sideTable.position.set(-14.2, -0.2, 6.5);

    const sTop = new THREE.Mesh(
      new THREE.CylinderGeometry(2.4, 2.4, 0.15, 32),
      new THREE.MeshStandardMaterial({ color: 0x1f140c, roughness: 0.65, metalness: 0.1 })
    );
    sideTable.add(sTop);

    const sLeg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.16, 1.6, 16),
      new THREE.MeshStandardMaterial({ color: 0xd4a441, metalness: 0.9, roughness: 0.25 })
    );
    sLeg.position.y = -0.85;
    sideTable.add(sLeg);

    // Crystal Tumbler (Golden Amber Whiskey)
    const glassMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.28, 0.65, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0xe6a838,
        transparent: true,
        opacity: 0.72,
        roughness: 0.12,
        metalness: 0.1,
      })
    );
    glassMesh.position.set(0.6, 0.4, 0.2);
    sideTable.add(glassMesh);

    // Brass Desk Clock
    const clockMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.35, 0.22, 24),
      new THREE.MeshStandardMaterial({ color: 0xd4a441, metalness: 0.92, roughness: 0.2 })
    );
    clockMesh.rotation.x = Math.PI / 4;
    clockMesh.position.set(-0.5, 0.28, -0.4);
    sideTable.add(clockMesh);

    this.salonRoomGroup.add(sideTable);
  }

  /**
   * Ambient dust particles drifting in the pendant lamp's warm light cone.
   */
  private buildAtmosphereParticles(): void {
    const count = 48;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * 12.0;
      pos[i * 3 + 1] = 0.5 + Math.random() * 7.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10.0;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffe4a0,
      size: 0.14,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.dustPoints = new THREE.Points(geo, mat);
    this.salonRoomGroup.add(this.dustPoints);
  }

  private buildShockwaveRing(): void {
    const ringGeo = new THREE.RingGeometry(0.3, 0.45, 36);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd4a441,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.shockwaveRingMesh = new THREE.Mesh(ringGeo, ringMat);
    this.boardGroup.add(this.shockwaveRingMesh);
  }

  public triggerBrassShockwave(pos: THREE.Vector3): void {
    if (this.reducedMotion || !this.shockwaveRingMesh) return;
    this.shockwaveRingMesh.position.copy(pos);
    this.shockwaveRingMesh.position.y += 0.04;
    this.shockwaveRingMesh.scale.set(1, 1, 1);
    (this.shockwaveRingMesh.material as THREE.MeshBasicMaterial).opacity = 0.85;
    this.shockwaveElapsed = 0;
  }

  private createProceduralWoodTexture(
    c1: string,
    c2: string,
    size = 512,
    flipY = false
  ): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = c1;
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 240; i++) {
      const y = (i / 240) * size;
      ctx.strokeStyle = i % 2 === 0 ? c2 : c1;
      ctx.globalAlpha = 0.22 + (i % 7) * 0.035;
      ctx.lineWidth = 1.4 + (i % 4);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(
        size * 0.33,
        y + Math.sin(i * 0.7) * 11,
        size * 0.66,
        y - Math.cos(i * 0.5) * 11,
        size,
        y + Math.sin(i) * 4
      );
      ctx.stroke();
    }
    ctx.globalAlpha = 1.0;

    const tex = new THREE.CanvasTexture(canvas);
    tex.flipY = flipY;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  private createProceduralBaizeTexture(spec: BoardPaletteSpec): THREE.CanvasTexture {
    const size = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    const grad = ctx.createRadialGradient(
      size * 0.5,
      size * 0.5,
      size * 0.08,
      size * 0.5,
      size * 0.5,
      size * 0.72
    );
    grad.addColorStop(0.0, spec.baizeCenter);
    grad.addColorStop(0.72, spec.baizeCenter);
    grad.addColorStop(1.0, spec.baizeEdge);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    ctx.lineWidth = 1.1;
    for (let i = 0; i < size; i += 4) {
      ctx.strokeStyle = i % 8 === 0 ? spec.baizeWeaveLight : spec.baizeWeaveDark;
      ctx.globalAlpha = i % 8 === 0 ? 0.14 : 0.18;
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();
    }
    ctx.globalAlpha = 1.0;

    const edgeShadow = 36;
    const topGrad = ctx.createLinearGradient(0, 0, 0, edgeShadow);
    topGrad.addColorStop(0, 'rgba(0, 0, 0, 0.42)');
    topGrad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, size, edgeShadow);

    const botGrad = ctx.createLinearGradient(0, size, 0, size - edgeShadow);
    botGrad.addColorStop(0, 'rgba(0, 0, 0, 0.42)');
    botGrad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, size - edgeShadow, size, edgeShadow);

    const leftGrad = ctx.createLinearGradient(0, 0, edgeShadow, 0);
    leftGrad.addColorStop(0, 'rgba(0, 0, 0, 0.36)');
    leftGrad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = leftGrad;
    ctx.fillRect(0, 0, edgeShadow, size);

    const rightGrad = ctx.createLinearGradient(size, 0, size - edgeShadow, 0);
    rightGrad.addColorStop(0, 'rgba(0, 0, 0, 0.36)');
    rightGrad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = rightGrad;
    ctx.fillRect(size - edgeShadow, 0, edgeShadow, size);

    ctx.save();
    ctx.translate(size * 0.5, size * 0.5);
    ctx.strokeStyle = 'rgba(212, 164, 65, 0.22)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, -44);
    ctx.lineTo(64, 0);
    ctx.lineTo(0, 44);
    ctx.lineTo(-64, 0);
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(212, 164, 65, 0.16)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const tex = new THREE.CanvasTexture(canvas);
    tex.flipY = false;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  private createProceduralPointTexture(
    coreHex: string,
    grainHex: string,
    borderHex: string,
    innerPinHex: string
  ): THREE.CanvasTexture {
    const w = 512;
    const h = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = coreHex;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 90; i++) {
      const x = (i / 90) * w;
      ctx.strokeStyle = i % 2 === 0 ? grainHex : innerPinHex;
      ctx.globalAlpha = i % 2 === 0 ? 0.16 : 0.06;
      ctx.lineWidth = 2.0 + (i % 3);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(
        x + Math.sin(i * 0.9) * 10,
        h * 0.35,
        x - Math.cos(i * 0.7) * 10,
        h * 0.7,
        x + Math.sin(i * 0.5) * 6,
        h
      );
      ctx.stroke();
    }
    ctx.globalAlpha = 1.0;

    const leftEbonyPts: [number, number][] = [];
    const leftPinOuterPts: [number, number][] = [];
    const leftPinInnerPts: [number, number][] = [];

    for (let py = 0; py <= h; py += 8) {
      const t = 1.0 - py / h;
      const physWidth = 1.0 * (1.0 - t) + 0.056 * t;
      const ebonyFrac = Math.min(0.38, 0.030 / physWidth);
      const pinOuterFrac = Math.min(0.45, 0.041 / physWidth);
      leftEbonyPts.push([ebonyFrac * w, py]);
      leftPinOuterPts.push([ebonyFrac * w, py]);
      leftPinInnerPts.push([pinOuterFrac * w, py]);
    }

    ctx.fillStyle = borderHex;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (const [px, py] of leftEbonyPts) ctx.lineTo(px, py);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(w, 0);
    for (const [px, py] of leftEbonyPts) ctx.lineTo(w - px, py);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = innerPinHex;
    ctx.globalAlpha = 0.78;
    ctx.beginPath();
    for (let i = 0; i < leftPinOuterPts.length; i++) {
      const [px, py] = leftPinOuterPts[i];
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    for (let i = leftPinInnerPts.length - 1; i >= 0; i--) {
      const [px, py] = leftPinInnerPts[i];
      ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i < leftPinOuterPts.length; i++) {
      const [px, py] = leftPinOuterPts[i];
      if (i === 0) ctx.moveTo(w - px, py);
      else ctx.lineTo(w - px, py);
    }
    for (let i = leftPinInnerPts.length - 1; i >= 0; i--) {
      const [px, py] = leftPinInnerPts[i];
      ctx.lineTo(w - px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1.0;

    ctx.fillStyle = borderHex;
    ctx.fillRect(0, 0, w, 12);

    const tex = new THREE.CanvasTexture(canvas);
    tex.flipY = false;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  private createDoublingCubeTexture(value: number): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, 256, 256);

    ctx.strokeStyle = 'rgba(212, 164, 65, 0.9)';
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, 220, 220);

    ctx.fillStyle = '#f5d378';
    ctx.font = 'bold 110px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(value === 1 ? 64 : value), 128, 118);

    // Subtitle clarifies stake
    ctx.fillStyle = 'rgba(212, 164, 65, 0.85)';
    ctx.font = 'bold 24px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(value === 1 ? '1× STAKE' : `${value}× STAKE`, 128, 186);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private buildRailPointNumbers(): void {
    for (let p = 1; p <= 24; p++) {
      const info = getPointCoord(p);
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 64;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = 'rgba(10, 6, 4, 0.88)';
      ctx.beginPath();
      ctx.roundRect(6, 6, 116, 52, 12);
      ctx.fill();
      ctx.strokeStyle = 'rgba(212, 164, 65, 0.75)';
      ctx.lineWidth = 3.2;
      ctx.stroke();

      ctx.fillStyle = '#f5d378';
      ctx.font = 'bold 31px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(p), 64, 34);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(0.68, 0.34),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
      );
      plane.rotation.x = -Math.PI / 2;
      const zRail = info.isTopRow ? -5.9 : 5.9;
      plane.position.set(info.x, 0.532, zRail);
      this.railLabelsGroup.add(plane);
    }
  }

  public setPointLabelsVisible(visible: boolean): void {
    this.pointLabelsVisible = visible;
    this.railLabelsGroup.visible = visible;
  }

  public setBoardPalette(paletteId: BoardPaletteId): void {
    if (!BOARD_PALETTES[paletteId]) return;
    this.currentPalette = paletteId;
    const spec = BOARD_PALETTES[paletteId];

    this.activePaletteTextures.forEach((t) => t.dispose());
    this.activePaletteTextures = [];

    const baizeTex = this.createProceduralBaizeTexture(spec);
    const oddPointTex = this.createProceduralPointTexture(
      spec.oddPointCore,
      spec.oddPointGrain,
      spec.pointBorder,
      spec.pointInnerPin
    );
    const evenPointTex = this.createProceduralPointTexture(
      spec.evenPointCore,
      spec.evenPointGrain,
      spec.pointBorder,
      spec.pointInnerPin
    );
    const trayTex = this.createProceduralWoodTexture(spec.trayVelvet, spec.woodGrain, 256);

    this.activePaletteTextures.push(baizeTex, oddPointTex, evenPointTex, trayTex);

    this.boardMaterials.felt.forEach((m) => {
      m.map = baizeTex;
      m.color.set(0xffffff);
      m.roughness = 0.94;
      m.needsUpdate = true;
    });

    this.boardMaterials.oddPoint.forEach((m) => {
      m.map = oddPointTex;
      m.color.set(0xffffff);
      m.roughness = 0.38;
      m.metalness = 0.08;
      m.needsUpdate = true;
    });

    this.boardMaterials.evenPoint.forEach((m) => {
      m.map = evenPointTex;
      m.color.set(0xffffff);
      m.roughness = 0.38;
      m.metalness = 0.08;
      m.needsUpdate = true;
    });

    this.boardMaterials.velvet.forEach((m) => {
      m.map = trayTex;
      m.color.set(0xffffff);
      m.roughness = 0.92;
      m.needsUpdate = true;
    });
  }

  private buildInteractiveHitboxes(): void {
    const invisibleMat = new THREE.MeshBasicMaterial({ visible: false });

    for (let p = 1; p <= 24; p++) {
      const info = getPointCoord(p);
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.85, 4.85), invisibleMat);
      const zCenter = (info.zBase + info.zTip) * 0.5;
      box.position.set(info.x, 0.35, zCenter);
      box.userData.loc = p as CheckerLocation;
      this.boardGroup.add(box);
      this.interactiveHitboxes.push(box);
    }

    // Central Bar Hitbox ('BAR')
    const barBox = new THREE.Mesh(new THREE.BoxGeometry(1.28, 1.1, 10.5), invisibleMat);
    barBox.position.set(0, 0.55, 0);
    barBox.userData.loc = 'BAR' as CheckerLocation;
    this.boardGroup.add(barBox);
    this.interactiveHitboxes.push(barBox);

    // Bear-Off Tray Hitbox ('OFF')
    const offBox = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.0, 11.2), invisibleMat);
    offBox.position.set(8.25, 0.45, 0);
    offBox.userData.loc = 'OFF' as CheckerLocation;
    this.boardGroup.add(offBox);
    this.interactiveHitboxes.push(offBox);
  }

  private loadHeadlessBlenderAssets(): void {
    const loader = new GLTFLoader();

    loader.load(
      '/models/backgammon_set.glb',
      (gltf) => {
        const root = gltf.scene;
        const templates: Record<string, THREE.Object3D> = {};

        root.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            for (const mat of mats) {
              if (mat instanceof THREE.MeshStandardMaterial) {
                const name = mat.name.toLowerCase();
                if (name.includes('wood')) this.boardMaterials.wood.push(mat);
                else if (name.includes('felt')) this.boardMaterials.felt.push(mat);
                else if (name.includes('velvet')) this.boardMaterials.velvet.push(mat);
                else if (name.includes('odd') || name.includes('crimson') || name.includes('point_crimson')) {
                  this.boardMaterials.oddPoint.push(mat);
                } else if (name.includes('even') || name.includes('cream') || name.includes('point_cream')) {
                  this.boardMaterials.evenPoint.push(mat);
                } else if (name.includes('lapis') || name.includes('cube')) {
                  this.boardMaterials.lapisCube.push(mat);
                }
              }
            }
          }
        });

        const templateNames = [
          'Checker_White_Template',
          'Checker_Black_Template',
          'Die_Template',
          'Doubling_Cube_Template',
        ];
        templateNames.forEach((name) => {
          const found = root.getObjectByName(name);
          if (found) {
            templates[name] = found;
            found.removeFromParent();
          }
        });

        // Upgrade Checker Inlays with Antique Brass
        const whiteTpl = templates['Checker_White_Template'];
        if (whiteTpl) {
          const antiqueGoldRing = new THREE.MeshStandardMaterial({
            color: 0xd4a441,
            metalness: 0.94,
            roughness: 0.18,
          });
          whiteTpl.traverse((c) => {
            if ((c as THREE.Mesh).isMesh) {
              const mesh = c as THREE.Mesh;
              if (Array.isArray(mesh.material) && mesh.material.length > 1) {
                mesh.material = [mesh.material[0], antiqueGoldRing];
              }
            }
          });
        }

        this.boardGroup.add(root);

        // Instantiate 15 White Checkers & 15 Black Checkers
        const blackTpl = templates['Checker_Black_Template'];
        for (let i = 0; i < 15; i++) {
          const wMesh = whiteTpl.clone(true);
          wMesh.castShadow = true;
          this.boardGroup.add(wMesh);
          this.whiteCheckers.push(wMesh);

          const bMesh = blackTpl.clone(true);
          bMesh.castShadow = true;
          this.boardGroup.add(bMesh);
          this.blackCheckers.push(bMesh);
        }

        // Instantiate 2 Casino Dice
        const dieTpl = templates['Die_Template'];
        for (let i = 0; i < 2; i++) {
          const dMesh = dieTpl.clone(true);
          dMesh.castShadow = true;
          dMesh.position.set(-8.25, 0.28, -1.2 - i * 0.72);
          dMesh.quaternion.copy(getDieOrientation(i === 0 ? 6 : 5, 0.3 * i));
          this.boardGroup.add(dMesh);
          this.dieMeshes.push(dMesh);
        }

        // Instantiate Doubling Cube
        const cubeTpl = templates['Doubling_Cube_Template'];
        if (cubeTpl) {
          this.doublingCubeGroup.add(cubeTpl);
          this.doublingCubeLabelMat = new THREE.MeshBasicMaterial({
            map: this.createDoublingCubeTexture(64),
            transparent: true,
          });
          const labelMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(0.58, 0.58),
            this.doublingCubeLabelMat
          );
          labelMesh.rotation.x = -Math.PI / 2;
          labelMesh.position.set(0, 0.325, 0);
          this.doublingCubeGroup.add(labelMesh);
        }

        this.setBoardPalette(this.currentPalette);
        this.callbacks.onAssetLoaded();
      },
      undefined,
      (err) => {
        console.error('Failed to load Backgammon GLB asset:', err);
      }
    );
  }

  /**
   * StoneMotion Orchestrator (Phase 3):
   * Coordinates lift, cubic flight, axial rotation, squash & stretch landing,
   * camera micro-push, blot pop & spin to bar, and tray socket drops.
   */
  public syncBoardState(
    state: BackgammonState,
    prevState?: BackgammonState | null,
    animatedSteps?: SingleStepMove[],
    onStepClack?: (isHit: boolean) => void
  ): void {
    if (this.doublingCubeLabelMat) {
      this.doublingCubeLabelMat.map?.dispose();
      this.doublingCubeLabelMat.map = this.createDoublingCubeTexture(state.cubeValue);
      this.doublingCubeLabelMat.needsUpdate = true;
    }
    const targetCubeZ = state.cubeOwner === 'W' ? 4.25 : state.cubeOwner === 'B' ? -4.25 : 1.55;
    this.doublingCubeGroup.position.set(-8.25, 0.34, targetCubeZ);

    if (this.whiteCheckers.length < 15 || this.blackCheckers.length < 15) return;

    const computeLayout = (s: BackgammonState) => {
      const wTransforms: { loc: CheckerLocation; position: THREE.Vector3; rotation: THREE.Euler }[] = [];
      const bTransforms: { loc: CheckerLocation; position: THREE.Vector3; rotation: THREE.Euler }[] = [];

      for (let p = 1; p <= 24; p++) {
        const st = s.points[p];
        if (st.count > 0 && st.color) {
          for (let i = 0; i < st.count; i++) {
            const tf = getCheckerTransform(p, st.color, i, st.count);
            if (st.color === 'W') wTransforms.push({ loc: p, ...tf });
            else bTransforms.push({ loc: p, ...tf });
          }
        }
      }
      for (let i = 0; i < s.bar.W; i++) {
        wTransforms.push({ loc: 'BAR', ...getCheckerTransform('BAR', 'W', i, s.bar.W) });
      }
      for (let i = 0; i < s.bar.B; i++) {
        bTransforms.push({ loc: 'BAR', ...getCheckerTransform('BAR', 'B', i, s.bar.B) });
      }
      for (let i = 0; i < s.borneOff.W; i++) {
        wTransforms.push({ loc: 'OFF', ...getCheckerTransform('OFF', 'W', i, s.borneOff.W) });
      }
      for (let i = 0; i < s.borneOff.B; i++) {
        bTransforms.push({ loc: 'OFF', ...getCheckerTransform('OFF', 'B', i, s.borneOff.B) });
      }
      return { W: wTransforms, B: bTransforms };
    };

    const nextLayout = computeLayout(state);
    this.activeMotionTasks = [];

    const applyCheckersForColor = (color: PlayerColor, meshes: THREE.Object3D[]) => {
      const list = nextLayout[color];
      const used = new Array<boolean>(list.length).fill(false);
      const assignments = new Array<number>(meshes.length).fill(-1);

      for (let m = 0; m < meshes.length; m++) {
        const curP = meshes[m].position;
        for (let t = 0; t < list.length; t++) {
          if (!used[t] && curP.distanceToSquared(list[t].position) < 0.0025) {
            used[t] = true;
            assignments[m] = t;
            break;
          }
        }
      }

      for (let m = 0; m < meshes.length; m++) {
        if (assignments[m] !== -1) continue;
        let bestIdx = -1;
        let bestDist = Infinity;
        for (let t = 0; t < list.length; t++) {
          if (!used[t]) {
            const d = meshes[m].position.distanceToSquared(list[t].position);
            if (d < bestDist) {
              bestDist = d;
              bestIdx = t;
            }
          }
        }
        if (bestIdx !== -1) {
          used[bestIdx] = true;
          assignments[m] = bestIdx;
        }
      }

      for (let m = 0; m < meshes.length; m++) {
        const mesh = meshes[m];
        const tIdx = assignments[m];
        if (tIdx === -1) continue;
        const target = list[tIdx];
        mesh.userData.loc = target.loc;
        mesh.userData.color = color;

        const dist = mesh.position.distanceTo(target.position);
        if (prevState && animatedSteps && animatedSteps.length > 0 && dist > 0.08) {
          const fromPos = mesh.position.clone();
          const fromQuat = mesh.quaternion.clone();
          const toQuat = new THREE.Quaternion().setFromEuler(target.rotation);
          const isHitVictim = color !== prevState.turn && target.loc === 'BAR';
          const isBearOff = target.loc === 'OFF';
          const isBarEntry = mesh.userData.loc === 'BAR' || fromPos.x === 0;

          if (this.reducedMotion) {
            // Mandated 150ms linear slide for reduced motion
            this.activeMotionTasks.push({
              mesh,
              fromPos,
              toPos: target.position.clone(),
              fromQuat,
              toQuat,
              targetScale: new THREE.Vector3(1, 1, 1),
              peakHeight: 0,
              elapsed: 0,
              duration: 0.15,
              delay: 0,
              isHitVictim: false,
              isBearOff,
              isBarEntry,
              phase: 'flight',
              onImpact: () => onStepClack?.(isHitVictim),
            });
            continue;
          }

          const delay = isHitVictim ? 0.10 : 0.0;
          let duration = Math.min(0.52, Math.max(0.30, 0.24 + dist * 0.024));
          if (isBearOff) duration = 0.62;
          if (isHitVictim) duration = 0.52;

          const peakHeight = isHitVictim
            ? 2.4
            : isBearOff
              ? 1.45
              : Math.min(1.6, 0.9 + dist * 0.07);

          if (isHitVictim) {
            this.triggerBrassShockwave(target.position);
            this.lampSwingVelocity = 0.045; // 2 degree lamp swing
          }

          this.activeMotionTasks.push({
            mesh,
            fromPos,
            toPos: target.position.clone(),
            fromQuat,
            toQuat,
            targetScale: new THREE.Vector3(1, 1, 1),
            peakHeight,
            elapsed: 0,
            duration,
            delay,
            isHitVictim,
            isBearOff,
            isBarEntry,
            phase: 'flight',
            onImpact: () => onStepClack?.(isHitVictim),
          });
        } else {
          mesh.position.copy(target.position);
          mesh.rotation.copy(target.rotation);
          mesh.scale.set(1, 1, 1);
        }
      }
    };

    applyCheckersForColor('W', this.whiteCheckers);
    applyCheckersForColor('B', this.blackCheckers);
  }

  public rollDice3D(d1: number, d2: number, player: PlayerColor, isOpeningRoll = false): void {
    if (this.dieMeshes.length < 2) return;
    this.activeDieAnims = [];

    const values = [d1, d2];
    const offsets = [
      new THREE.Vector3(-0.65, 0, -0.45),
      new THREE.Vector3(0.65, 0, 0.45),
    ];

    for (let i = 0; i < 2; i++) {
      const mesh = this.dieMeshes[i];
      let startOrigin: THREE.Vector3;
      let endP: THREE.Vector3;

      if (isOpeningRoll) {
        if (i === 0) {
          startOrigin = new THREE.Vector3(7.2, 2.3, 2.8);
          endP = new THREE.Vector3(3.2, 0.28, 2.0);
        } else {
          startOrigin = new THREE.Vector3(-7.4, 2.3, -2.5);
          endP = new THREE.Vector3(-3.2, 0.28, -2.0);
        }
      } else {
        startOrigin =
          player === 'W' ? new THREE.Vector3(7.2, 2.3, 2.8) : new THREE.Vector3(-7.4, 2.3, -2.5);
        endP = new THREE.Vector3(
          player === 'W' ? 3.5 : -3.5,
          0.28,
          player === 'W' ? 2.2 : -2.2
        ).add(offsets[i]);
      }

      const finalQ = getDieOrientation(values[i], (i === 0 ? 0.35 : -0.48) + Math.PI * 0.15);
      const axis = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() * 0.6 + 0.4,
        Math.random() - 0.5
      ).normalize();

      mesh.position.copy(startOrigin);
      this.activeDieAnims.push({
        mesh,
        startPos: startOrigin.clone().add(new THREE.Vector3(0, i * 0.25, 0)),
        endPos: endP,
        finalQuat: finalQ,
        spinAxis: axis,
        elapsed: 0,
        duration: this.reducedMotion ? 0.15 : 0.62 + i * 0.06,
      });
    }

    // Screen stays in place
  }

  /**
   * Phase 4 Interaction Layer:
   * Replaced debug cyan/green discs with warm brass rim on source,
   * subtle point inlay glow, and ghost landing stone previews.
   */
  public setInteractionHighlights(
    movableSources: CheckerLocation[],
    selectedLoc: CheckerLocation | null,
    destinations: DestinationOption[]
  ): void {
    this.movableSources = new Set(movableSources);
    this.selectedLoc = selectedLoc;
    this.validDestinations = destinations;
    this.rebuildHighlightMeshes();
  }

  public showHintTrajectory(steps: SingleStepMove[]): void {
    this.clearGroup(this.hintArcGroup);
    if (steps.length === 0) return;

    steps.forEach((step, idx) => {
      const p0 = this.getLocationAnchor3D(step.from);
      const p2 = this.getLocationAnchor3D(step.to);
      const mid = p0.clone().add(p2).multiplyScalar(0.5);
      mid.y = Math.max(p0.y, p2.y) + 1.6 + idx * 0.25;

      // Thin engraved gold arc with brass steps
      const curve = new THREE.QuadraticBezierCurve3(p0, mid, p2);
      const tubeGeo = new THREE.TubeGeometry(curve, 32, 0.024, 8, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: step.isHit ? 0x8f1d2c : 0xd4a441,
        transparent: true,
        opacity: 0.92,
      });
      this.hintArcGroup.add(new THREE.Mesh(tubeGeo, tubeMat));

      // Delicate brass footstep marker at landing
      const ringGeo = new THREE.RingGeometry(0.32, 0.44, 32);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMesh = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({
          color: step.isHit ? 0x8f1d2c : 0xd4a441,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.95,
        })
      );
      ringMesh.position.set(p2.x, p2.y + 0.04, p2.z);
      this.hintArcGroup.add(ringMesh);
    });
  }

  public clearHintTrajectory(): void {
    this.clearGroup(this.hintArcGroup);
  }

  private getLocationAnchor3D(loc: CheckerLocation): THREE.Vector3 {
    if (loc === 'BAR') return new THREE.Vector3(0, 0.65, 0);
    if (loc === 'OFF') return new THREE.Vector3(8.25, 0.55, 0);
    const pt = getPointCoord(loc);
    return new THREE.Vector3(pt.x, 0.18, pt.zBase + pt.zDir * 1.65);
  }

  private clearGroup(group: THREE.Group): void {
    while (group.children.length > 0) {
      const child = group.children[0] as THREE.Mesh;
      group.remove(child);
      child.geometry?.dispose();
      if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
      else child.material?.dispose();
    }
  }

  private rebuildHighlightMeshes(): void {
    this.clearGroup(this.warmHighlightGroup);
    this.clearGroup(this.ghostStoneGroup);

    // 1. Warm burnished gold rim on movable sources (no cyan rings!)
    for (const src of this.movableSources) {
      const isSel = src === this.selectedLoc;
      const anchor = this.getTopCheckerPositionAt(src) || this.getLocationAnchor3D(src);

      const ringGeo = new THREE.RingGeometry(isSel ? 0.44 : 0.42, isSel ? 0.56 : 0.50, 36);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: isSel ? 0xf5d378 : 0xd4a441,
        transparent: true,
        opacity: isSel ? 0.95 : 0.72,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(anchor.x, anchor.y + (isSel ? 0.14 : 0.03), anchor.z);
      this.warmHighlightGroup.add(ring);
    }

    // 2. Translucent ghost stones on destination points (oxblood on hit, no green discs!)
    if (this.selectedLoc !== null) {
      const fromPos = this.getTopCheckerPositionAt(this.selectedLoc) || this.getLocationAnchor3D(this.selectedLoc);

      for (const dest of this.validDestinations) {
        const toPos = this.getDestinationLandingPreview(dest.to);
        const isHit = dest.includesHit;
        const colorHex = isHit ? 0x8f1d2c : dest.to === 'OFF' ? 0xd4a441 : 0xf5d378;

        // Ghost stone cylinder preview
        const ghostGeo = new THREE.CylinderGeometry(
          BOARD_CONSTANTS.CHECKER_RADIUS,
          BOARD_CONSTANTS.CHECKER_RADIUS,
          BOARD_CONSTANTS.CHECKER_HEIGHT,
          32
        );
        const ghostMat = new THREE.MeshStandardMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.45,
          roughness: 0.35,
          metalness: 0.2,
        });
        const ghostMesh = new THREE.Mesh(ghostGeo, ghostMat);
        ghostMesh.position.set(toPos.x, toPos.y + BOARD_CONSTANTS.CHECKER_HEIGHT * 0.5, toPos.z);
        this.ghostStoneGroup.add(ghostMesh);

        // Thin warm arch connecting source to destination
        const mid = fromPos.clone().add(toPos).multiplyScalar(0.5);
        mid.y = Math.max(fromPos.y, toPos.y) + 1.25;
        const curve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(fromPos.x, fromPos.y + 0.15, fromPos.z),
          mid,
          new THREE.Vector3(toPos.x, toPos.y + 0.05, toPos.z)
        );
        const arcGeo = new THREE.TubeGeometry(curve, 24, 0.02, 6, false);
        const arcMat = new THREE.MeshBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.65,
        });
        this.ghostStoneGroup.add(new THREE.Mesh(arcGeo, arcMat));
      }
    }
  }

  private getTopCheckerPositionAt(loc: CheckerLocation): THREE.Vector3 | null {
    const list = [...this.whiteCheckers, ...this.blackCheckers].filter(
      (m) => m.userData.loc === loc
    );
    if (list.length === 0) return null;
    let highest = list[0];
    for (let i = 1; i < list.length; i++) {
      if (list[i].position.y > highest.position.y) highest = list[i];
    }
    return highest.position.clone();
  }

  private getDestinationLandingPreview(loc: CheckerLocation): THREE.Vector3 {
    if (loc === 'OFF') {
      return new THREE.Vector3(8.25, 0.12, 0);
    }
    if (loc === 'BAR') {
      return new THREE.Vector3(0, 0.55, 0);
    }
    const all = [...this.whiteCheckers, ...this.blackCheckers];
    const count = all.filter((m) => m.userData.loc === loc).length;
    const tf = getCheckerTransform(loc, 'W', Math.min(count, 4), Math.max(count + 1, 1));
    return tf.position;
  }

  private bindPointerEvents(): void {
    const dom = this.renderer.domElement;

    dom.addEventListener('pointerdown', (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
    });

    dom.addEventListener('pointermove', (e) => {
      const loc = this.pickLocation(e.clientX, e.clientY);
      if (loc !== this.hoveredLoc) {
        this.hoveredLoc = loc;
        const isActionable =
          loc !== null &&
          (this.movableSources.has(loc) || this.validDestinations.some((d) => d.to === loc));
        dom.style.cursor = isActionable ? 'pointer' : 'default';
        this.callbacks.onHoverLocation(loc);
      }
    });

    dom.addEventListener('pointerup', (e) => {
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      if (Math.hypot(dx, dy) > 7) return;

      const loc = this.pickLocation(e.clientX, e.clientY);
      if (loc !== null) {
        this.callbacks.onClickLocation(loc);
      }
    });
  }

  private pickLocation(clientX: number, clientY: number): CheckerLocation | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    const checkerHits = this.raycaster.intersectObjects(
      [...this.whiteCheckers, ...this.blackCheckers],
      true
    );
    for (const hit of checkerHits) {
      let cur: THREE.Object3D | null = hit.object;
      while (cur && cur.userData.loc === undefined) {
        cur = cur.parent;
      }
      if (cur && cur.userData.loc !== undefined) {
        return cur.userData.loc as CheckerLocation;
      }
    }

    const boxHits = this.raycaster.intersectObjects(this.interactiveHitboxes, false);
    if (boxHits.length > 0) {
      return boxHits[0].object.userData.loc as CheckerLocation;
    }

    return null;
  }

  private handleResize = (): void => {
    this.fitCameraToBoard();
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h);
  };

  private animate = (): void => {
    this.rafId = requestAnimationFrame(this.animate);
    if (!this.isVisible) return;

    const dt = Math.min(0.05, this.clock.getDelta());
    this.pulseTime += dt;

    this.cameraController.update(dt);

    // Lamp Swing Dampening
    if (Math.abs(this.lampSwingVelocity) > 0.0005 || Math.abs(this.lampSwingAngle) > 0.001) {
      const spring = -12.0 * this.lampSwingAngle;
      const damping = -2.8 * this.lampSwingVelocity;
      this.lampSwingVelocity += (spring + damping) * dt;
      this.lampSwingAngle += this.lampSwingVelocity * dt;
      this.pendantLampGroup.rotation.z = this.lampSwingAngle;
    }

    // Shockwave expansion on hit
    if (this.shockwaveRingMesh && this.shockwaveElapsed < this.shockwaveDuration) {
      this.shockwaveElapsed += dt;
      const t = this.shockwaveElapsed / this.shockwaveDuration;
      const scale = 1.0 + t * 4.2;
      this.shockwaveRingMesh.scale.set(scale, scale, scale);
      (this.shockwaveRingMesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.85 * (1 - t));
    }

    // Subtle Dust Drift
    if (this.dustPoints) {
      const pos = this.dustPoints.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < pos.length / 3; i++) {
        pos[i * 3 + 1] -= dt * 0.22;
        if (pos[i * 3 + 1] < 0.2) {
          pos[i * 3 + 1] = 7.5;
        }
      }
      this.dustPoints.geometry.attributes.position.needsUpdate = true;
    }

    // StoneMotion Orchestration (Phase 3)
    for (let i = this.activeMotionTasks.length - 1; i >= 0; i--) {
      const task = this.activeMotionTasks[i];
      if (task.delay > 0) {
        task.delay -= dt;
        continue;
      }
      task.elapsed += dt;
      const rawT = Math.min(1, task.elapsed / task.duration);

      if (this.reducedMotion) {
        // Fast linear slide
        task.mesh.position.lerpVectors(task.fromPos, task.toPos, rawT);
        task.mesh.quaternion.slerpQuaternions(task.fromQuat, task.toQuat, rawT);
      } else {
        // Cubic flight curve with squash & stretch landing
        // EaseInOutCubic
        const ease = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
        task.mesh.position.lerpVectors(task.fromPos, task.toPos, ease);

        // Parabolic arc peak
        task.mesh.position.y =
          THREE.MathUtils.lerp(task.fromPos.y, task.toPos.y, ease) +
          Math.sin(rawT * Math.PI) * task.peakHeight;

        // Axial spin during flight
        task.mesh.quaternion.slerpQuaternions(task.fromQuat, task.toQuat, ease);
        if (task.isHitVictim) {
          task.mesh.rotateY(dt * 24.0);
        }

        // Squash & Stretch on impact (last 15% of flight)
        if (rawT > 0.85) {
          const impactT = (rawT - 0.85) / 0.15;
          const squash = Math.sin(impactT * Math.PI) * 0.16;
          task.mesh.scale.set(1.0 + squash * 0.5, 1.0 - squash, 1.0 + squash * 0.5);
        } else {
          task.mesh.scale.set(1, 1, 1);
        }
      }

      if (rawT >= 1) {
        task.mesh.position.copy(task.toPos);
        task.mesh.quaternion.copy(task.toQuat);
        task.mesh.scale.set(1, 1, 1);
        if (!task.impactFired) {
          task.impactFired = true;
          task.onImpact?.(task.isHitVictim);
        }
        this.activeMotionTasks.splice(i, 1);
      }
    }

    // Animate Tumbling Casino Dice
    for (let i = this.activeDieAnims.length - 1; i >= 0; i--) {
      const d = this.activeDieAnims[i];
      d.elapsed += dt;
      const rawT = Math.min(1, d.elapsed / d.duration);

      if (this.reducedMotion) {
        d.mesh.position.lerpVectors(d.startPos, d.endPos, rawT);
        d.mesh.quaternion.slerp(d.finalQuat, rawT);
      } else {
        const ease = 1 - Math.pow(1 - rawT, 3);
        d.mesh.position.lerpVectors(d.startPos, d.endPos, ease);
        d.mesh.position.y += Math.sin(rawT * Math.PI) * (1.2 * (1 - rawT * 0.5));

        const rotSpeed = (1 - rawT) * 16.0 * dt;
        d.mesh.rotateOnAxis(d.spinAxis, rotSpeed);
        d.mesh.quaternion.slerp(d.finalQuat, rawT * 0.35);
      }

      if (rawT >= 1) {
        d.mesh.position.copy(d.endPos);
        d.mesh.quaternion.copy(d.finalQuat);
        this.activeDieAnims.splice(i, 1);
      }
    }

    this.renderer.render(this.scene, this.camera);
  };
}
