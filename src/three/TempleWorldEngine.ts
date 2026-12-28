import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { SpatialAudioEngine } from '../audio/spatialAudio';
import { BIBLICAL_CHARACTERS, type BiblicalCharacter } from '../data/biblicalCharacters';
import { LIGHTING_PRESETS, STATIONS } from '../data/content';
import { COMPENDIUM_CHARACTERS, HALL_COMMUNITIES } from '../data/communitiesAndCharacters';
import { getHistoricalFigureById } from '../data/historicalFigures18';
import {
  SANCTUARY_NPC_PLACEMENTS,
  VIRTUE_STATIONS,
  type SanctuaryNpcPlacement,
} from '../data/newContent';
import {
  computeProphetDesiredPosition,
  getDomeRingStates,
  getNextThreeFaithsTarget,
} from '../game/progression';
import {
  LANGUAGE_DIRECTION,
  THREE_FAITHS_STATIONS,
  UI_TRANSLATIONS,
} from '../i18n/translations';
import type {
  CameraMode,
  CommunityId,
  Gender,
  LanguageCode,
  LightingMode,
  ThreeFaithsStation,
  VirtueId,
} from '../types';
import {
  createHallOfCommunitiesPavilion,
  createHistorical18SanctuaryNode,
  createSanctuaryCompendiumNPC,
  createVirtueStationMonument,
  updateHallLanguageLabels,
  type HallOfCommunitiesVisual,
  type SanctuaryNpcVisual,
  type VirtueStationVisual,
} from './hallAndVirtues';
import {
  createAtmosphericParticles,
  createBiblicalCharacterNPC,
  createEnvironmentFoliage,
  createHumanCharacter,
  createProphetGuideNPC,
  createThreeFaithsLandmark,
  getGuideBubbleLabel,
  updateBuildingFacadeSign,
  updateLabelSprite,
  type HumanRig,
  type ProphetRig,
  type ThreeFaithsLandmarkVisual,
} from './models';
import { createProceduralTextures, type ProceduralTextureSet } from './textures';
import {
  computeEffectivePixelRatio,
  resolveGraphicsProfile,
  stepLightingExposure,
  type GraphicsProfile,
} from './graphicsProfiles';

export type NearbyTarget =
  | null
  | { type: 'entrance'; label: string }
  | { type: 'gate'; label: string }
  | { type: 'hall'; communityId?: CommunityId; initialMainView?: 'circle' | 'timeline' | 'symbols'; label: string }
  | { type: 'virtue'; virtueId: VirtueId; label: string }
  | { type: 'station'; id: number; label: string }
  | { type: 'three_faiths_station'; stationId: ThreeFaithsStation['id']; label: string }
  | { type: 'character'; characterId: string; label: string }
  | { type: 'compendium_character'; characterId: string; label: string }
  | { type: 'prophet'; label: string };

export interface ArcadeSnapshot {
  progress: number;
  timeLeft: number;
  duration: number;
  lives: number;
  maxLives: number;
  stability: number;
  statusText?: string;
  phaseLabel?: string;
  inWindow?: boolean;
  strikeFlash?: boolean;
}

export interface EngineCallbacks {
  onNearbyChange: (target: NearbyTarget) => void;
  onInteract: (target: NonNullable<NearbyTarget>) => void;
  onArcadeUpdate: (snapshot: ArcadeSnapshot) => void;
  onArcadeComplete: (stationId: number) => void;
  onArcadeFail: (stationId: number, reason: string) => void;
  onContextLost: (lost: boolean) => void;
  onToast: (msg: string) => void;
  onIntroTourProgress?: (progress: number) => void;
  onIntroTourComplete?: () => void;
}

interface PeerActor {
  character: BiblicalCharacter;
  rig: HumanRig;
  cx: number;
  cz: number;
  radius: number;
  angle: number;
  speed: number;
  currentYaw: number;
}

const SIMON_FREQS = [293.66, 392.0, 493.88]; // D4, G4, B4
const SIMON_ROUNDS: number[][] = [
  [0, 2, 1],
  [2, 0, 1, 2],
];
const ARCADE_DURATIONS = [120, 120, 120, 120];
const MAX_LIVES = 5;

const HASHTIYA_LAYERS = [
  { name: 'אֲדָמָה — עֲצִירָה', color: 0x10b981, freq: 293.66 },
  { name: 'מַיִם — נְשִׁימָה', color: 0x0ea5e9, freq: 369.99 },
  { name: 'קְהִלָּה — הַקְשָׁבָה', color: 0xf59e0b, freq: 440.0 },
  { name: 'לֵב — שָׁלוֹם', color: 0xa855f7, freq: 587.33 },
];

const SPAWN_POS = new THREE.Vector3(0, 0, 10.6);
const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();
const _currentLookAt = new THREE.Vector3(0, 6.2, 0);

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export class TempleWorldEngine {
  private container: HTMLElement;
  private audio: SpatialAudioEngine;
  private callbacks: EngineCallbacks;
  private isSoftwareGl: boolean;
  private graphicsProfile: GraphicsProfile;
  private targetExposure = LIGHTING_PRESETS[0].exposure;

  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private hemiLight: THREE.HemisphereLight;
  private keyLight: THREE.DirectionalLight;
  private rimLight: THREE.DirectionalLight;
  private starField: THREE.Points;

  private textures: ProceduralTextureSet;
  private worldGroup: THREE.Group;
  private arcadeGroup: THREE.Group;
  private groundMesh!: THREE.Mesh;
  private walkMarker!: THREE.Mesh;
  private hallPavilion!: HallOfCommunitiesVisual;
  private virtueVisuals: VirtueStationVisual[] = [];
  private sanctuaryNpcs: SanctuaryNpcVisual[] = [];
  private threeFaithsLandmarks: ThreeFaithsLandmarkVisual[] = [];
  private peers: PeerActor[] = [];
  private envColliders: Array<{ x: number; z: number; r: number }> = [];
  private particles!: { points: THREE.Points; baseY: Float32Array; speeds: Float32Array };
  private disposables: Array<{ dispose: () => void }> = [];

  private playerRig: HumanRig | null = null;
  private playerRingsGroup: THREE.Group | null = null;
  private prophetRig: ProphetRig | null = null;
  private prophetLanguage: LanguageCode = 'he';
  private prophetPos = new THREE.Vector3(-4.2, 0, 11.2);
  private prophetYaw = 0.52;
  private prophetWalking = false;
  private playerPos = SPAWN_POS.clone();
  private yaw = Math.PI;
  private gender: Gender = 'female';
  private completedStations: [boolean, boolean, boolean, boolean] = [false, false, false, false];
  private completedThreeFaithsIds: ThreeFaithsStation['id'][] = [];
  private completedVirtueIds: VirtueId[] = [];
  private language: LanguageCode = 'he';
  private lightingMode: LightingMode = 0;
  private cameraMode: CameraMode = 0;
  private started = false;
  private paused = false;
  private gateUnlocked = false;
  private reducedMotion = false;
  private hoveredEntityKey: string | null = null;
  private lastHoverCheckMs = 0;

  // Opening diagonal bird's-eye aerial flyover tour
  private introTourActive = true;
  private introTourElapsed = 0;
  private readonly introTourDuration = 9.0;
  private introTourLastProgress = -1;
  private introOrbitBaseTime = 0;
  private introOrbitStartAngle = 0.78;
  private introPosCurve: THREE.CatmullRomCurve3 = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-48, 36, 48),
      new THREE.Vector3(-28, 22, 16),
      new THREE.Vector3(-6, 17, 2),
      new THREE.Vector3(18, 21, -18),
      new THREE.Vector3(46, 33, -44),
      new THREE.Vector3(28, 17.5, 26),
    ],
    false,
    'catmullrom',
    0.5,
  );
  private introLookCurve: THREE.CatmullRomCurve3 = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(0, 4.5, 0),
      new THREE.Vector3(-8, 4.2, -4),
      new THREE.Vector3(2, 5.2, -4),
      new THREE.Vector3(12, 4.5, -14),
      new THREE.Vector3(0, 4.5, 0),
      new THREE.Vector3(0, 6.2, 0),
    ],
    false,
    'catmullrom',
    0.5,
  );

  // Free mouse camera orbit & zoom state
  private orbitYawOffset = 0;
  private orbitPitch = 0.42;
  private orbitDist = 12.2;
  private overviewDist = 44;

  // Click-to-move / click-to-interact state
  private walkTarget: THREE.Vector3 | null = null;
  private pendingInteract: NearbyTarget = null;
  private raycaster = new THREE.Raycaster();
  private pointerNDC = new THREE.Vector2();
  private isDragging = false;
  private pointerDownPos = { x: 0, y: 0 };
  private prevPointerPos = { x: 0, y: 0 };
  private pointerMovedDist = 0;
  private activePointerId: number | null = null;
  private mouseNormX = 0; // -1..1 for mouse steering inside Bridge / Sync arcade

  private integrationBeam: THREE.Mesh | null = null;
  private integrationRingsGroup: THREE.Group | null = null;

  // Arcade mini-game state
  private inArcade = false;
  private arcadeType = -1;
  private arcadeTimer = 0;
  private arcadeDuration = 90;
  private arcadeTimeLeft = 90;
  private arcadeLives = MAX_LIVES;
  private arcadeProgress = 0;
  private arcadeStability = 100;
  private arcadeFinished = false;
  private arcadeFailed = false;
  private arcadeStrikeFlash = false;
  private strikeFlashTimer = 0;
  private arcadeStatus = '';
  private arcadeLastEmit = 0;
  private arcadeMeshes: THREE.Mesh[] = [];
  private arcadeFailTimeout: number | null = null;

  // Station 0 (Even HaShtiya 4-layer ritual) state
  private holdStoneActive = false;
  private hsLockedLayers = 0;
  private hsLayerRings: THREE.Mesh[] = [];
  private hsLockedTiers: THREE.Mesh[] = [];
  private hsWaterRipples: THREE.Mesh[] = [];
  private hsBeaconGroup: THREE.Group | null = null;
  private hsInWindow = false;
  private hsPhaseAngle = 0;
  private hsFinalHoldProgress = 0;

  // Station 1 (Simon 3 rounds) state
  private simonRoundIdx = 0;
  private simonSeq: number[] = [];
  private simonInput: number[] = [];
  private simonPlaying = false;
  private simonTimeouts: number[] = [];

  // Station 2 (Bridge) & 3 (Sync) state
  private bridgeBallX = 0;
  private syncPlayerX = 0;
  private syncTargetX = 0;

  // Input state
  private keys: Record<string, boolean> = {};
  private touchMove = { fwd: 0, turn: 0 };
  private lastNearbyKey = '';

  // Loop state
  private frameId = 0;
  private resizeObserver: ResizeObserver | null = null;
  private disposed = false;
  private prevTime = 0;
  private elapsed = 0;

  constructor(container: HTMLElement, audio: SpatialAudioEngine, callbacks: EngineCallbacks) {
    this.container = container;
    this.audio = audio;
    this.callbacks = callbacks;
    this.isSoftwareGl = detectSoftwareGl();
    this.graphicsProfile = resolveGraphicsProfile(this.isSoftwareGl);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(LIGHTING_PRESETS[0].skyHex);
    this.scene.fog = new THREE.Fog(
      LIGHTING_PRESETS[0].fogHex,
      LIGHTING_PRESETS[0].fogNear,
      LIGHTING_PRESETS[0].fogFar,
    );

    const w = Math.max(1, container.clientWidth || window.innerWidth || 1024);
    const h = Math.max(1, container.clientHeight || window.innerHeight || 768);
    this.camera = new THREE.PerspectiveCamera(56, w / h, 0.2, 260);
    const startPos = this.introPosCurve.getPoint(0);
    const startLook = this.introLookCurve.getPoint(0);
    this.camera.position.copy(startPos);
    _currentLookAt.copy(startLook);
    this.camera.lookAt(startLook);

    this.renderer = new THREE.WebGLRenderer({
      antialias: this.graphicsProfile.antialias,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = LIGHTING_PRESETS[0].exposure;
    this.targetExposure = LIGHTING_PRESETS[0].exposure;
    this.renderer.setPixelRatio(computeEffectivePixelRatio(this.graphicsProfile));
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = this.graphicsProfile.shadowsEnabled;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.touchAction = 'none';
    this.renderer.domElement.style.cursor = 'grab';
    this.container.appendChild(this.renderer.domElement);

    try {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      this.scene.environment = envTex;
      this.disposables.push(envTex);
      pmrem.dispose();
    } catch (envErr) {
      console.warn('PMREM environment fallback:', envErr);
    }

    this.hemiLight = new THREE.HemisphereLight(0xbfdcf5, 0x8b7355, 1.05);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xfff3db, 2.1);
    this.keyLight.position.set(32, 48, 26);
    if (this.graphicsProfile.shadowsEnabled) {
      this.keyLight.castShadow = true;
      this.keyLight.shadow.mapSize.set(
        this.graphicsProfile.shadowMapSize,
        this.graphicsProfile.shadowMapSize,
      );
      this.keyLight.shadow.camera.near = 4;
      this.keyLight.shadow.camera.far = 165;
      const d = 60;
      this.keyLight.shadow.camera.left = -d;
      this.keyLight.shadow.camera.right = d;
      this.keyLight.shadow.camera.top = d;
      this.keyLight.shadow.camera.bottom = -d;
      this.keyLight.shadow.bias = -0.0005;
      this.keyLight.shadow.normalBias = 0.03;
    }
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0xb7d5f0, 0.7);
    this.rimLight.position.set(-28, 22, -38);
    this.scene.add(this.rimLight);

    this.textures = createProceduralTextures(this.renderer.capabilities.getMaxAnisotropy());
    this.worldGroup = new THREE.Group();
    this.arcadeGroup = new THREE.Group();
    this.arcadeGroup.visible = false;
    this.scene.add(this.worldGroup, this.arcadeGroup);

    this.starField = this.buildStarField();
    this.scene.add(this.starField);

    this.buildWorld();
    this.applyLighting(this.lightingMode);

    if (!this.isSoftwareGl) {
      try {
        this.renderer.compile(this.scene, this.camera);
      } catch (compErr) {
        console.warn('Shader pre-compile warning:', compErr);
      }
    }

    this.bindEvents();
    this.prevTime = performance.now();
    this.tick();
  }

  private buildStarField(): THREE.Points {
    const count = 400;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 110 + Math.random() * 50;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.42;
      pos[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      pos[i * 3 + 1] = Math.cos(phi) * r + 14;
      pos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xeef2ff,
      size: 0.75,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    this.disposables.push(geo, mat);
    return new THREE.Points(geo, mat);
  }

  private buildWorld(): void {
    const castShadow = !this.isSoftwareGl;

    const groundGeo = new THREE.PlaneGeometry(260, 260);
    const groundMat = new THREE.MeshStandardMaterial({
      map: this.textures.grass,
      roughness: 0.96,
      metalness: 0.0,
    });
    this.groundMesh = new THREE.Mesh(groundGeo, groundMat);
    this.groundMesh.rotation.x = -Math.PI / 2;
    this.groundMesh.receiveShadow = true;
    this.worldGroup.add(this.groundMesh);

    // Click-to-move golden ring marker on ground
    this.walkMarker = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.85, 28),
      new THREE.MeshBasicMaterial({
        color: 0xfacc15,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      }),
    );
    this.walkMarker.rotation.x = -Math.PI / 2;
    this.walkMarker.visible = false;
    this.worldGroup.add(this.walkMarker);

    // Grand Domed Hall of Communities at (0, 0, 0) — hosts 7 arches, 7 emblems, 7 reps, timeline ring, 12-stone table, and 4 concentric dome rings
    this.hallPavilion = createHallOfCommunitiesPavilion(this.textures, castShadow);
    this.worldGroup.add(this.hallPavilion.group);

    const pathMat = new THREE.MeshStandardMaterial({
      map: this.textures.jerusalemStone,
      bumpMap: this.textures.jerusalemStoneBump,
      bumpScale: 0.04,
      roughness: 0.78,
    });

    // Subtle circular walkway ring connecting the 4 Virtue Stations (R = 16m)
    const virtueLoop = new THREE.Mesh(
      new THREE.RingGeometry(14.8, 17.2, 64),
      new THREE.MeshStandardMaterial({
        map: this.textures.plazaMarble,
        roughness: 0.65,
        side: THREE.DoubleSide,
      }),
    );
    virtueLoop.rotation.x = -Math.PI / 2;
    virtueLoop.position.y = 0.04;
    virtueLoop.receiveShadow = true;
    this.worldGroup.add(virtueLoop);

    // Build all 4 Cardinal Sacred Landmarks at R = 30m (Temple Mount at North!) + radiating stone walkways
    this.threeFaithsLandmarks = THREE_FAITHS_STATIONS.map((st) => {
      const [sx, , sz] = st.coordinates3D;
      const len = Math.max(1, Math.hypot(sx, sz) - 7.8);
      const path = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, len), pathMat);
      const dirX = sx / Math.max(1, Math.hypot(sx, sz));
      const dirZ = sz / Math.max(1, Math.hypot(sx, sz));
      path.position.set(dirX * (7.8 + len / 2), 0.05, dirZ * (7.8 + len / 2));
      path.rotation.y = Math.atan2(sx, sz);
      path.receiveShadow = true;
      this.worldGroup.add(path);

      const landmark = createThreeFaithsLandmark(st, this.textures, castShadow);
      this.worldGroup.add(landmark.group);
      return landmark;
    });

    // Build 4 Universal Virtue Stations at R = 16m between the Hall and the 4 outer Sanctuaries
    this.virtueVisuals = VIRTUE_STATIONS.map((vst) => {
      const visual = createVirtueStationMonument(vst, this.textures, castShadow);
      this.worldGroup.add(visual.group);
      return visual;
    });

    // Build 9 Compendium 3D NPCs (3 Islam, 3 Christianity, 3 Druze) around their sanctuaries
    const compendiumNodes = SANCTUARY_NPC_PLACEMENTS.map((placement) => {
      const card = COMPENDIUM_CHARACTERS.find((c) => c.id === placement.characterId);
      const community = HALL_COMMUNITIES.find((c) => c.id === placement.communityId);
      const npc = createSanctuaryCompendiumNPC(
        placement,
        card ? card.names.he : placement.characterId,
        community ? community.accentColorHex : '#d4a843',
        castShadow,
      );
      this.worldGroup.add(npc.group);
      return npc;
    });

    // Spawn 7 representative 3D figures from HISTORICAL_FIGURES_18 showcasing distinctive period attire
    // & props (pointed Armenian hood, tablets, scholar books, cross staff, and non-figurative symbolic light beacon for Prophet Muhammad).
    const h18Specs: Array<{
      id: string;
      stationId: SanctuaryNpcPlacement['stationId'];
      x: number;
      z: number;
      faceX: number;
      faceZ: number;
    }> = [
      // Temple Mount (North)
      { id: 'h18_moses', stationId: 'temple_mount', x: -11.2, z: -25.8, faceX: 0, faceZ: -12 },
      { id: 'h18_maimonides', stationId: 'temple_mount', x: 11.2, z: -25.8, faceX: 0, faceZ: -12 },
      // Church of the Holy Sepulchre (East)
      { id: 'h18_eastern_armenian_clergy', stationId: 'church_of_the_holy_sepulchre', x: 24.2, z: -6.2, faceX: 12, faceZ: 0 },
      { id: 'h18_pope', stationId: 'church_of_the_holy_sepulchre', x: 24.2, z: 6.2, faceX: 12, faceZ: 0 },
      // Dome of the Rock (West)
      { id: 'h18_al_ghazali', stationId: 'dome_of_the_rock', x: -24.2, z: -6.2, faceX: -12, faceZ: 0 },
      { id: 'h18_ibn_rushd', stationId: 'dome_of_the_rock', x: -24.2, z: 6.2, faceX: -12, faceZ: 0 },
      // Respectful non-figurative symbolic light & crescent beacon (NO human likeness)
      { id: 'h18_muhammad', stationId: 'dome_of_the_rock', x: -20.6, z: -5.8, faceX: -10, faceZ: 0 },
    ];

    const h18Nodes: SanctuaryNpcVisual[] = [];
    for (const spec of h18Specs) {
      const fig = getHistoricalFigureById(spec.id);
      if (!fig) continue;
      const placement: SanctuaryNpcPlacement = {
        characterId: fig.id,
        communityId: fig.religion,
        stationId: spec.stationId,
        x: spec.x,
        z: spec.z,
        faceX: spec.faceX,
        faceZ: spec.faceZ,
        robeColor: fig.visual.robeHex,
        accentColor: fig.visual.accentHex,
        skinTone: fig.visual.skinHex,
        headwear: fig.visual.headwear,
        prop: fig.visual.prop,
      };
      const node = createHistorical18SanctuaryNode(fig, fig.name.he, placement, castShadow);
      this.worldGroup.add(node.group);
      h18Nodes.push(node);
    }

    this.sanctuaryNpcs = [...compendiumNodes, ...h18Nodes];

    const foliage = createEnvironmentFoliage(castShadow);
    this.worldGroup.add(foliage.group);
    this.disposables.push(...foliage.disposables);
    this.envColliders = foliage.colliders;

    this.particles = createAtmosphericParticles(this.textures);
    this.worldGroup.add(this.particles.points);

    // Spawn all 10 biblical-era Temple figures strolling naturally near Temple Mount at North (0, 0, -30)
    this.peers = BIBLICAL_CHARACTERS.map((ch, idx) => {
      const rig = createBiblicalCharacterNPC(ch, this.textures, castShadow);
      const patrolCx = (idx % 2 === 0 ? -1 : 1) * (3.5 + (idx % 3) * 2.2);
      const patrolCz = -20.5 - (idx % 2) * 2.4;
      const patrolR = 2.6 + (idx % 3) * 0.6;
      const px = patrolCx + Math.cos(ch.patrol.angle) * patrolR;
      const pz = patrolCz + Math.sin(ch.patrol.angle) * patrolR;
      rig.group.position.set(px, this.getTerrainHeight(px, pz), pz);
      const initialYaw = ch.patrol.speed > 0 ? -ch.patrol.angle : -ch.patrol.angle + Math.PI;
      rig.group.rotation.y = initialYaw;
      this.worldGroup.add(rig.group);
      return {
        character: ch,
        rig,
        cx: patrolCx,
        cz: patrolCz,
        radius: patrolR,
        angle: ch.patrol.angle,
        speed: ch.patrol.speed * 0.75,
        currentYaw: initialYaw,
      };
    });

    this.prophetLanguage = this.language;
    this.prophetRig = createProphetGuideNPC(this.textures, castShadow, this.language);
    this.prophetRig.group.userData.isProphet = true;
    this.prophetPos.set(-4.2, this.getTerrainHeight(-4.2, 11.2), 11.2);
    this.prophetRig.group.position.copy(this.prophetPos);
    this.prophetRig.group.rotation.y = this.prophetYaw;
    this.worldGroup.add(this.prophetRig.group);

    this.rebuildPlayer();
  }

  private rebuildProphetForLanguage(language: LanguageCode): void {
    if (this.prophetLanguage === language && this.prophetRig) return;
    if (this.prophetRig) {
      this.worldGroup.remove(this.prophetRig.group);
    }
    this.prophetLanguage = language;
    const nextRig = createProphetGuideNPC(this.textures, !this.isSoftwareGl, language);
    nextRig.group.userData.isProphet = true;
    nextRig.group.position.copy(this.prophetPos);
    nextRig.group.rotation.y = this.prophetYaw;
    this.worldGroup.add(nextRig.group);
    this.prophetRig = nextRig;
  }

  public openGuideDialog(): void {
    this.callbacks.onInteract({
      type: 'prophet',
      label: getGuideBubbleLabel(this.language),
    });
  }

  private rebuildPlayer(): void {
    if (this.playerRig) {
      this.worldGroup.remove(this.playerRig.group);
    }
    const color = this.gender === 'female' ? 0xc0396f : 0x1d6fa5;
    this.playerRig = createHumanCharacter(this.gender, color, this.textures, !this.isSoftwareGl);
    this.playerRig.group.position.copy(this.playerPos);
    this.playerRig.group.rotation.y = this.yaw;
    this.worldGroup.add(this.playerRig.group);
    this.rebuildPlayerRings();
  }

  private rebuildPlayerRings(): void {
    if (!this.playerRig) return;
    if (this.playerRingsGroup) {
      this.playerRig.group.remove(this.playerRingsGroup);
    }
    const g = new THREE.Group();
    THREE_FAITHS_STATIONS.forEach((st, idx) => {
      if (!this.completedThreeFaithsIds.includes(st.id)) return;
      const color = new THREE.Color(st.accentColorHex);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.88 + idx * 0.15, 0.045, 10, 32),
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.85,
          roughness: 0.25,
        }),
      );
      ring.rotation.x = Math.PI / 2 + idx * 0.24;
      ring.position.y = 1.2 + idx * 0.18;
      g.add(ring);
    });
    this.playerRingsGroup = g;
    this.playerRig.group.add(g);
  }

  /**
   * Computes exact physical surface elevation so avatars follow every visible step,
   * plinth, stone walkway, and virtue monument platform without floating or sinking.
   */
  public getTerrainHeight(x: number, z: number): number {
    let h = 0;
    const distOrigin = Math.hypot(x, z);

    // 1. Central Hall of Communities stepped circular marble plinth (inner R<=7.5 @ 0.40m, outer R<=8.5 @ 0.22m)
    if (distOrigin <= 7.5) {
      h = Math.max(h, 0.4);
    } else if (distOrigin <= 8.2) {
      const t = (distOrigin - 7.5) / 0.7;
      h = Math.max(h, 0.4 - t * 0.18);
    } else if (distOrigin <= 8.75) {
      const t = (distOrigin - 8.2) / 0.55;
      h = Math.max(h, 0.22 * (1 - t));
    }

    // 2. Circular walkway ring connecting the 4 Virtue Stations (R = 14.8..17.2m @ 0.04m)
    if (distOrigin >= 14.6 && distOrigin <= 17.4) {
      h = Math.max(h, 0.04);
    }

    // 3. Four cardinal stone walkways connecting the Hall (R=7.8m) to the 4 sanctuaries (R=30m)
    if (distOrigin >= 7.6 && distOrigin <= 30.0) {
      const halfWidth = 1.75;
      if ((Math.abs(x) <= halfWidth && Math.abs(z) >= 7.6) || (Math.abs(z) <= halfWidth && Math.abs(x) >= 7.6)) {
        h = Math.max(h, 0.1);
      }
    }

    // 4. Four Virtue Station stepped marble bases (base top R<=2.15 @ 0.24m)
    for (const v of VIRTUE_STATIONS) {
      const [vx, , vz] = v.coordinates3D;
      const dv = Math.hypot(x - vx, z - vz);
      if (dv <= 2.12) {
        h = Math.max(h, 0.24);
      } else if (dv <= 2.6) {
        const t = (dv - 2.12) / 0.48;
        h = Math.max(h, 0.24 * (1 - t) + 0.04 * t);
      }
    }

    // 5. Outer podium collars around the 4 Sanctuaries (smoothly meets stone step edge)
    for (const st of THREE_FAITHS_STATIONS) {
      const [sx, , sz] = st.coordinates3D;
      const ds = Math.hypot(x - sx, z - sz);
      if (ds <= 7.25) {
        h = Math.max(h, 0.34);
      } else if (ds <= 7.95) {
        const t = (ds - 7.25) / 0.7;
        h = Math.max(h, 0.34 * (1 - t));
      }
    }

    return h;
  }

  private resolveCollisions(
    pos: THREE.Vector3,
    options?: { skipProphet?: boolean; skipPeerId?: string },
  ): void {
    // 3 iterative passes prevent pushing out of one collider into another wall/object/character
    for (let pass = 0; pass < 3; pass++) {
      // Amphitheater outer boundary clamp
      pos.x = Math.max(-49, Math.min(49, pos.x));
      pos.z = Math.max(-49, Math.min(49, pos.z));
      const rFromOrigin = Math.hypot(pos.x, pos.z);
      if (rFromOrigin > 49.5) {
        pos.x = (pos.x / rFromOrigin) * 49.5;
        pos.z = (pos.z / rFromOrigin) * 49.5;
      }

      const pushOut = (cx: number, cz: number, minRadius: number) => {
        const dx = pos.x - cx;
        const dz = pos.z - cz;
        const d = Math.hypot(dx, dz);
        if (d < minRadius) {
          if (d > 0.001) {
            pos.x = cx + (dx / d) * minRadius;
            pos.z = cz + (dz / d) * minRadius;
          } else {
            pos.x = cx + minRadius;
          }
        }
      };

      // 1. 4 Sanctuary Buildings (solid outer facade footprint so player never clips walls/wings/columns)
      for (const st of THREE_FAITHS_STATIONS) {
        pushOut(st.coordinates3D[0], st.coordinates3D[2], 7.15);
      }

      // 2. Hall of Communities 14 columns + central Fabric of Light table
      if (this.hallPavilion) {
        for (const c of this.hallPavilion.columnColliders) {
          pushOut(c.x, c.z, c.r);
        }
        // 3. 7 Hall Representatives personal space
        for (const rep of this.hallPavilion.hallRepNodes) {
          pushOut(rep.group.position.x, rep.group.position.z, 0.92);
        }
      }

      // 4. 4 Virtue Station central pedestals (player walks onto base around monument)
      for (const v of this.virtueVisuals) {
        pushOut(v.station.coordinates3D[0], v.station.coordinates3D[2], 1.28);
      }

      // 5. 9 Sanctuary Compendium NPCs
      for (const npc of this.sanctuaryNpcs) {
        pushOut(npc.group.position.x, npc.group.position.z, 0.92);
      }

      // 6. 10 live patrolling Biblical Characters
      for (const p of this.peers) {
        if (options?.skipPeerId && p.character.id === options.skipPeerId) continue;
        pushOut(p.rig.group.position.x, p.rig.group.position.z, 0.92);
      }

      // 7. Language-matched Guide / Prophet NPC
      if (!options?.skipProphet && this.prophetRig) {
        pushOut(this.prophetPos.x, this.prophetPos.z, 0.92);
      }

      // 8. Trees (cypress trunks) and Judean limestone boulders
      for (const c of this.envColliders) {
        pushOut(c.x, c.z, c.r);
      }
    }
  }

  public setStarted(started: boolean): void {
    this.started = started;
    if (started) {
      this.introTourActive = false;
    }
  }

  public startIntroTour(): void {
    this.started = false;
    this.introTourElapsed = 0;
    this.introTourLastProgress = -1;
    if (this.reducedMotion) {
      this.introTourActive = false;
      this.callbacks.onIntroTourProgress?.(1);
      this.callbacks.onIntroTourComplete?.();
      return;
    }
    this.introTourActive = true;
    const startPos = this.introPosCurve.getPoint(0);
    const startLook = this.introLookCurve.getPoint(0);
    this.camera.position.copy(startPos);
    _currentLookAt.copy(startLook);
    this.camera.lookAt(startLook);
    this.callbacks.onIntroTourProgress?.(0);
  }

  public skipIntroTour(): void {
    if (!this.introTourActive) return;
    this.introTourActive = false;
    const endPos = this.introPosCurve.getPoint(1);
    this.introOrbitStartAngle = Math.atan2(endPos.x, endPos.z);
    this.introOrbitBaseTime = this.elapsed;
    this.callbacks.onIntroTourProgress?.(1);
    this.callbacks.onIntroTourComplete?.();
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
  }

  public setReducedMotion(reduced: boolean): void {
    this.reducedMotion = reduced;
    if (reduced && this.introTourActive) {
      this.skipIntroTour();
    }
  }

  public setGender(gender: Gender): void {
    if (this.gender === gender) return;
    this.gender = gender;
    this.rebuildPlayer();
  }

  public setCompletedStations(arr: [boolean, boolean, boolean, boolean]): void {
    this.completedStations = [...arr] as [boolean, boolean, boolean, boolean];
  }

  public setThreeFaithsState(
    completedIds: ThreeFaithsStation['id'][],
    gateUnlocked: boolean,
    language: LanguageCode,
    completedVirtues: VirtueId[] = [],
  ): void {
    this.completedThreeFaithsIds = [...completedIds];
    this.completedVirtueIds = [...completedVirtues];
    this.language = language;
    const dir = LANGUAGE_DIRECTION[language];

    this.rebuildProphetForLanguage(language);
    this.rebuildPlayerRings();

    // Update 4 outer sanctuary landmarks + corresponding key gem inside the central Hall table
    this.threeFaithsLandmarks.forEach((lm, idx) => {
      const st = THREE_FAITHS_STATIONS[idx];
      const completed = completedIds.includes(st.id);
      const ringMat = lm.ringMesh.material as THREE.MeshStandardMaterial;
      ringMat.emissiveIntensity = completed ? 1.45 : 0.58;

      const checkmark = completed ? ' ✦' : '';
      updateBuildingFacadeSign(lm.facadeSign, language);
      updateLabelSprite(
        lm.labelSprite,
        `${st.order}. ${st.title[language]}${checkmark}`,
        dir,
        st.accentColorHex,
      );
      lm.labelSprite.visible = false;

      const gem = this.hallPavilion.keyGems[idx];
      if (gem) {
        const gMat = gem.material as THREE.MeshPhysicalMaterial;
        gMat.emissiveIntensity = completed ? 1.55 : 0.18;
        gMat.opacity = completed ? 1.0 : 0.36;
      }
    });

    // Update 4 Concentric Unity Gate rings inside the Hall dome from completed virtues
    const ringStates = getDomeRingStates(this.completedVirtueIds);
    this.hallPavilion.domeRings.forEach((ring, idx) => {
      const active = ringStates[idx] || gateUnlocked;
      const mat = ring.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = active ? 1.6 : 0.18;
      mat.opacity = active ? 0.96 : 0.38;
    });

    // Update 4 Virtue Station monuments at R = 16m
    this.virtueVisuals.forEach((v) => {
      const done = this.completedVirtueIds.includes(v.station.id);
      const rMat = v.ringMesh.material as THREE.MeshStandardMaterial;
      rMat.emissiveIntensity = done ? 1.45 : 0.42;
      updateLabelSprite(
        v.labelSprite,
        `${v.station.title[language]}${done ? ' ✦' : ' (E)'}`,
        dir,
        v.station.colorHex,
      );
    });

    // Update Sanctuary Compendium & Historical-18 NPC labels
    this.sanctuaryNpcs.forEach((npc) => {
      const card = COMPENDIUM_CHARACTERS.find((c) => c.id === npc.placement.characterId);
      const h18 = !card ? getHistoricalFigureById(npc.placement.characterId) : undefined;
      const community = HALL_COMMUNITIES.find((c) => c.id === npc.placement.communityId);
      const label = card ? card.names[language] : h18 ? h18.name[language] : null;
      if (!label) return;
      updateLabelSprite(
        npc.labelSprite,
        label,
        dir,
        h18 ? h18.accentColorHex : community ? community.accentColorHex : '#d4a843',
      );
    });

    updateHallLanguageLabels(this.hallPavilion, language, dir, gateUnlocked);

    if (gateUnlocked && !this.gateUnlocked) {
      this.triggerIntegrationEffect3D();
    } else if (!gateUnlocked && this.gateUnlocked) {
      this.clearIntegrationEffect3D();
    }
    this.lastNearbyKey = '';
  }

  public setCameraMode(mode: CameraMode): void {
    this.cameraMode = mode;
    this.orbitYawOffset = 0;
    if (mode === 1) {
      this.orbitPitch = 0.0;
    } else if (mode === 0) {
      this.orbitPitch = 0.42;
    }
  }

  public resetCameraAngle(): void {
    this.orbitYawOffset = 0;
    this.orbitPitch = this.cameraMode === 1 ? 0 : 0.42;
    this.orbitDist = 12.2;
    this.overviewDist = 44;
  }

  public resetToStart(): void {
    this.walkTarget = null;
    this.pendingInteract = null;
    this.walkMarker.visible = false;
    this.playerPos.copy(SPAWN_POS);
    this.playerPos.y = this.getTerrainHeight(this.playerPos.x, this.playerPos.z);
    this.yaw = Math.PI;
    this.resetCameraAngle();
  }

  public applyLighting(mode: LightingMode): void {
    this.lightingMode = mode;
    const preset = LIGHTING_PRESETS[mode];
    this.scene.background = new THREE.Color(preset.skyHex);
    if (this.scene.fog instanceof THREE.Fog) {
      this.scene.fog.color.setHex(preset.fogHex);
      this.scene.fog.near = preset.fogNear;
      this.scene.fog.far = preset.fogFar;
    }
    this.hemiLight.color.setHex(preset.hemiSkyHex);
    this.hemiLight.groundColor.setHex(preset.hemiGroundHex);
    this.hemiLight.intensity = preset.hemiIntensity;
    this.keyLight.color.setHex(preset.keyHex);
    this.keyLight.intensity = preset.keyIntensity;
    this.keyLight.position.set(preset.keyPos[0], preset.keyPos[1], preset.keyPos[2]);
    this.rimLight.color.setHex(preset.rimHex);
    this.rimLight.intensity = preset.rimIntensity;
    this.targetExposure = preset.exposure;
    if (this.reducedMotion || this.isSoftwareGl) {
      this.renderer.toneMappingExposure = preset.exposure;
    }

    const starMat = this.starField.material as THREE.PointsMaterial;
    starMat.opacity = mode === 2 ? 0.85 : mode === 1 ? 0.25 : 0.0;
  }

  public setTouchInput(fwd: number, turn: number): void {
    this.touchMove.fwd = fwd;
    this.touchMove.turn = turn;
    if (fwd !== 0 || turn !== 0) {
      this.walkTarget = null;
      this.pendingInteract = null;
      this.walkMarker.visible = false;
    }
  }

  public teleportNear(target: 'entrance' | 'gate' | number): void {
    this.walkTarget = null;
    this.pendingInteract = null;
    this.walkMarker.visible = false;
    if (target === 'entrance') {
      this.playerPos.set(0, 0, 5.0);
      this.yaw = Math.PI;
    } else if (target === 'gate') {
      this.playerPos.set(0, 0, 3.4);
      this.yaw = Math.PI;
    } else {
      const st = THREE_FAITHS_STATIONS[target];
      if (!st) return;
      this.teleportToThreeFaithsStation(st.id);
      return;
    }
    this.playerPos.y = this.getTerrainHeight(this.playerPos.x, this.playerPos.z);
    this.orbitYawOffset = 0;
  }

  public teleportToThreeFaithsStation(
    target: ThreeFaithsStation['id'] | 'gate' | 'plaza',
  ): void {
    this.walkTarget = null;
    this.pendingInteract = null;
    this.walkMarker.visible = false;

    if (target === 'plaza') {
      this.playerPos.set(0, 0, 10.6);
      this.yaw = Math.PI;
    } else if (target === 'gate') {
      this.playerPos.set(0, 0, 4.1);
      this.yaw = Math.PI;
    } else {
      const st = THREE_FAITHS_STATIONS.find((s) => s.id === target);
      if (!st) return;
      const [sx, , sz] = st.coordinates3D;
      const len = Math.max(0.01, Math.hypot(sx, sz));
      this.playerPos.set(sx - (sx / len) * 9.0, 0, sz - (sz / len) * 9.0);
      this.yaw = Math.atan2(sx - this.playerPos.x, sz - this.playerPos.z);
    }
    this.resolveCollisions(this.playerPos);
    this.playerPos.y = this.getTerrainHeight(this.playerPos.x, this.playerPos.z);
    this.orbitYawOffset = 0;
  }

  public teleportToVirtue(virtueId: VirtueId): void {
    const v = VIRTUE_STATIONS.find((s) => s.id === virtueId);
    if (!v) return;
    this.walkTarget = null;
    this.pendingInteract = null;
    this.walkMarker.visible = false;
    const [vx, , vz] = v.coordinates3D;
    const len = Math.max(0.01, Math.hypot(vx, vz));
    this.playerPos.set(vx - (vx / len) * 3.8, 0, vz - (vz / len) * 3.8);
    this.yaw = Math.atan2(vx - this.playerPos.x, vz - this.playerPos.z);
    this.resolveCollisions(this.playerPos);
    this.playerPos.y = this.getTerrainHeight(this.playerPos.x, this.playerPos.z);
    this.orbitYawOffset = 0;
  }

  public teleportToCharacter(characterId: string): void {
    const actor = this.peers.find((p) => p.character.id === characterId);
    if (!actor) return;
    this.walkTarget = null;
    this.pendingInteract = null;
    this.walkMarker.visible = false;
    const pos = actor.rig.group.position;
    this.playerPos.set(pos.x, 0, pos.z + 2.5);
    this.resolveCollisions(this.playerPos);
    this.playerPos.y = this.getTerrainHeight(this.playerPos.x, this.playerPos.z);
    this.yaw = Math.atan2(pos.x - this.playerPos.x, pos.z - this.playerPos.z);
    this.orbitYawOffset = 0;
  }

  public followProphet(): void {
    const next = getNextThreeFaithsTarget(this.completedThreeFaithsIds, this.language);
    if (next.kind === 'station' && next.threeFaithsId) {
      const st = THREE_FAITHS_STATIONS.find((s) => s.id === next.threeFaithsId);
      if (!st) return;
      const [sx, , sz] = st.coordinates3D;
      const vx = -sx;
      const vz = 3.0 - sz;
      const len = Math.max(0.01, Math.hypot(vx, vz));
      this.walkTarget = new THREE.Vector3(sx + (vx / len) * 7.8, 0, sz + (vz / len) * 7.8);
      this.pendingInteract = {
        type: 'three_faiths_station',
        stationId: st.id,
        label: `${st.order}. ${st.title[this.language]}`,
      };
      this.walkMarker.position.set(this.walkTarget.x, 0.14, this.walkTarget.z);
      this.walkMarker.visible = true;
      this.callbacks.onToast(next.prophetLine);
    } else {
      this.walkTarget = new THREE.Vector3(0, 0, 2.8);
      this.pendingInteract = {
        type: 'gate',
        label: UI_TRANSLATIONS.openIntegrationGate[this.language],
      };
      this.walkMarker.position.set(0, 0.14, 2.8);
      this.walkMarker.visible = true;
      this.callbacks.onToast(next.prophetLine);
    }
  }

  public clearIntegrationEffect3D(): void {
    this.gateUnlocked = false;
    this.audio.setIntegrationBoost(false);
    if (this.integrationBeam) {
      this.worldGroup.remove(this.integrationBeam);
      this.integrationBeam.geometry.dispose();
      (this.integrationBeam.material as THREE.Material).dispose();
      this.integrationBeam = null;
    }
    if (this.integrationRingsGroup) {
      this.worldGroup.remove(this.integrationRingsGroup);
      this.integrationRingsGroup = null;
    }
  }

  public triggerIntegrationEffect3D(): void {
    if (this.gateUnlocked) return;
    this.gateUnlocked = true;
    this.audio.setIntegrationBoost(true);

    const beamGeo = new THREE.CylinderGeometry(1.7, 3.8, 42, 32, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.integrationBeam = new THREE.Mesh(beamGeo, beamMat);
    this.integrationBeam.position.set(0, 21, 0);
    this.worldGroup.add(this.integrationBeam);

    this.integrationRingsGroup = new THREE.Group();
    this.integrationRingsGroup.position.set(0, 12.2, 0);
    THREE_FAITHS_STATIONS.forEach((st, idx) => {
      const col = new THREE.Color(st.accentColorHex);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.0 + idx * 0.55, 0.1, 12, 48),
        new THREE.MeshStandardMaterial({
          color: col,
          emissive: col,
          emissiveIntensity: 1.2,
          roughness: 0.18,
          metalness: 0.45,
        }),
      );
      ring.rotation.x = Math.PI / 2 + idx * 0.24;
      this.integrationRingsGroup!.add(ring);
    });
    this.worldGroup.add(this.integrationRingsGroup);
  }

  // ---- 3D Arcade Mini-Games (Extended timers, 3 lives, mouse control, upgraded Even HaShtiya) ----
  private emitArcade(force = false, overrideStatus?: string): void {
    const now = performance.now();
    if (!force && now - this.arcadeLastEmit < 80) return;
    this.arcadeLastEmit = now;

    if (overrideStatus !== undefined) this.arcadeStatus = overrideStatus;

    let phaseLabel: string | undefined;
    if (this.arcadeType === 0) {
      phaseLabel = 'הַחְזִיקוּ בִּרְגִיעָה כְּ־3 שְׁנִיּוֹת כְּדֵי לְיַצֵּב אֶת הָאֶבֶן בַּמֶּרְכָּז';
    } else if (this.arcadeType === 1) {
      phaseLabel = `סֶבֶב ${this.simonRoundIdx + 1} מִתּוֹךְ ${SIMON_ROUNDS.length} (${this.simonSeq.length} צְלִילִים)`;
    } else if (this.arcadeType === 2) {
      phaseLabel = 'שִׁמְרוּ עַל הַכַּדּוּר בַּמֶּרְכָּז כְּ־5 שְׁנִיּוֹת (עַכְבָּר אוֹ חִצִּים)';
    } else if (this.arcadeType === 3) {
      phaseLabel = 'הַתְאִימוּ אֶת הַכַּדּוּר אֶל הָאוֹר הַזָּהֹב (עַכְבָּר אוֹ חִצִּים)';
    }

    this.callbacks.onArcadeUpdate({
      progress: Math.round(this.arcadeProgress),
      timeLeft: Math.max(0, Math.ceil(this.arcadeTimeLeft)),
      duration: this.arcadeDuration,
      lives: this.arcadeLives,
      maxLives: MAX_LIVES,
      stability: Math.round(this.arcadeStability),
      statusText: this.arcadeStatus,
      phaseLabel,
      inWindow: this.arcadeType === 0 ? this.hsInWindow : undefined,
      strikeFlash: this.arcadeStrikeFlash,
    });
  }

  private applyArcadeStrike(reason: string): void {
    if (this.arcadeFinished || this.arcadeFailed) return;
    this.arcadeLives = Math.max(0, this.arcadeLives - 1);
    this.arcadeStrikeFlash = true;
    this.strikeFlashTimer = 0.7;
    this.audio.playError();

    if (this.arcadeLives <= 0) {
      this.triggerArcadeFail(reason);
      return;
    }

    this.emitArcade(true, `${reason} — נותרו ${this.arcadeLives} פסילות`);
  }

  private triggerArcadeFail(reason: string): void {
    if (this.arcadeFailed || this.arcadeFinished) return;
    this.arcadeFailed = true;
    this.clearSimonTimeouts();
    this.audio.playError();
    this.emitArcade(true, `נפסלתם (${reason}) — חוזרים לנקודת ההתחלה של המשחק...`);

    const failedStationId = this.arcadeType;
    if (this.arcadeFailTimeout !== null) window.clearTimeout(this.arcadeFailTimeout);
    this.arcadeFailTimeout = window.setTimeout(() => {
      this.arcadeFailTimeout = null;
      this.exitArcade();
      this.resetToStart();
      this.callbacks.onArcadeFail(failedStationId, reason);
    }, 1850);
  }

  public startArcade(stationId: number): void {
    this.clearSimonTimeouts();
    if (this.arcadeFailTimeout !== null) {
      window.clearTimeout(this.arcadeFailTimeout);
      this.arcadeFailTimeout = null;
    }
    this.inArcade = true;
    this.arcadeType = stationId;
    this.arcadeTimer = 0;
    this.arcadeDuration = ARCADE_DURATIONS[stationId] ?? 90;
    this.arcadeTimeLeft = this.arcadeDuration;
    this.arcadeLives = MAX_LIVES;
    this.arcadeProgress = 0;
    this.arcadeStability = 100;
    this.arcadeFinished = false;
    this.arcadeFailed = false;
    this.arcadeStrikeFlash = false;
    this.strikeFlashTimer = 0;
    this.holdStoneActive = false;
    this.mouseNormX = 0;
    this.bridgeBallX = 0;
    this.syncPlayerX = 0;
    this.syncTargetX = 0;
    this.hsLockedLayers = 0;
    this.hsInWindow = false;
    this.hsPhaseAngle = 0;
    this.hsFinalHoldProgress = 0;
    this.hsLayerRings = [];
    this.hsLockedTiers = [];
    this.hsWaterRipples = [];
    this.hsBeaconGroup = null;
    this.simonRoundIdx = 0;
    this.simonInput = [];
    this.simonPlaying = false;
    this.orbitYawOffset = 0;

    this.worldGroup.visible = false;
    this.arcadeGroup.visible = true;

    while (this.arcadeGroup.children.length > 0) {
      this.arcadeGroup.remove(this.arcadeGroup.children[0]);
    }
    this.arcadeMeshes = [];

    const st = STATIONS[stationId];

    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(8.8, 9.2, 0.5, 44),
      new THREE.MeshStandardMaterial({
        map: this.textures.plazaMarble,
        roughness: 0.48,
      }),
    );
    floor.position.y = -0.25;
    floor.receiveShadow = true;
    this.arcadeGroup.add(floor);

    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(8.4, 0.14, 10, 48),
      new THREE.MeshStandardMaterial({
        color: st.color,
        emissive: st.color,
        emissiveIntensity: 0.72,
      }),
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.05;
    this.arcadeGroup.add(rim);

    if (stationId === 0) {
      // Upgraded Even HaShtiya 4-Layer Bedrock Ritual Arena
      const pool = new THREE.Mesh(
        new THREE.CircleGeometry(6.8, 44),
        new THREE.MeshPhysicalMaterial({
          color: 0x0c4a6e,
          emissive: 0x0284c7,
          emissiveIntensity: 0.25,
          roughness: 0.08,
          metalness: 0.18,
          clearcoat: 1.0,
        }),
      );
      pool.rotation.x = -Math.PI / 2;
      pool.position.y = 0.03;
      this.arcadeGroup.add(pool);

      // Animated expanding ripple rings in the living water basin
      for (let i = 0; i < 3; i++) {
        const rp = new THREE.Mesh(
          new THREE.TorusGeometry(2.1 + i * 1.45, 0.04, 6, 44),
          new THREE.MeshBasicMaterial({
            color: 0x7dd3fc,
            transparent: true,
            opacity: 0.45,
          }),
        );
        rp.rotation.x = Math.PI / 2;
        rp.position.y = 0.06;
        this.arcadeGroup.add(rp);
        this.hsWaterRipples.push(rp);
      }

      // Natural layered bedrock base
      const rockBase = new THREE.Mesh(
        new THREE.CylinderGeometry(2.1, 2.8, 0.85, 8),
        new THREE.MeshStandardMaterial({ map: this.textures.jerusalemStone, roughness: 0.84 }),
      );
      rockBase.position.y = 0.42;
      rockBase.rotation.y = 0.3;
      this.arcadeGroup.add(rockBase);

      // 4 cardinal golden meridian alignment beacons around the rim
      this.hsBeaconGroup = new THREE.Group();
      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const pillar = new THREE.Mesh(
          new THREE.BoxGeometry(0.45, 1.85, 0.45),
          new THREE.MeshStandardMaterial({ map: this.textures.jerusalemStone, roughness: 0.7 }),
        );
        pillar.position.set(Math.cos(ang) * 5.2, 0.92, Math.sin(ang) * 5.2);
        pillar.lookAt(0, 0.92, 0);
        this.hsBeaconGroup.add(pillar);

        const cap = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.28),
          new THREE.MeshStandardMaterial({
            color: HASHTIYA_LAYERS[i].color,
            emissive: HASHTIYA_LAYERS[i].color,
            emissiveIntensity: 0.65,
          }),
        );
        cap.position.set(Math.cos(ang) * 5.2, 2.15, Math.sin(ang) * 5.2);
        this.hsBeaconGroup.add(cap);
      }
      this.arcadeGroup.add(this.hsBeaconGroup);

      // 4 interlocking foundation stone tiers (descend & glow as each layer locks)
      HASHTIYA_LAYERS.forEach((layer, idx) => {
        const tier = new THREE.Mesh(
          new THREE.TorusGeometry(2.35 - idx * 0.3, 0.24, 12, 32),
          new THREE.MeshPhysicalMaterial({
            color: layer.color,
            emissive: layer.color,
            emissiveIntensity: 0.12,
            roughness: 0.25,
            clearcoat: 0.7,
            transparent: true,
            opacity: 0.3,
          }),
        );
        tier.rotation.x = Math.PI / 2;
        tier.position.y = 3.8 + idx * 0.55;
        this.arcadeGroup.add(tier);
        this.hsLockedTiers.push(tier);

        // Orbiting active ring representing alignment phase
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(3.35 - idx * 0.32, 0.11, 10, 48),
          new THREE.MeshStandardMaterial({
            color: layer.color,
            emissive: layer.color,
            emissiveIntensity: idx === 0 ? 1.0 : 0.2,
            transparent: true,
            opacity: idx === 0 ? 0.95 : 0.25,
          }),
        );
        ring.position.y = 2.65;
        ring.userData.layerIdx = idx;
        this.arcadeGroup.add(ring);
        this.hsLayerRings.push(ring);
      });

      // Central floating Even HaShtiya heart stone (clickable & holdable!)
      const stone = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.18, 0),
        new THREE.MeshPhysicalMaterial({
          color: st.color,
          emissive: st.color,
          emissiveIntensity: 0.55,
          roughness: 0.14,
          clearcoat: 1.0,
        }),
      );
      stone.position.set(0, 2.65, 0);
      stone.userData.isCoreStone = true;
      this.arcadeGroup.add(stone);
      this.arcadeMeshes.push(stone);

      // Fixed front golden alignment arrow marker
      const marker = new THREE.Mesh(
        new THREE.ConeGeometry(0.38, 0.85, 6),
        new THREE.MeshStandardMaterial({
          color: 0xfacc15,
          emissive: 0xf59e0b,
          emissiveIntensity: 1.1,
        }),
      );
      marker.position.set(0, 0.95, 3.6);
      this.arcadeGroup.add(marker);
    } else if (stationId === 1) {
      // Singing Choshen Stones (3 progressive rounds) — directly clickable in 3D!
      const colors = [0x10b981, 0xf59e0b, 0x0ea5e9];
      colors.forEach((c, i) => {
        const pad = new THREE.Mesh(
          new THREE.BoxGeometry(2.4, 1.05, 2.4),
          new THREE.MeshPhysicalMaterial({
            color: c,
            emissive: c,
            emissiveIntensity: 0.25,
            roughness: 0.18,
            clearcoat: 0.85,
          }),
        );
        pad.position.set((i - 1) * 3.2, 0.72, 0);
        pad.userData.simonPadIdx = i;
        this.arcadeGroup.add(pad);
        this.arcadeMeshes.push(pad);
      });
      this.simonSeq = SIMON_ROUNDS[0];
      this.replaySimonSequence();
    } else if (stationId === 2) {
      // Swaying Cedar Rope Bridge Balance
      const pivot = new THREE.Mesh(
        new THREE.ConeGeometry(0.95, 1.5, 8),
        new THREE.MeshStandardMaterial({ map: this.textures.jerusalemStone, roughness: 0.8 }),
      );
      pivot.position.y = 0.75;
      this.arcadeGroup.add(pivot);

      const plank = new THREE.Mesh(
        new THREE.BoxGeometry(8.4, 0.36, 2.6),
        new THREE.MeshStandardMaterial({ map: this.textures.cedarWood, roughness: 0.72 }),
      );
      plank.position.y = 1.65;
      this.arcadeGroup.add(plank);
      this.arcadeMeshes.push(plank);

      const ball = new THREE.Mesh(
        new THREE.SphereGeometry(0.65, 24, 24),
        new THREE.MeshPhysicalMaterial({
          color: st.color,
          emissive: st.color,
          emissiveIntensity: 0.55,
          roughness: 0.14,
          clearcoat: 1.0,
        }),
      );
      ball.position.set(0, 2.48, 0);
      this.arcadeGroup.add(ball);
      this.arcadeMeshes.push(ball);
    } else {
      // Synchronization Dance
      const targetOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.75, 24, 24),
        new THREE.MeshPhysicalMaterial({
          color: 0xfacc15,
          emissive: 0xf59e0b,
          emissiveIntensity: 0.8,
          roughness: 0.15,
        }),
      );
      targetOrb.position.set(0, 2.4, -0.4);
      this.arcadeGroup.add(targetOrb);
      this.arcadeMeshes.push(targetOrb);

      const playerOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 24, 24),
        new THREE.MeshPhysicalMaterial({
          color: st.color,
          emissive: st.color,
          emissiveIntensity: 0.65,
          roughness: 0.15,
        }),
      );
      playerOrb.position.set(0, 2.4, 1.35);
      this.arcadeGroup.add(playerOrb);
      this.arcadeMeshes.push(playerOrb);
    }

    this.emitArcade(true, st.arcadeInstruction);
    this.camera.position.set(0, 6.2, 12.6);
    this.camera.lookAt(0, 2.0, 0);
  }

  public setHoldStone(active: boolean): void {
    this.holdStoneActive = active;
  }

  public lockFoundationLayer(): void {
    // Simplified calm mode for grades 3-6: holding Space / button steadily fills progress smoothly.
    if (!this.inArcade || this.arcadeType !== 0 || this.arcadeFinished || this.arcadeFailed) return;
    this.audio.unlock();
    this.audio.playChime(HASHTIYA_LAYERS[Math.min(3, this.hsLockedLayers)].freq, 0.35, 0.14);
  }

  private clearSimonTimeouts(): void {
    this.simonTimeouts.forEach((id) => window.clearTimeout(id));
    this.simonTimeouts = [];
    this.simonPlaying = false;
  }

  public replaySimonSequence(): void {
    if (!this.inArcade || this.arcadeType !== 1 || this.arcadeFailed) return;
    this.clearSimonTimeouts();
    this.simonPlaying = true;
    this.audio.unlock();
    this.simonSeq.forEach((padIdx, i) => {
      const id = window.setTimeout(() => {
        this.audio.playChime(SIMON_FREQS[padIdx], 0.42, 0.16);
        const mesh = this.arcadeMeshes[padIdx];
        if (mesh) {
          const mat = mesh.material as THREE.MeshPhysicalMaterial;
          mat.emissiveIntensity = 1.45;
          const offId = window.setTimeout(() => {
            mat.emissiveIntensity = 0.25;
          }, 360);
          this.simonTimeouts.push(offId);
        }
        if (i === this.simonSeq.length - 1) {
          const doneId = window.setTimeout(() => {
            this.simonPlaying = false;
          }, 380);
          this.simonTimeouts.push(doneId);
        }
      }, i * 620 + 200);
      this.simonTimeouts.push(id);
    });
  }

  public pressSimonPad(idx: number): void {
    if (!this.inArcade || this.arcadeType !== 1 || this.arcadeFinished || this.arcadeFailed || this.simonPlaying) {
      return;
    }
    this.audio.unlock();
    this.audio.playChime(SIMON_FREQS[idx], 0.3, 0.16);
    const mesh = this.arcadeMeshes[idx];
    if (mesh) {
      const mat = mesh.material as THREE.MeshPhysicalMaterial;
      mat.emissiveIntensity = 1.35;
      window.setTimeout(() => {
        mat.emissiveIntensity = 0.25;
      }, 220);
    }

    this.simonInput.push(idx);
    if (this.simonSeq[this.simonInput.length - 1] !== idx) {
      this.simonInput = [];
      this.applyArcadeStrike('רצף שגוי! האזינו שוב לרצף');
      if (!this.arcadeFailed) {
        const replayId = window.setTimeout(() => this.replaySimonSequence(), 850);
        this.simonTimeouts.push(replayId);
      }
      return;
    }

    const roundBase = (this.simonRoundIdx / SIMON_ROUNDS.length) * 100;
    const roundFrac = (this.simonInput.length / this.simonSeq.length) * (100 / SIMON_ROUNDS.length);
    this.arcadeProgress = Math.round(roundBase + roundFrac);

    if (this.simonInput.length === this.simonSeq.length) {
      if (this.simonRoundIdx < SIMON_ROUNDS.length - 1) {
        this.simonRoundIdx += 1;
        this.simonSeq = SIMON_ROUNDS[this.simonRoundIdx];
        this.simonInput = [];
        this.audio.playSuccess();
        this.emitArcade(true, `סבב הושלם! עוברים לסבב ${this.simonRoundIdx + 1} מתוך ${SIMON_ROUNDS.length}`);
        const nextId = window.setTimeout(() => this.replaySimonSequence(), 1000);
        this.simonTimeouts.push(nextId);
      } else {
        this.finishArcade(1);
      }
    } else {
      this.emitArcade(true);
    }
  }

  private finishArcade(stationId: number): void {
    if (this.arcadeFinished || this.arcadeFailed) return;
    this.arcadeFinished = true;
    this.arcadeProgress = 100;
    this.audio.playSuccess();
    this.emitArcade(
      true,
      `כָּל הַכָּבוֹד! אֲסַפְתֶּם אֶת ${STATIONS[stationId].ringName} (אוֹת: ${STATIONS[stationId].codeChar})`,
    );
    this.callbacks.onArcadeComplete(stationId);
  }

  public exitArcade(): void {
    this.clearSimonTimeouts();
    if (this.arcadeFailTimeout !== null) {
      window.clearTimeout(this.arcadeFailTimeout);
      this.arcadeFailTimeout = null;
    }
    this.inArcade = false;
    this.arcadeType = -1;
    this.arcadeFailed = false;
    this.holdStoneActive = false;
    this.arcadeGroup.visible = false;
    this.worldGroup.visible = true;
    this.resetCameraAngle();
  }

  private updateArcade(dt: number): void {
    this.arcadeTimer += dt;
    if (this.strikeFlashTimer > 0) {
      this.strikeFlashTimer = Math.max(0, this.strikeFlashTimer - dt);
      if (this.strikeFlashTimer === 0) {
        this.arcadeStrikeFlash = false;
      }
    }

    if (this.arcadeFinished || this.arcadeFailed) {
      this.emitArcade();
      return;
    }

    // Countdown timer
    this.arcadeTimeLeft -= dt;
    if (this.arcadeTimeLeft <= 0) {
      this.arcadeTimeLeft = 0;
      this.triggerArcadeFail('נגמר הזמן');
      return;
    }

    // Allow subtle mouse orbit in arcade for viewing angle freedom (except horizontal-steering games)
    if (this.arcadeType === 0 || this.arcadeType === 1) {
      const dist = 12.6;
      const elev = 5.8 + Math.sin(this.orbitPitch) * 3.5;
      this.camera.position.set(
        Math.sin(this.orbitYawOffset) * dist,
        Math.max(2.8, elev),
        Math.cos(this.orbitYawOffset) * dist,
      );
      this.camera.lookAt(0, 2.0, 0);
    } else {
      this.camera.position.set(0, 6.0, 12.2);
      this.camera.lookAt(0, 2.0, 0);
    }

    if (this.arcadeType === 0 && this.arcadeMeshes[0]) {
      const stone = this.arcadeMeshes[0];
      const active = this.holdStoneActive || Boolean(this.keys['Space']);

      // Animate expanding water ripples calmly
      this.hsWaterRipples.forEach((rp, i) => {
        const phase = (this.elapsed * 0.36 + i * 0.33) % 1;
        rp.scale.setScalar(0.55 + phase * 1.45);
        (rp.material as THREE.MeshBasicMaterial).opacity = (1 - phase) * 0.55;
      });

      if (this.hsBeaconGroup) {
        this.hsBeaconGroup.rotation.y = this.arcadeTimer * 0.14;
      }

      // Gentle 3-second steady hold for grades 3-6
      if (active) {
        this.arcadeProgress = Math.min(100, this.arcadeProgress + dt * 33.5);
        this.arcadeStability = Math.min(100, this.arcadeStability + dt * 28);
      } else {
        this.arcadeProgress = Math.max(0, this.arcadeProgress - dt * 6);
        this.arcadeStability = Math.max(55, this.arcadeStability - dt * 5);
      }

      // Light up each tier as progress passes 25%, 50%, 75%, 100%
      const litCount = Math.min(4, Math.floor(this.arcadeProgress / 25));
      if (litCount > this.hsLockedLayers) {
        this.hsLockedLayers = litCount;
        const layerIdx = litCount - 1;
        const layer = HASHTIYA_LAYERS[layerIdx];
        if (layer) this.audio.playChime(layer.freq, 0.45, 0.16);
      }

      this.hsLockedTiers.forEach((tier, idx) => {
        const filled = idx < litCount;
        const targetY = filled ? 0.92 + idx * 0.34 : 3.4 + idx * 0.45;
        tier.position.y = THREE.MathUtils.damp(tier.position.y, targetY, 6, dt);
        const mat = tier.material as THREE.MeshPhysicalMaterial;
        mat.opacity = filled ? 1.0 : 0.32;
        mat.emissiveIntensity = filled ? 1.15 : 0.18;
      });

      this.hsLayerRings.forEach((ring, idx) => {
        ring.rotation.y = this.elapsed * (0.55 + idx * 0.12);
        ring.rotation.x = Math.sin(this.elapsed * 0.9 + idx) * 0.35;
        const mat = ring.material as THREE.MeshStandardMaterial;
        mat.opacity = active ? 0.85 : 0.35;
      });

      const stoneMat = stone.material as THREE.MeshPhysicalMaterial;
      stoneMat.emissiveIntensity = active ? 1.3 : 0.55;
      stone.rotation.y += dt * (active ? 1.4 : 0.45);
      stone.position.y = 2.55 + Math.sin(this.elapsed * (active ? 2.5 : 1.4)) * 0.12;
      this.hsInWindow = active;

      if (this.arcadeProgress >= 100) {
        this.finishArcade(0);
        return;
      }

      this.emitArcade(
        false,
        active
          ? 'מְעֻלֶּה! נְשֹׁם לְאַט וְהַמְשֵׁךְ לְהַחְזִיק עַד לַסּוֹף...'
          : 'לְחַץ וְהַחְזֵק (רֶוַח אוֹ הַכַּפְתּוֹר) לְמֶשֶׁךְ 3 שְׁנִיּוֹת',
      );
    } else if (this.arcadeType === 2 && this.arcadeMeshes.length >= 2) {
      // Kid-friendly 5s swaying cedar rope bridge balance
      const plank = this.arcadeMeshes[0];
      const ball = this.arcadeMeshes[1];
      const gust = Math.sin(this.arcadeTimer * 0.72) * 0.11 + Math.sin(this.arcadeTimer * 1.4) * 0.06;
      plank.rotation.z = gust;

      let move = -this.touchMove.turn;
      if (this.keys['ArrowLeft'] || this.keys['KeyA']) move -= 1;
      if (this.keys['ArrowRight'] || this.keys['KeyD']) move += 1;
      if (move === 0 && Math.abs(this.mouseNormX) > 0.05) {
        move = this.mouseNormX * 1.05;
      }

      this.bridgeBallX += (-gust * 3.8 + move * 4.8) * dt;

      if (Math.abs(this.bridgeBallX) > 3.95) {
        this.audio.playSplash();
        this.bridgeBallX = 0;
        this.arcadeProgress = Math.max(0, this.arcadeProgress - 10);
        this.emitArcade(true, 'כִּמְעַט! נְנַסֶּה שׁוּב — הַטּוּ בַּעֲדִינוּת לַמֶּרְכָּז');
        return;
      } else {
        this.arcadeProgress = Math.min(100, this.arcadeProgress + dt * 20);
      }

      ball.position.x = this.bridgeBallX;
      ball.position.y = 2.48 + Math.sin(gust) * this.bridgeBallX;
      this.arcadeStability = Math.max(0, Math.round((1 - Math.abs(this.bridgeBallX) / 4.0) * 100));
      if (this.arcadeProgress >= 100) this.finishArcade(2);
      else this.emitArcade();
    } else if (this.arcadeType === 3 && this.arcadeMeshes.length >= 2) {
      // Kid-friendly ~10s synchronization dance with forgiving alignment
      const targetOrb = this.arcadeMeshes[0];
      const playerOrb = this.arcadeMeshes[1];
      const tempo = 0.72 + Math.sin(this.arcadeTimer * 0.2) * 0.2;
      this.syncTargetX = Math.sin(this.arcadeTimer * tempo) * 3.4;
      targetOrb.position.x = this.syncTargetX;

      let keyMove = -this.touchMove.turn;
      if (this.keys['ArrowLeft'] || this.keys['KeyA']) keyMove -= 1;
      if (this.keys['ArrowRight'] || this.keys['KeyD']) keyMove += 1;

      if (keyMove !== 0) {
        this.syncPlayerX = Math.max(-4.5, Math.min(4.5, this.syncPlayerX + keyMove * dt * 6.5));
      } else {
        const desiredX = this.mouseNormX * 4.2;
        this.syncPlayerX = THREE.MathUtils.damp(this.syncPlayerX, desiredX, 6.5, dt);
      }
      playerOrb.position.x = this.syncPlayerX;

      const dist = Math.abs(this.syncPlayerX - this.syncTargetX);
      const aligned = dist < 1.75;
      if (aligned) {
        this.arcadeProgress = Math.min(100, this.arcadeProgress + dt * 10.5);
        this.arcadeStability = Math.min(100, this.arcadeStability + dt * 24);
      } else {
        this.arcadeStability = Math.max(25, this.arcadeStability - dt * 8);
      }

      if (this.arcadeProgress >= 100) this.finishArcade(3);
      else this.emitArcade();
    } else {
      this.emitArcade();
    }
  }

  private updateWorldAnimations(t: number, dt: number): void {
    const motionScale = this.reducedMotion ? 0.14 : 1.0;

    // Animate all 4 sacred landmarks emblems & Unity Gate pedestal crystals
    this.threeFaithsLandmarks.forEach((lm, idx) => {
      lm.emblemGroup.rotation.y = t * (0.55 + idx * 0.12) * motionScale;
      if (lm.stationId === 'temple_mount') {
        lm.emblemGroup.position.y = 2.55 + Math.sin(t * 1.8) * 0.14 * motionScale;
      } else if (lm.stationId === 'dome_of_the_rock') {
        lm.emblemGroup.position.y = 2.35 + Math.sin(t * 1.6 + 1.1) * 0.14 * motionScale;
        if (lm.extraMeshes[0]) lm.extraMeshes[0].rotation.z = t * 0.7 * motionScale;
        if (lm.extraMeshes[1]) lm.extraMeshes[1].rotation.x = -t * 0.55 * motionScale;
      } else if (lm.stationId === 'church_of_the_holy_sepulchre') {
        if (lm.extraMeshes[0]) {
          const fl = lm.extraMeshes[0];
          const flicker = 0.96 + Math.sin(t * 9.0) * 0.1 * motionScale;
          fl.scale.set(1, flicker, 1);
        }
        if (lm.extraMeshes[1]) {
          lm.extraMeshes[1].rotation.x = Math.sin(t * 1.1) * 0.35 * motionScale;
        }
      } else if (lm.stationId === 'nabi_shuayb_covenant') {
        lm.emblemGroup.position.y = 2.42 + Math.sin(t * 1.5 + 2.0) * 0.12 * motionScale;
        if (lm.extraMeshes[0]) {
          lm.extraMeshes[0].rotation.z = t * 0.48 * motionScale;
        }
      }
    });

    // Animate Hall of Communities (12 Fabric of Light stones, 4 key gems, 4 dome rings, timeline band & 7 reps)
    this.hallPavilion.stoneOrbs.forEach((orb, idx) => {
      orb.rotation.y = t * 0.8 * motionScale + idx * 0.5;
      orb.position.y = 1.88 + Math.sin(t * 2.0 + idx * 0.55) * 0.06 * motionScale;
    });
    this.hallPavilion.keyGems.forEach((gem, idx) => {
      gem.rotation.y = t * 1.15 * motionScale + idx * 0.9;
      gem.position.y = 2.38 + Math.sin(t * 2.2 + idx * 1.2) * 0.08 * motionScale;
    });
    this.hallPavilion.domeRings.forEach((ring, idx) => {
      ring.rotation.z = t * (idx % 2 === 0 ? 0.18 : -0.18) * motionScale;
    });
    const updateBubbleVisibility = (sprite: THREE.Sprite | undefined, shouldShow: boolean) => {
      if (!sprite) return;
      const mat = sprite.material as THREE.SpriteMaterial;
      const targetOpacity = this.started && shouldShow ? 1 : 0;
      const nextOpacity = THREE.MathUtils.damp(mat.opacity, targetOpacity, 10, dt);
      mat.opacity = nextOpacity;
      sprite.visible = nextOpacity > 0.025;
      if (sprite.visible) {
        const baseW = (sprite.userData.baseScaleW as number) ?? 2.05;
        const baseH = (sprite.userData.baseScaleH as number) ?? 0.5;
        const pop = 0.88 + 0.12 * Math.min(1, nextOpacity * 1.15);
        sprite.scale.set(baseW * pop, baseH * pop, 1);
      }
    };

    // Hover or close-proximity bubble for the central Fabric of Light table
    const distToHallCenter = Math.hypot(this.playerPos.x, this.playerPos.z);
    updateBubbleVisibility(
      this.hallPavilion.tableLabelSprite,
      distToHallCenter < 4.6 || this.hoveredEntityKey === 'halltable',
    );

    // Hover or close-proximity bubble for the standing Horizontal Parchment Scroll Timeline Station
    const scrollPos = this.hallPavilion.timelineScrollGroup.position;
    const distToScroll = this.started
      ? Math.hypot(this.playerPos.x - scrollPos.x, this.playerPos.z - scrollPos.z)
      : 999;
    updateBubbleVisibility(
      this.hallPavilion.timelineScrollBubble,
      distToScroll < 4.0 || this.hoveredEntityKey === 'scroll',
    );

    this.hallPavilion.hallRepNodes.forEach((rep, idx) => {
      rep.armL.rotation.x = -0.22 + Math.sin(t * 1.8 + idx) * 0.06 * motionScale;
      rep.armR.rotation.x = -0.12 + Math.cos(t * 1.6 + idx) * 0.05 * motionScale;
      const repDist = this.started
        ? Math.hypot(this.playerPos.x - rep.group.position.x, this.playerPos.z - rep.group.position.z)
        : 999;
      updateBubbleVisibility(
        rep.labelSprite,
        repDist < 3.4 || this.hoveredEntityKey === `hallrep:${rep.communityId}`,
      );
    });

    // Animate 4 Virtue Station crystals at R = 16m + hover/close-proximity bubble
    this.virtueVisuals.forEach((v, idx) => {
      v.crystal.rotation.y = t * 0.72 * motionScale + idx * 0.8;
      v.crystal.position.y = 2.45 + Math.sin(t * 1.9 + idx) * 0.12 * motionScale;
      const [vx, , vz] = v.station.coordinates3D;
      const vDist = this.started ? Math.hypot(this.playerPos.x - vx, this.playerPos.z - vz) : 999;
      updateBubbleVisibility(
        v.labelSprite,
        vDist < 4.8 || this.hoveredEntityKey === `virtue:${v.station.id}`,
      );
    });

    // Gentle idle wave + hover/close-proximity bubble for Sanctuary NPCs & symbolic beacons
    this.sanctuaryNpcs.forEach((npc, idx) => {
      const distToPlayer = this.started
        ? Math.hypot(this.playerPos.x - npc.group.position.x, this.playerPos.z - npc.group.position.z)
        : 999;
      updateBubbleVisibility(
        npc.labelSprite,
        distToPlayer < 3.6 || this.hoveredEntityKey === `comp:${npc.placement.characterId}`,
      );
      if (npc.isSymbolicBeacon) {
        if (npc.beaconRing) {
          npc.beaconRing.rotation.y += dt * 0.48 * motionScale;
          npc.beaconRing.position.y = 1.82 + Math.sin(t * 1.6 + idx) * 0.08 * motionScale;
        }
        return;
      }
      if (distToPlayer < 4.2) {
        const faceYaw = Math.atan2(
          this.playerPos.x - npc.group.position.x,
          this.playerPos.z - npc.group.position.z,
        );
        npc.group.rotation.y = THREE.MathUtils.damp(npc.group.rotation.y, faceYaw, 5, dt);
        npc.armL.rotation.x = -0.34 + Math.sin(t * 2.2 + idx) * 0.08 * motionScale;
      } else {
        npc.group.rotation.y = THREE.MathUtils.damp(npc.group.rotation.y, npc.baseYaw, 3, dt);
        npc.armL.rotation.x = THREE.MathUtils.damp(npc.armL.rotation.x, 0, 4, dt);
      }
    });

    // Hover or close-proximity bubbles for the 10 biblical figures near Temple Mount
    this.peers.forEach((p) => {
      const pDist = this.started
        ? Math.hypot(this.playerPos.x - p.rig.group.position.x, this.playerPos.z - p.rig.group.position.z)
        : 999;
      updateBubbleVisibility(
        p.rig.labelSprite,
        pDist < 3.6 || this.hoveredEntityKey === `peer:${p.character.id}`,
      );
    });

    if (this.gateUnlocked && this.integrationRingsGroup) {
      this.integrationRingsGroup.rotation.y = t * 0.75 * motionScale;
      this.integrationRingsGroup.children.forEach((ring, idx) => {
        ring.rotation.x = Math.PI / 2 + Math.sin(t * 1.2 + idx) * 0.42 * motionScale;
        ring.rotation.z = t * (idx % 2 === 0 ? 0.55 : -0.55) * motionScale;
      });
    }
    if (this.gateUnlocked && this.integrationBeam) {
      const bm = this.integrationBeam.material as THREE.MeshBasicMaterial;
      bm.opacity = 0.22 + Math.sin(t * 2.0) * 0.08 * motionScale;
    }

    if (this.walkMarker.visible) {
      const pulse = 0.92 + Math.sin(t * 5.0) * 0.14 * motionScale;
      this.walkMarker.scale.setScalar(pulse);
    }

    this.peers.forEach((p, idx) => {
      const curPos = p.rig.group.position;
      const distToPlayer = this.started
        ? Math.hypot(this.playerPos.x - curPos.x, this.playerPos.z - curPos.z)
        : 999;

      if (distToPlayer < 4.4) {
        const faceYaw = Math.atan2(this.playerPos.x - curPos.x, this.playerPos.z - curPos.z);
        let diff = faceYaw - p.currentYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        p.currentYaw += diff * Math.min(1, dt * 6);
        p.rig.group.rotation.y = p.currentYaw;
        p.rig.legL.rotation.x = THREE.MathUtils.damp(p.rig.legL.rotation.x, 0, 8, dt);
        p.rig.legR.rotation.x = THREE.MathUtils.damp(p.rig.legR.rotation.x, 0, 8, dt);
        p.rig.armL.rotation.x = THREE.MathUtils.damp(p.rig.armL.rotation.x, -0.32 + Math.sin(t * 2.4 + idx) * 0.08, 6, dt);
        p.rig.armR.rotation.x = THREE.MathUtils.damp(p.rig.armR.rotation.x, -0.1, 6, dt);
      } else {
        p.angle += p.speed * dt;
        const px = p.cx + Math.cos(p.angle) * p.radius;
        const pz = p.cz + Math.sin(p.angle) * p.radius;
        const py = this.getTerrainHeight(px, pz);
        p.rig.group.position.set(px, py, pz);
        const walkYaw = p.speed > 0 ? -p.angle : -p.angle + Math.PI;
        let diff = walkYaw - p.currentYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        p.currentYaw += diff * Math.min(1, dt * 6);
        p.rig.group.rotation.y = p.currentYaw;
        const swing = Math.sin(t * 4.8 + idx * 1.1) * 0.24;
        p.rig.legL.rotation.x = swing;
        p.rig.legR.rotation.x = -swing;
        p.rig.armL.rotation.x = -swing * 0.65;
        p.rig.armR.rotation.x = swing * 0.35;
      }
    });

    // Prophet guide NPC walks warmly ahead toward the next Three Faiths station or Unity Gate
    if (this.prophetRig) {
      const next = getNextThreeFaithsTarget(this.completedThreeFaithsIds, this.language);
      const desired = computeProphetDesiredPosition(
        { x: this.playerPos.x, z: this.playerPos.z },
        next.pos,
        5.0,
        4.6,
      );
      const dx = desired.x - this.prophetPos.x;
      const dz = desired.z - this.prophetPos.z;
      const dist = Math.hypot(dx, dz);

      if (dist > 0.35 && this.started) {
        const speed = Math.min(dist, 7.6 * dt);
        this.prophetPos.x += (dx / dist) * speed;
        this.prophetPos.z += (dz / dist) * speed;
        this.prophetWalking = true;
        const walkYaw = Math.atan2(dx, dz);
        let diff = walkYaw - this.prophetYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.prophetYaw += diff * Math.min(1, dt * 6);
      } else {
        this.prophetWalking = false;
        // Turn gently to face the player warmly when waiting
        const faceYaw = Math.atan2(this.playerPos.x - this.prophetPos.x, this.playerPos.z - this.prophetPos.z);
        let diff = faceYaw - this.prophetYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.prophetYaw += diff * Math.min(1, dt * 4);
      }

      this.resolveCollisions(this.prophetPos, { skipProphet: true });
      const py = this.getTerrainHeight(this.prophetPos.x, this.prophetPos.z);
      this.prophetPos.y = THREE.MathUtils.damp(this.prophetPos.y, py, 10, dt);
      this.prophetRig.group.position.copy(this.prophetPos);
      this.prophetRig.group.rotation.y = this.prophetYaw;

      const stride = this.prophetWalking ? Math.sin(t * 7.2) * 0.24 : 0;
      this.prophetRig.legL.rotation.x = stride;
      this.prophetRig.legR.rotation.x = -stride;
      // Free left arm offers a gentle beckoning wave when waiting for the player
      this.prophetRig.armL.rotation.x = this.prophetWalking
        ? -stride * 0.45
        : -0.55 + Math.sin(t * 2.2) * 0.14;
      this.prophetRig.armR.rotation.x = this.prophetWalking ? stride * 0.25 : -0.18;
      this.prophetRig.auraRing.rotation.z = t * 0.55;
      const auraScale = 0.96 + Math.sin(t * 2.4) * 0.05;
      this.prophetRig.auraRing.scale.setScalar(auraScale);
      const guideDist = this.started
        ? Math.hypot(this.playerPos.x - this.prophetPos.x, this.playerPos.z - this.prophetPos.z)
        : 999;
      updateBubbleVisibility(
        this.prophetRig.labelSprite,
        guideDist < 4.0 || this.hoveredEntityKey === 'prophet',
      );
    }

    if (!this.reducedMotion) {
      const posAttr = this.particles.points.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < this.particles.baseY.length; i++) {
        let y = posAttr.getY(i) + this.particles.speeds[i] * dt;
        const maxY = i < 70 ? 24 : 20;
        if (y > maxY) y = i < 70 ? 5.5 : 1.5;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
    }
  }

  private updatePlayerAndCamera(t: number, dt: number): void {
    let moving = false;

    if (!this.started) {
      if (this.introTourActive) {
        if (this.reducedMotion) {
          this.skipIntroTour();
          return;
        }
        this.introTourElapsed += dt;
        const raw = Math.min(1, this.introTourElapsed / this.introTourDuration);
        const smooth = raw * raw * (3 - 2 * raw);
        const eased = 0.35 * raw + 0.65 * smooth;
        this.introPosCurve.getPoint(eased, _targetCamPos);
        this.introLookCurve.getPoint(eased, _targetLookAt);
        this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, _targetCamPos.x, 7.5, dt);
        this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, _targetCamPos.y, 7.5, dt);
        this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, _targetCamPos.z, 7.5, dt);
        _currentLookAt.lerp(_targetLookAt, Math.min(1, dt * 6.5));
        this.camera.lookAt(_currentLookAt);

        if (raw - this.introTourLastProgress >= 0.035 || raw >= 1) {
          this.introTourLastProgress = raw;
          this.callbacks.onIntroTourProgress?.(raw);
        }
        if (raw >= 1) {
          this.introTourActive = false;
          const endPos = this.introPosCurve.getPoint(1);
          this.introOrbitStartAngle = Math.atan2(endPos.x, endPos.z);
          this.introOrbitBaseTime = t;
          this.callbacks.onIntroTourComplete?.();
        }
        return;
      }

      const orbitA = this.reducedMotion
        ? this.introOrbitStartAngle
        : this.introOrbitStartAngle + (t - this.introOrbitBaseTime) * 0.075;
      _targetCamPos.set(Math.sin(orbitA) * 36, 16.5, Math.cos(orbitA) * 36);
      _targetLookAt.set(0, 6.2, 0);
      this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, _targetCamPos.x, 2.8, dt);
      this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, _targetCamPos.y, 2.8, dt);
      this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, _targetCamPos.z, 2.8, dt);
      _currentLookAt.lerp(_targetLookAt, Math.min(1, dt * 2.8));
      this.camera.lookAt(_currentLookAt);
      return;
    }

    if (!this.paused) {
      const moveSpeed = 12.5 * dt;
      const turnSpeed = 2.4 * dt;

      const hasKeyMove =
        this.keys['ArrowUp'] ||
        this.keys['ArrowDown'] ||
        this.keys['ArrowLeft'] ||
        this.keys['ArrowRight'] ||
        this.keys['KeyW'] ||
        this.keys['KeyS'] ||
        this.keys['KeyA'] ||
        this.keys['KeyD'];

      if (hasKeyMove) {
        this.walkTarget = null;
        this.pendingInteract = null;
        this.walkMarker.visible = false;
      }

      if (this.cameraMode === 2) {
        let mx = -this.touchMove.turn;
        let mz = -this.touchMove.fwd;
        if (this.keys['ArrowUp'] || this.keys['KeyW']) mz -= 1;
        if (this.keys['ArrowDown'] || this.keys['KeyS']) mz += 1;
        if (this.keys['ArrowLeft'] || this.keys['KeyA']) mx -= 1;
        if (this.keys['ArrowRight'] || this.keys['KeyD']) mx += 1;
        if (mx !== 0 || mz !== 0) {
          const len = Math.hypot(mx, mz);
          this.playerPos.x += (mx / len) * moveSpeed;
          this.playerPos.z += (mz / len) * moveSpeed;
          const desiredYaw = Math.atan2(mx, mz);
          let diff = desiredYaw - this.yaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          this.yaw += diff * Math.min(1, dt * 9);
          moving = true;
        }
      } else {
        if (this.keys['ArrowLeft'] || this.keys['KeyA']) this.yaw += turnSpeed;
        if (this.keys['ArrowRight'] || this.keys['KeyD']) this.yaw -= turnSpeed;
        this.yaw += this.touchMove.turn * turnSpeed;

        let fwd = this.touchMove.fwd;
        if (this.keys['ArrowUp'] || this.keys['KeyW']) fwd += 1;
        if (this.keys['ArrowDown'] || this.keys['KeyS']) fwd -= 1;
        if (fwd !== 0) {
          const moveYaw = this.yaw + this.orbitYawOffset;
          this.playerPos.x += Math.sin(moveYaw) * fwd * moveSpeed;
          this.playerPos.z += Math.cos(moveYaw) * fwd * moveSpeed;
          if (this.orbitYawOffset !== 0) {
            this.yaw = moveYaw;
            this.orbitYawOffset = 0;
          }
          moving = true;
        }
      }

      // Click-to-move auto navigation
      if (this.walkTarget) {
        const dx = this.walkTarget.x - this.playerPos.x;
        const dz = this.walkTarget.z - this.playerPos.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.7) {
          const step = Math.min(dist, moveSpeed * 1.05);
          this.playerPos.x += (dx / dist) * step;
          this.playerPos.z += (dz / dist) * step;
          const desiredYaw = Math.atan2(dx, dz);
          let diff = desiredYaw - this.yaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          this.yaw += diff * Math.min(1, dt * 10);
          moving = true;
        } else {
          this.walkTarget = null;
          this.walkMarker.visible = false;
          if (this.pendingInteract) {
            const target = this.pendingInteract;
            this.pendingInteract = null;
            this.callbacks.onInteract(target);
          }
        }
      }
    }

    this.resolveCollisions(this.playerPos);
    const groundY = this.getTerrainHeight(this.playerPos.x, this.playerPos.z);
    this.playerPos.y = THREE.MathUtils.damp(this.playerPos.y, groundY, 14, dt);

    if (this.playerRig) {
      this.playerRig.group.position.copy(this.playerPos);
      this.playerRig.group.rotation.y = this.yaw;
      this.playerRig.group.visible = this.cameraMode !== 1;
      const swing = moving ? Math.sin(t * 9.5) * 0.48 : 0;
      this.playerRig.legL.rotation.x = swing;
      this.playerRig.legR.rotation.x = -swing;
      this.playerRig.armL.rotation.x = -swing * 0.65;
      this.playerRig.armR.rotation.x = swing * 0.65;
      if (this.playerRingsGroup) {
        this.playerRingsGroup.rotation.y = t * 0.65;
      }
    }

    // Damped free-orbiting cameras for all 3 viewing modes
    const viewYaw = this.yaw + this.orbitYawOffset;
    if (this.cameraMode === 0) {
      const horiz = Math.cos(this.orbitPitch) * this.orbitDist;
      const vert = Math.sin(this.orbitPitch) * this.orbitDist + 1.8;
      _targetCamPos.set(
        this.playerPos.x - Math.sin(viewYaw) * horiz,
        Math.max(this.playerPos.y + 1.1, this.playerPos.y + vert),
        this.playerPos.z - Math.cos(viewYaw) * horiz,
      );
      _targetLookAt.set(this.playerPos.x, this.playerPos.y + 2.2, this.playerPos.z);
    } else if (this.cameraMode === 1) {
      _targetCamPos.set(this.playerPos.x, this.playerPos.y + 2.35, this.playerPos.z);
      _targetLookAt.set(
        this.playerPos.x + Math.sin(viewYaw) * Math.cos(this.orbitPitch) * 12,
        this.playerPos.y + 2.35 + Math.sin(this.orbitPitch) * 10,
        this.playerPos.z + Math.cos(viewYaw) * Math.cos(this.orbitPitch) * 12,
      );
    } else {
      const horiz = Math.cos(Math.max(0.25, this.orbitPitch)) * this.overviewDist * 0.72;
      const vert = Math.sin(Math.max(0.45, this.orbitPitch)) * this.overviewDist + 12;
      _targetCamPos.set(
        this.playerPos.x - Math.sin(this.orbitYawOffset) * horiz,
        this.playerPos.y + vert,
        this.playerPos.z + Math.cos(this.orbitYawOffset) * horiz,
      );
      _targetLookAt.set(this.playerPos.x, this.playerPos.y, this.playerPos.z);
    }

    this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, _targetCamPos.x, 7.5, dt);
    this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, _targetCamPos.y, 7.5, dt);
    this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, _targetCamPos.z, 7.5, dt);
    _currentLookAt.lerp(_targetLookAt, Math.min(1, dt * 8.5));
    this.camera.lookAt(_currentLookAt);

    this.audio.updateListener(this.playerPos.x, this.playerPos.y, this.playerPos.z, viewYaw);

    let nearby: NearbyTarget = null;
    let key = 'none';

    // Check closest biblical character within talking distance first
    let closestPeer: PeerActor | null = null;
    let closestPeerDist = 3.4;
    for (const p of this.peers) {
      const d = Math.hypot(
        this.playerPos.x - p.rig.group.position.x,
        this.playerPos.z - p.rig.group.position.z,
      );
      if (d < closestPeerDist) {
        closestPeerDist = d;
        closestPeer = p;
      }
    }

    // Check proximity to Hall table (Unity Gate), 4 Virtue Stations, 9 Sanctuary NPCs, 7 Hall Reps, 4 Sanctuaries, and 10 Biblical Figures
    const distToHallCenter = Math.hypot(this.playerPos.x, this.playerPos.z);

    if (distToHallCenter < 4.2) {
      nearby = {
        type: 'gate',
        label: UI_TRANSLATIONS.openIntegrationGate[this.language],
      };
      key = `gate_${this.language}`;
    } else if (distToHallCenter < 8.4) {
      const scrollPos = this.hallPavilion.timelineScrollGroup.position;
      const distToScroll = Math.hypot(
        this.playerPos.x - scrollPos.x,
        this.playerPos.z - scrollPos.z,
      );
      if (distToScroll < 2.85) {
        nearby = {
          type: 'hall',
          initialMainView: 'timeline',
          label:
            this.language === 'ar'
              ? 'لفافة الخط الزمني · قاعة الطوائف'
              : this.language === 'en'
                ? 'Timeline Parchment Scroll · Hall'
                : 'גלילת קלף · ציר הזמן בהיכל',
        };
        key = `hall_timeline_${this.language}`;
      } else {
        let nearestRep = this.hallPavilion.hallRepNodes[0];
        let minRepDist = 3.0;
        for (const rep of this.hallPavilion.hallRepNodes) {
          const d = Math.hypot(
            this.playerPos.x - rep.group.position.x,
            this.playerPos.z - rep.group.position.z,
          );
          if (d < minRepDist) {
            minRepDist = d;
            nearestRep = rep;
          }
        }
        if (minRepDist < 3.0 && nearestRep) {
          const com = HALL_COMMUNITIES.find((c) => c.id === nearestRep.communityId);
          nearby = {
            type: 'hall',
            communityId: nearestRep.communityId,
            label: `${UI_TRANSLATIONS.hallButton[this.language]} · ${com ? com.name[this.language] : ''}`,
          };
          key = `hall_rep_${nearestRep.communityId}_${this.language}`;
        } else {
          nearby = {
            type: 'hall',
            label: UI_TRANSLATIONS.hallButton[this.language],
          };
          key = `hall_${this.language}`;
        }
      }
    }

    if (!nearby && this.prophetRig) {
      const gDist = Math.hypot(
        this.playerPos.x - this.prophetPos.x,
        this.playerPos.z - this.prophetPos.z,
      );
      if (gDist < 4.8) {
        nearby = {
          type: 'prophet',
          label: getGuideBubbleLabel(this.language),
        };
        key = `prophet_${this.language}`;
      }
    }

    if (!nearby) {
      for (const v of this.virtueVisuals) {
        const [vx, , vz] = v.station.coordinates3D;
        if (Math.hypot(this.playerPos.x - vx, this.playerPos.z - vz) < 4.6) {
          nearby = {
            type: 'virtue',
            virtueId: v.station.id,
            label: v.station.title[this.language],
          };
          key = `virtue_${v.station.id}_${this.language}`;
          break;
        }
      }
    }

    if (!nearby) {
      for (const npc of this.sanctuaryNpcs) {
        const d = Math.hypot(
          this.playerPos.x - npc.group.position.x,
          this.playerPos.z - npc.group.position.z,
        );
        if (d < 3.6) {
          const card = COMPENDIUM_CHARACTERS.find((c) => c.id === npc.placement.characterId);
          const h18 = !card ? getHistoricalFigureById(npc.placement.characterId) : undefined;
          nearby = {
            type: 'compendium_character',
            characterId: npc.placement.characterId,
            label: card ? card.names[this.language] : h18 ? h18.name[this.language] : npc.placement.characterId,
          };
          key = `comp_char_${npc.placement.characterId}_${this.language}`;
          break;
        }
      }
    }

    if (!nearby) {
      for (const st of THREE_FAITHS_STATIONS) {
        const [sx, , sz] = st.coordinates3D;
        const triggerRadius = Math.max(9.6, 6.1 + st.interactionRadiusM * 0.65);
        if (Math.hypot(this.playerPos.x - sx, this.playerPos.z - sz) < triggerRadius) {
          nearby = {
            type: 'three_faiths_station',
            stationId: st.id,
            label: `${st.order}. ${st.title[this.language]}`,
          };
          key = `tf_${st.id}_${this.language}`;
          break;
        }
      }
    }

    if (!nearby && closestPeer) {
      nearby = {
        type: 'character',
        characterId: closestPeer.character.id,
        label: closestPeer.character.name,
      };
      key = `char_${closestPeer.character.id}`;
    }
    if (key !== this.lastNearbyKey) {
      this.lastNearbyKey = key;
      this.callbacks.onNearbyChange(nearby);
    }
  }

  private handleWorldClick(clientX: number, clientY: number): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);

    // 0. Check direct click on the language-matched Guide NPC to open guidance dialog
    if (this.prophetRig) {
      const pHits = this.raycaster.intersectObject(this.prophetRig.group, true);
      if (pHits.length > 0) {
        this.callbacks.onInteract({
          type: 'prophet',
          label: getGuideBubbleLabel(this.language),
        });
        return;
      }
    }

    // 0b. Check direct click on any of the 10 biblical figures to talk to them
    const peerRoots = this.peers.map((p) => p.rig.group);
    const charHits = this.raycaster.intersectObjects(peerRoots, true);
    if (charHits.length > 0) {
      let obj: THREE.Object3D | null = charHits[0].object;
      while (obj && obj.userData.characterId === undefined) obj = obj.parent;
      if (obj && typeof obj.userData.characterId === 'string') {
        const cid = obj.userData.characterId;
        const actor = this.peers.find((p) => p.character.id === cid);
        if (actor) {
          const targetPos = actor.rig.group.position;
          const dist = Math.hypot(this.playerPos.x - targetPos.x, this.playerPos.z - targetPos.z);
          const interactTarget: NonNullable<NearbyTarget> = {
            type: 'character',
            characterId: cid,
            label: `דַּבֵּר עִם ${actor.character.name}`,
          };
          if (dist < 7.5) {
            this.callbacks.onInteract(interactTarget);
          } else {
            const dx = targetPos.x - this.playerPos.x;
            const dz = targetPos.z - this.playerPos.z;
            const dLen = Math.max(0.01, Math.hypot(dx, dz));
            this.walkTarget = new THREE.Vector3(
              targetPos.x - (dx / dLen) * 2.4,
              0,
              targetPos.z - (dz / dLen) * 2.4,
            );
            this.pendingInteract = interactTarget;
            this.walkMarker.position.set(
              this.walkTarget.x,
              this.getTerrainHeight(this.walkTarget.x, this.walkTarget.z) + 0.14,
              this.walkTarget.z,
            );
            this.walkMarker.visible = true;
          }
          return;
        }
      }
    }

    // 0c. Check direct click on any of the 9 Sanctuary Compendium NPCs (Islam/Christianity/Druze)
    const compHits = this.raycaster.intersectObjects(
      this.sanctuaryNpcs.map((n) => n.group),
      true,
    );
    if (compHits.length > 0) {
      let obj: THREE.Object3D | null = compHits[0].object;
      while (obj && obj.userData.compendiumCharacterId === undefined) obj = obj.parent;
      if (obj && typeof obj.userData.compendiumCharacterId === 'string') {
        const cid = obj.userData.compendiumCharacterId;
        const card = COMPENDIUM_CHARACTERS.find((c) => c.id === cid);
        const h18 = !card ? getHistoricalFigureById(cid) : undefined;
        this.callbacks.onInteract({
          type: 'compendium_character',
          characterId: cid,
          label: card ? card.names[this.language] : h18 ? h18.name[this.language] : cid,
        });
        return;
      }
    }

    // 1. Check direct click on the 4 Virtue Station monuments at R = 16m
    const virtueHits = this.raycaster.intersectObjects(
      this.virtueVisuals.map((v) => v.group),
      true,
    );
    if (virtueHits.length > 0) {
      let obj: THREE.Object3D | null = virtueHits[0].object;
      while (obj && obj.userData.virtueId === undefined) obj = obj.parent;
      if (obj && typeof obj.userData.virtueId === 'string') {
        const vid = obj.userData.virtueId as VirtueId;
        const vst = VIRTUE_STATIONS.find((v) => v.id === vid);
        if (vst) {
          this.callbacks.onInteract({
            type: 'virtue',
            virtueId: vid,
            label: vst.title[this.language],
          });
          return;
        }
      }
    }

    // 2. Check direct click inside the Hall of Communities (emblems, reps, or central Unity Gate table)
    const hallHits = this.raycaster.intersectObject(this.hallPavilion.group, true);
    if (hallHits.length > 0) {
      let obj: THREE.Object3D | null = hallHits[0].object;
      while (obj) {
        if (obj.userData.isTimelineScroll) {
          this.callbacks.onInteract({
            type: 'hall',
            initialMainView: 'timeline',
            label:
              this.language === 'ar'
                ? 'لفافة الخط الزمني · قاعة الطوائف'
                : this.language === 'en'
                  ? 'Timeline Parchment Scroll · Hall'
                  : 'גלילת קלף · ציר הזמן בהיכל',
          });
          return;
        }
        if (typeof obj.userData.hallCommunityId === 'string') {
          const cid = obj.userData.hallCommunityId as CommunityId;
          const com = HALL_COMMUNITIES.find((c) => c.id === cid);
          this.callbacks.onInteract({
            type: 'hall',
            communityId: cid,
            label: `${UI_TRANSLATIONS.hallButton[this.language]} · ${com ? com.name[this.language] : ''}`,
          });
          return;
        }
        if (obj.userData.isUnityGate) {
          this.callbacks.onInteract({
            type: 'gate',
            label: UI_TRANSLATIONS.openIntegrationGate[this.language],
          });
          return;
        }
        obj = obj.parent;
      }
      this.callbacks.onInteract({
        type: 'hall',
        label: UI_TRANSLATIONS.hallButton[this.language],
      });
      return;
    }

    // 3. Check direct click on any of the 4 Sacred Landmarks
    const landmarkRoots = this.threeFaithsLandmarks.map((lm) => lm.group);
    const lmHits = this.raycaster.intersectObjects(landmarkRoots, true);
    if (lmHits.length > 0) {
      let obj: THREE.Object3D | null = lmHits[0].object;
      while (obj && obj.userData.threeFaithsStationId === undefined) obj = obj.parent;
      if (obj && typeof obj.userData.threeFaithsStationId === 'string') {
        const sid = obj.userData.threeFaithsStationId as ThreeFaithsStation['id'];
        const st = THREE_FAITHS_STATIONS.find((s) => s.id === sid);
        if (st) {
          const [sx, , sz] = st.coordinates3D;
          const interactTarget: NonNullable<NearbyTarget> = {
            type: 'three_faiths_station',
            stationId: st.id,
            label: `${st.order}. ${st.title[this.language]}`,
          };
          if (Math.hypot(this.playerPos.x - sx, this.playerPos.z - sz) < Math.max(10.5, 6.1 + st.interactionRadiusM * 0.8)) {
            this.callbacks.onInteract(interactTarget);
          } else {
            const len = Math.max(0.01, Math.hypot(sx, sz));
            this.walkTarget = new THREE.Vector3(
              sx - (sx / len) * 8.6,
              0,
              sz - (sz / len) * 8.6,
            );
            this.pendingInteract = interactTarget;
            this.walkMarker.position.set(this.walkTarget.x, 0.14, this.walkTarget.z);
            this.walkMarker.visible = true;
          }
          return;
        }
      }
    }

    // 4. Check click on ground for point-and-click movement
    const gHits = this.raycaster.intersectObject(this.groundMesh, false);
    if (gHits.length > 0) {
      const pt = gHits[0].point;
      pt.x = Math.max(-48, Math.min(48, pt.x));
      pt.z = Math.max(-48, Math.min(48, pt.z));

      this.walkTarget = new THREE.Vector3(pt.x, 0, pt.z);
      this.resolveCollisions(this.walkTarget);
      this.pendingInteract = null;
      this.walkMarker.position.set(
        this.walkTarget.x,
        this.getTerrainHeight(this.walkTarget.x, this.walkTarget.z) + 0.14,
        this.walkTarget.z,
      );
      this.walkMarker.visible = true;
    }
  }

  private handleArcadeClick(clientX: number, clientY: number): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);

    if (this.arcadeType === 0) {
      const hits = this.raycaster.intersectObjects([this.arcadeMeshes[0], ...this.hsLayerRings], false);
      if (hits.length > 0 && this.hsLockedLayers < 4) {
        this.lockFoundationLayer();
      }
    } else if (this.arcadeType === 1) {
      const hits = this.raycaster.intersectObjects(this.arcadeMeshes, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.simonPadIdx;
        if (typeof idx === 'number') this.pressSimonPad(idx);
      }
    }
  }

  private handlePointerDown = (e: PointerEvent): void => {
    if (!this.started || this.paused) return;
    this.activePointerId = e.pointerId;
    this.isDragging = true;
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
    this.prevPointerPos = { x: e.clientX, y: e.clientY };
    this.pointerMovedDist = 0;
    this.renderer.domElement.style.cursor = 'grabbing';

    // In Station 0, holding down mouse on the central stone stabilizes it!
    if (this.inArcade && this.arcadeType === 0 && !this.arcadeFailed) {
      const rect = this.renderer.domElement.getBoundingClientRect();
      this.pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointerNDC, this.camera);
      if (this.arcadeMeshes[0] && this.raycaster.intersectObject(this.arcadeMeshes[0], false).length > 0) {
        this.holdStoneActive = true;
      }
    }
  };

  private updateHoverTarget(clientX: number, clientY: number): void {
    const now = performance.now();
    if (now - this.lastHoverCheckMs < 48) return;
    this.lastHoverCheckMs = now;

    const rect = this.renderer.domElement.getBoundingClientRect();
    if (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    ) {
      this.hoveredEntityKey = null;
      this.renderer.domElement.style.cursor = 'grab';
      return;
    }

    this.pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);

    let nextHover: string | null = null;

    if (this.prophetRig) {
      const pHits = this.raycaster.intersectObject(this.prophetRig.group, true);
      if (pHits.some((h) => !(h.object instanceof THREE.Sprite))) {
        nextHover = 'prophet';
      }
    }

    if (!nextHover) {
      const peerHits = this.raycaster.intersectObjects(
        this.peers.map((p) => p.rig.group),
        true,
      );
      const hit = peerHits.find((h) => !(h.object instanceof THREE.Sprite));
      if (hit) {
        let obj: THREE.Object3D | null = hit.object;
        while (obj && obj.userData.characterId === undefined) obj = obj.parent;
        if (obj && typeof obj.userData.characterId === 'string') {
          nextHover = `peer:${obj.userData.characterId}`;
        }
      }
    }

    if (!nextHover) {
      const compHits = this.raycaster.intersectObjects(
        this.sanctuaryNpcs.map((n) => n.group),
        true,
      );
      const hit = compHits.find((h) => !(h.object instanceof THREE.Sprite));
      if (hit) {
        let obj: THREE.Object3D | null = hit.object;
        while (obj && obj.userData.compendiumCharacterId === undefined) obj = obj.parent;
        if (obj && typeof obj.userData.compendiumCharacterId === 'string') {
          nextHover = `comp:${obj.userData.compendiumCharacterId}`;
        }
      }
    }

    if (!nextHover) {
      const repHits = this.raycaster.intersectObjects(
        this.hallPavilion.hallRepNodes.map((n) => n.group),
        true,
      );
      const hit = repHits.find((h) => !(h.object instanceof THREE.Sprite));
      if (hit) {
        let obj: THREE.Object3D | null = hit.object;
        while (obj && obj.userData.hallCommunityId === undefined) obj = obj.parent;
        if (obj && typeof obj.userData.hallCommunityId === 'string') {
          nextHover = `hallrep:${obj.userData.hallCommunityId}`;
        }
      }
    }

    if (!nextHover) {
      const scrollHits = this.raycaster.intersectObject(this.hallPavilion.timelineScrollGroup, true);
      if (scrollHits.some((h) => !(h.object instanceof THREE.Sprite))) {
        nextHover = 'scroll';
      }
    }

    if (!nextHover) {
      const virtueHits = this.raycaster.intersectObjects(
        this.virtueVisuals.map((v) => v.group),
        true,
      );
      const hit = virtueHits.find((h) => !(h.object instanceof THREE.Sprite));
      if (hit) {
        let obj: THREE.Object3D | null = hit.object;
        while (obj && obj.userData.virtueId === undefined) obj = obj.parent;
        if (obj && typeof obj.userData.virtueId === 'string') {
          nextHover = `virtue:${obj.userData.virtueId}`;
        }
      }
    }

    if (!nextHover) {
      const hallHits = this.raycaster.intersectObject(this.hallPavilion.group, true);
      const tableHit = hallHits.find((h) => {
        if (h.object instanceof THREE.Sprite) return false;
        let obj: THREE.Object3D | null = h.object;
        while (obj) {
          if (obj.userData.isUnityGate) return true;
          obj = obj.parent;
        }
        return false;
      });
      if (tableHit) nextHover = 'halltable';
    }

    this.hoveredEntityKey = nextHover;
    this.renderer.domElement.style.cursor = nextHover ? 'pointer' : 'grab';
  }

  private handlePointerLeave = (): void => {
    this.hoveredEntityKey = null;
    if (!this.isDragging) {
      this.renderer.domElement.style.cursor = 'grab';
    }
  };

  private handlePointerMove = (e: PointerEvent): void => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.mouseNormX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));

    if (!this.isDragging || e.pointerId !== this.activePointerId) {
      if (this.started && !this.paused && !this.inArcade) {
        this.updateHoverTarget(e.clientX, e.clientY);
      } else {
        this.hoveredEntityKey = null;
      }
      return;
    }
    const dx = e.clientX - this.prevPointerPos.x;
    const dy = e.clientY - this.prevPointerPos.y;
    this.prevPointerPos = { x: e.clientX, y: e.clientY };
    this.pointerMovedDist += Math.hypot(dx, dy);

    // Free camera orbit / viewing angle change
    if (!this.inArcade || this.arcadeType === 0 || this.arcadeType === 1) {
      this.orbitYawOffset -= dx * 0.0068;
      if (this.cameraMode === 1) {
        this.orbitPitch = Math.max(-0.55, Math.min(0.72, this.orbitPitch - dy * 0.0055));
      } else {
        this.orbitPitch = Math.max(-0.08, Math.min(1.22, this.orbitPitch + dy * 0.0055));
      }
    }
  };

  private handlePointerUp = (e: PointerEvent): void => {
    if (e.pointerId !== this.activePointerId) return;
    const wasClick = this.pointerMovedDist <= 6;
    this.isDragging = false;
    this.activePointerId = null;
    this.renderer.domElement.style.cursor = 'grab';

    if (this.inArcade && this.arcadeType === 0) {
      this.holdStoneActive = false;
    }

    if (wasClick && this.started && !this.paused && e.button === 0) {
      if (this.inArcade) {
        this.handleArcadeClick(e.clientX, e.clientY);
      } else {
        this.handleWorldClick(e.clientX, e.clientY);
      }
    }
  };

  private handleWheel = (e: WheelEvent): void => {
    if (!this.started || this.paused) return;
    if (this.inArcade) return;
    e.preventDefault();
    const delta = Math.sign(e.deltaY) * 1.4;
    if (this.cameraMode === 2) {
      this.overviewDist = Math.max(18, Math.min(72, this.overviewDist + delta * 2.2));
    } else if (this.cameraMode === 0) {
      this.orbitDist = Math.max(5.0, Math.min(28.0, this.orbitDist + delta));
    }
  };

  private handleContextMenu = (e: MouseEvent): void => {
    e.preventDefault();
  };

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync !== 'function') {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (status === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 6);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 6);
  }

  private tick = (): void => {
    if (this.disposed) return;
    const now = performance.now();
    const dt = Math.min((now - this.prevTime) / 1000, 0.05);
    this.prevTime = now;
    this.elapsed += dt;

    try {
      if (this.inArcade) {
        this.updateArcade(dt);
      } else {
        this.updateWorldAnimations(this.elapsed, dt);
        this.updatePlayerAndCamera(this.elapsed, dt);
      }

      this.renderer.toneMappingExposure = stepLightingExposure(
        this.renderer.toneMappingExposure,
        this.targetExposure,
        dt,
        this.graphicsProfile.exposureDampLambda,
      );
      this.renderer.render(this.scene, this.camera);
    } catch (loopErr) {
      console.error('3D render loop error:', loopErr);
      this.callbacks.onContextLost(true);
      return;
    }

    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = window.requestAnimationFrame(this.tick);
    }
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    this.keys[e.code] = true;
    if (this.inArcade && this.arcadeType === 0 && e.code === 'Enter') {
      this.lockFoundationLayer();
    }
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    this.keys[e.code] = false;
  };

  private handleResize = (): void => {
    if (this.disposed) return;
    const w = Math.max(1, this.container.clientWidth || window.innerWidth || 1024);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight || 768);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  private handleContextLost = (e: Event): void => {
    e.preventDefault();
    this.callbacks.onContextLost(true);
  };

  private handleContextRestored = (): void => {
    this.callbacks.onContextLost(false);
  };

  private clearKeys = (): void => {
    this.keys = {};
    this.holdStoneActive = false;
  };

  private bindEvents(): void {
    const dom = this.renderer.domElement;
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('blur', this.clearKeys);
    document.addEventListener('visibilitychange', this.clearKeys);
    window.addEventListener('resize', this.handleResize);
    dom.addEventListener('pointerdown', this.handlePointerDown);
    dom.addEventListener('pointerleave', this.handlePointerLeave);
    window.addEventListener('pointermove', this.handlePointerMove);
    window.addEventListener('pointerup', this.handlePointerUp);
    window.addEventListener('pointercancel', this.handlePointerUp);
    dom.addEventListener('wheel', this.handleWheel, { passive: false });
    dom.addEventListener('contextmenu', this.handleContextMenu);
    dom.addEventListener('webglcontextlost', this.handleContextLost);
    dom.addEventListener('webglcontextrestored', this.handleContextRestored);
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.handleResize());
      this.resizeObserver.observe(this.container);
    }
    window.requestAnimationFrame(() => this.handleResize());
  }

  public dispose(): void {
    this.disposed = true;
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.clearSimonTimeouts();
    if (this.arcadeFailTimeout !== null) window.clearTimeout(this.arcadeFailTimeout);
    window.cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);

    const dom = this.renderer.domElement;
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('blur', this.clearKeys);
    document.removeEventListener('visibilitychange', this.clearKeys);
    window.removeEventListener('resize', this.handleResize);
    dom.removeEventListener('pointerdown', this.handlePointerDown);
    dom.removeEventListener('pointerleave', this.handlePointerLeave);
    window.removeEventListener('pointermove', this.handlePointerMove);
    window.removeEventListener('pointerup', this.handlePointerUp);
    window.removeEventListener('pointercancel', this.handlePointerUp);
    dom.removeEventListener('wheel', this.handleWheel);
    dom.removeEventListener('contextmenu', this.handleContextMenu);
    dom.removeEventListener('webglcontextlost', this.handleContextLost);
    dom.removeEventListener('webglcontextrestored', this.handleContextRestored);

    this.textures.dispose();
    this.disposables.forEach((d) => d.dispose());
    this.renderer.dispose();
    if (dom.parentNode === this.container) {
      this.container.removeChild(dom);
    }
  }
}
