import * as THREE from 'three';
import type { BiblicalCharacter } from '../data/biblicalCharacters';
import type {
  CommunityId,
  Gender,
  LanguageCode,
  StationConfig,
  TextDirection,
  ThreeFaithsStation,
} from '../types';
import type { ProceduralTextureSet } from './textures';

export const CHOSHEN_COLORS = [
  0xdc2626, // אודם
  0xca8a04, // פטדה
  0x10b981, // ברקת
  0x991b1b, // נופך
  0x1d4ed8, // ספיר
  0xe2e8f0, // יהלום
  0xea580c, // לשם
  0x64748b, // שבו
  0x7e22ce, // אחלמה
  0x06b6d4, // תרשיש
  0x1e293b, // שהם
  0x65a30d, // ישפה
];

export interface HumanRig {
  group: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  head: THREE.Mesh;
  labelSprite?: THREE.Sprite;
}

export interface ProphetRig extends HumanRig {
  auraRing: THREE.Mesh;
  language?: LanguageCode;
}

export interface TempleAssets {
  group: THREE.Group;
  choshenGems: THREE.Mesh[];
  choshenGroup: THREE.Group;
  menorahFlames: THREE.Mesh[];
  menorahLights: THREE.PointLight[];
  sanctuaryGlow: THREE.PointLight;
}

export interface StationVisual {
  group: THREE.Group;
  sculpture: THREE.Group;
  ringMesh: THREE.Mesh;
  extraMeshes: THREE.Object3D[];
}

export interface ThreeFaithsLandmarkVisual {
  stationId: ThreeFaithsStation['id'];
  group: THREE.Group;
  ringMesh: THREE.Mesh;
  emblemGroup: THREE.Group;
  labelSprite: THREE.Sprite;
  facadeSign?: THREE.Mesh;
  extraMeshes: THREE.Object3D[];
}

export interface UnityGateVisual {
  group: THREE.Group;
  pedestalGems: THREE.Mesh[];
  archRing: THREE.Mesh;
  labelSprite: THREE.Sprite;
}

function drawLabelCanvas(
  canvas: HTMLCanvasElement,
  text: string,
  borderHex: string,
  direction: TextDirection,
): void {
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Soft warm parchment architectural style (no heavy dark black bar clutter)
  ctx.fillStyle = 'rgba(255, 252, 244, 0.94)';
  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 4;

  const r = 18;
  ctx.beginPath();
  ctx.moveTo(16 + r, 14);
  ctx.lineTo(canvas.width - 16 - r, 14);
  ctx.quadraticCurveTo(canvas.width - 16, 14, canvas.width - 16, 14 + r);
  ctx.lineTo(canvas.width - 16, canvas.height - 14 - r);
  ctx.quadraticCurveTo(canvas.width - 16, canvas.height - 14, canvas.width - 16 - r, canvas.height - 14);
  ctx.lineTo(16 + r, canvas.height - 14);
  ctx.quadraticCurveTo(16, canvas.height - 14, 16, canvas.height - 14 - r);
  ctx.lineTo(16, 14 + r);
  ctx.quadraticCurveTo(16, 14, 16 + r, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#182235';
  ctx.font = 'bold 28px "Heebo", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = direction;
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 1, canvas.width - 56);
}

export function makeLabelSprite(
  text: string,
  borderHex = '#d4a843',
  scaleW = 7.4,
  direction: TextDirection = 'rtl',
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 560;
  canvas.height = 112;
  drawLabelCanvas(canvas, text, borderHex, direction);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  const sp = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }),
  );
  sp.userData.canvas = canvas;
  sp.userData.borderHex = borderHex;
  sp.scale.set(scaleW, scaleW * (112 / 560), 1);
  return sp;
}

export function updateLabelSprite(
  sprite: THREE.Sprite,
  text: string,
  direction: TextDirection = 'rtl',
  borderHex?: string,
): void {
  const isComic = Boolean(sprite.userData.isComicBubble);
  const canvas = sprite.userData.canvas as HTMLCanvasElement | undefined;
  const mat = sprite.material as THREE.SpriteMaterial;
  if (!canvas || !mat.map) return;
  const color = borderHex ?? (sprite.userData.borderHex as string) ?? '#d4a843';
  if (isComic) {
    drawComicBubbleCanvas(canvas, text, color, direction);
  } else {
    drawLabelCanvas(canvas, text, color, direction);
  }
  mat.map.needsUpdate = true;
}

function drawComicBubbleCanvas(
  canvas: HTMLCanvasElement,
  text: string,
  accentHex: string,
  direction: TextDirection,
): void {
  const ctx = canvas.getContext('2d')!;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const padX = 18;
  const topY = 12;
  const botY = h - 38;
  const r = 30;
  const tailCx = w / 2;

  // Soft ink drop offset for playful comic clarity
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(padX + r, topY);
  ctx.lineTo(w - padX - r, topY);
  ctx.quadraticCurveTo(w - padX, topY, w - padX, topY + r);
  ctx.lineTo(w - padX, botY - r);
  ctx.quadraticCurveTo(w - padX, botY, w - padX - r, botY);
  ctx.lineTo(tailCx + 22, botY);
  ctx.lineTo(tailCx, h - 8);
  ctx.lineTo(tailCx - 22, botY);
  ctx.lineTo(padX + r, botY);
  ctx.quadraticCurveTo(padX, botY, padX, botY - r);
  ctx.lineTo(padX, topY + r);
  ctx.quadraticCurveTo(padX, topY, padX + r, topY);
  ctx.closePath();

  // Outer comic drop shadow
  ctx.save();
  ctx.translate(4, 5);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
  ctx.fill();
  ctx.restore();

  // Crisp ivory bubble fill + bold ink stroke
  ctx.fillStyle = '#fffdf8';
  ctx.fill();
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Inner community color rim along bubble header
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(padX + r + 4, topY + 7);
  ctx.lineTo(w - padX - r - 4, topY + 7);
  ctx.stroke();

  ctx.restore();

  // Crisp dark text centered inside the bubble body
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 31px "Heebo", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = direction;
  ctx.fillText(text, w / 2, (topY + botY) / 2 + 2, w - 76);
}

/**
 * Comic-style speech bubble sprite hidden by default until player approaches the character.
 */
export function makeComicBubbleSprite(
  text: string,
  accentHex = '#d4a843',
  scaleW = 3.35,
  direction: TextDirection = 'rtl',
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 560;
  canvas.height = 156;
  drawComicBubbleCanvas(canvas, text, accentHex, direction);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const sp = new THREE.Sprite(mat);
  sp.userData.canvas = canvas;
  sp.userData.borderHex = accentHex;
  sp.userData.isComicBubble = true;
  sp.userData.baseScaleW = scaleW;
  sp.userData.baseScaleH = scaleW * (156 / 560);
  sp.scale.set(scaleW, scaleW * (156 / 560), 1);
  sp.visible = false;
  return sp;
}

const emblemTextureCache = new Map<string, THREE.CanvasTexture>();

function getClothingEmblemTexture(communityId: CommunityId, accentHex: string): THREE.CanvasTexture {
  const key = `${communityId}_${accentHex}`;
  const existing = emblemTextureCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const cx = 128;
  const cy = 128;

  // Embroidered circular badge background
  ctx.beginPath();
  ctx.arc(cx, cy, 118, 0, Math.PI * 2);
  ctx.fillStyle = '#fffaf0';
  ctx.fill();
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#d4a843';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 98, 0, Math.PI * 2);
  ctx.fillStyle = accentHex;
  ctx.globalAlpha = 0.16;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.lineWidth = 6;
  ctx.strokeStyle = accentHex;
  ctx.stroke();

  ctx.strokeStyle = '#1e293b';
  ctx.fillStyle = '#1e293b';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (communityId === 'judaism') {
    // 7-branch Menorah
    ctx.strokeStyle = '#92670f';
    ctx.fillStyle = '#b78212';
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(cx, 62);
    ctx.lineTo(cx, 184);
    ctx.stroke();
    ctx.fillRect(cx - 42, 180, 84, 14);
    [28, 50, 72].forEach((r) => {
      ctx.beginPath();
      ctx.arc(cx, 116, r, 0, Math.PI, false);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - r, 116);
      ctx.lineTo(cx - r, 72);
      ctx.moveTo(cx + r, 116);
      ctx.lineTo(cx + r, 72);
      ctx.stroke();
    });
  } else if (communityId === 'islam') {
    // Crescent & 5-pointed star
    ctx.fillStyle = '#0f6a6a';
    ctx.beginPath();
    ctx.arc(cx - 10, cy, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2f7f6';
    ctx.beginPath();
    ctx.arc(cx + 12, cy - 4, 46, 0, Math.PI * 2);
    ctx.fill();
    // Star
    ctx.fillStyle = '#c58f1a';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 - Math.PI / 2;
      const rad = i % 2 === 0 ? 22 : 10;
      const sx = cx + 40 + Math.cos(ang) * rad;
      const sy = cy - 16 + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();
  } else if (communityId === 'christianity') {
    // Eastern / Jerusalem Cross
    ctx.fillStyle = '#7b3446';
    ctx.fillRect(cx - 14, 58, 28, 140);
    ctx.fillRect(cx - 56, 98, 112, 26);
    ctx.fillStyle = '#d4a843';
    ctx.fillRect(cx - 18, 56, 36, 10);
    ctx.fillRect(cx - 18, 190, 36, 10);
  } else if (communityId === 'druze') {
    // Public Five-Color striped emblem shield
    const colors = ['#2e8b57', '#c0392b', '#eab308', '#2563eb', '#f8fafc'];
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 78, 0, Math.PI * 2);
    ctx.clip();
    colors.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(cx - 80, cy - 80 + i * 32, 160, 32);
    });
    ctx.restore();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, 78, 0, Math.PI * 2);
    ctx.stroke();
  } else if (communityId === 'bedouin') {
    // Stylized Dallah / Hospitality tent arch
    ctx.strokeStyle = '#9a5b1e';
    ctx.fillStyle = '#c47b33';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(cx - 66, 168);
    ctx.quadraticCurveTo(cx, 62, cx + 66, 168);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fffaf0';
    ctx.beginPath();
    ctx.arc(cx, 146, 18, 0, Math.PI * 2);
    ctx.fill();
  } else if (communityId === 'circassian') {
    // Crossed golden arrows + 12 stars arc
    ctx.strokeStyle = '#1e4e6e';
    ctx.lineWidth = 9;
    [-0.5, 0, 0.5].forEach((rot) => {
      ctx.save();
      ctx.translate(cx, cy + 8);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.moveTo(0, -54);
      ctx.lineTo(0, 54);
      ctx.stroke();
      ctx.restore();
    });
    ctx.fillStyle = '#d4a843';
    for (let i = 0; i < 7; i++) {
      const ang = Math.PI + (i / 6) * Math.PI;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(ang) * 68, cy - 4 + Math.sin(ang) * 64, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Nine-pointed star (Bahá'í)
    ctx.strokeStyle = '#4c51bf';
    ctx.lineWidth = 8;
    for (let t = 0; t < 3; t++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((t * Math.PI * 2) / 9);
      ctx.beginPath();
      for (let k = 0; k < 3; k++) {
        const a = (k * Math.PI * 2) / 3 - Math.PI / 2;
        const px = Math.cos(a) * 68;
        const py = Math.sin(a) * 68;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  emblemTextureCache.set(key, tex);
  return tex;
}

/**
 * Physical embroidered medallion emblem mounted directly onto a character's garment.
 */
export function createClothingEmblemBadge(
  communityId: CommunityId,
  accentHex: string,
  radius = 0.145,
): THREE.Mesh {
  const tex = getClothingEmblemTexture(communityId, accentHex);
  const badge = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 24),
    new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.42,
      metalness: 0.18,
      transparent: true,
    }),
  );
  return badge;
}

/**
 * Dual-language architectural plaque mounted directly on religious buildings:
 * Line 1 = Original source language name of the site.
 * Line 2 = Selected UI language name.
 */
const BUILDING_SOURCE_NAMES: Record<ThreeFaithsStation['id'], string> = {
  temple_mount: 'בית המקדש',
  dome_of_the_rock: 'قبة الصخرة',
  church_of_the_holy_sepulchre: 'Ναός της Αναστάσεως',
  nabi_shuayb_covenant: 'مقام النبي شعيب',
};

const BUILDING_UI_SUBTITLES: Record<ThreeFaithsStation['id'], Record<LanguageCode, string>> = {
  temple_mount: {
    he: 'הר הבית · אבן האחדות',
    ar: 'الهيكل · جبل الموريا',
    en: 'The Temple · Mount Moriah',
  },
  dome_of_the_rock: {
    he: 'כיפת הסלע · כיפת האור',
    ar: 'الحرم الشريف · قبة النور',
    en: 'Dome of the Rock · Dome of Light',
  },
  church_of_the_holy_sepulchre: {
    he: 'כנסיית הקבר · נר התקווה',
    ar: 'كنيسة القيامة · شمعة الرجاء',
    en: 'Holy Sepulchre · Candle of Hope',
  },
  nabi_shuayb_covenant: {
    he: 'מקאם נבי שועייב · אבן הברית',
    ar: 'الديوان · حجر الميثاق',
    en: 'Maqam Nabi Shu’ayb · Covenant',
  },
};

function drawFacadeSignCanvas(
  canvas: HTMLCanvasElement,
  stationId: ThreeFaithsStation['id'],
  language: LanguageCode,
  accentHex: string,
): void {
  const ctx = canvas.getContext('2d')!;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Carved warm Jerusalem limestone plaque background
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#faf3e3');
  grad.addColorStop(1, '#ede1c8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Architectural outer border & thin accent inner frame
  ctx.strokeStyle = '#92670f';
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  // Subtle divider line
  ctx.strokeStyle = 'rgba(146, 103, 15, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(68, h * 0.54);
  ctx.lineTo(w - 68, h * 0.54);
  ctx.stroke();

  // Line 1: Source language title (prominent, authentic script)
  ctx.fillStyle = '#1b2433';
  ctx.font = 'bold 54px "Heebo", "Noto Naskh Arabic", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = stationId === 'church_of_the_holy_sepulchre' ? 'ltr' : 'rtl';
  ctx.fillText(BUILDING_SOURCE_NAMES[stationId], w / 2, h * 0.33, w - 84);

  // Line 2: Selected UI language subtitle
  ctx.fillStyle = '#334155';
  ctx.font = 'bold 34px "Heebo", "Noto Naskh Arabic", Arial, sans-serif';
  ctx.direction = language === 'en' ? 'ltr' : 'rtl';
  ctx.fillText(BUILDING_UI_SUBTITLES[stationId][language], w / 2, h * 0.74, w - 84);
}

export function createBuildingFacadeSign(
  stationId: ThreeFaithsStation['id'],
  accentHex: string,
  width = 4.9,
  height = 1.48,
): THREE.Mesh {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 232;
  drawFacadeSignCanvas(canvas, stationId, 'he', accentHex);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;

  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, 0.14),
    [
      new THREE.MeshStandardMaterial({ color: 0xb89348, roughness: 0.45, metalness: 0.35 }),
      new THREE.MeshStandardMaterial({ color: 0xb89348, roughness: 0.45, metalness: 0.35 }),
      new THREE.MeshStandardMaterial({ color: 0xb89348, roughness: 0.45, metalness: 0.35 }),
      new THREE.MeshStandardMaterial({ color: 0xb89348, roughness: 0.45, metalness: 0.35 }),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0.08 }),
      new THREE.MeshStandardMaterial({ color: 0xd8cdb5, roughness: 0.7 }),
    ],
  );
  mesh.userData.canvas = canvas;
  mesh.userData.stationId = stationId;
  mesh.userData.accentHex = accentHex;
  mesh.userData.signTexture = tex;
  return mesh;
}

export function updateBuildingFacadeSign(
  mesh: THREE.Mesh | undefined,
  language: LanguageCode,
): void {
  if (!mesh) return;
  const canvas = mesh.userData.canvas as HTMLCanvasElement | undefined;
  const stationId = mesh.userData.stationId as ThreeFaithsStation['id'] | undefined;
  const accentHex = (mesh.userData.accentHex as string) ?? '#d4a843';
  const tex = mesh.userData.signTexture as THREE.CanvasTexture | undefined;
  if (!canvas || !stationId || !tex) return;
  drawFacadeSignCanvas(canvas, stationId, language, accentHex);
  tex.needsUpdate = true;
}

export function addContactShadow(
  parent: THREE.Group,
  textures: ProceduralTextureSet,
  radius: number,
  y = 0.03,
  opacity = 0.5,
): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(radius * 2, radius * 2);
  const mat = new THREE.MeshBasicMaterial({
    map: textures.contactShadow,
    transparent: true,
    opacity,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const m = new THREE.Mesh(geo, mat);
  m.rotation.x = -Math.PI / 2;
  m.position.y = y;
  parent.add(m);
  return m;
}

export function createSevenBranchedMenorah(
  goldMat: THREE.Material,
  castShadow: boolean,
  withPointLight = true,
): { group: THREE.Group; flames: THREE.Mesh[]; light: THREE.PointLight | null } {
  const group = new THREE.Group();
  const flames: THREE.Mesh[] = [];

  // Stepped octagonal carved base (3 parts)
  const baseLower = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.9, 0.28, 8), goldMat);
  baseLower.position.y = 0.14;
  baseLower.castShadow = castShadow;
  baseLower.receiveShadow = true;
  group.add(baseLower);

  const baseMid = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.62, 0.26, 8), goldMat);
  baseMid.position.y = 0.4;
  baseMid.castShadow = castShadow;
  group.add(baseMid);

  // Turned central shaft using LatheGeometry
  const lathePts: THREE.Vector2[] = [
    new THREE.Vector2(0.02, 0),
    new THREE.Vector2(0.28, 0),
    new THREE.Vector2(0.18, 0.25),
    new THREE.Vector2(0.14, 0.8),
    new THREE.Vector2(0.24, 1.05),
    new THREE.Vector2(0.13, 1.25),
    new THREE.Vector2(0.12, 1.85),
    new THREE.Vector2(0.22, 2.05),
    new THREE.Vector2(0.11, 2.25),
    new THREE.Vector2(0.11, 2.85),
    new THREE.Vector2(0.19, 3.0),
    new THREE.Vector2(0.09, 3.25),
    new THREE.Vector2(0.02, 3.28),
  ];
  const shaft = new THREE.Mesh(new THREE.LatheGeometry(lathePts, 18), goldMat);
  shaft.position.y = 0.5;
  shaft.castShadow = castShadow;
  group.add(shaft);

  // 3 concentric curved tubular branches with decorative knops
  const branchRadii = [0.62, 1.12, 1.62];
  const branchHeights = [2.15, 1.78, 1.42];
  const flameOuterMat = new THREE.MeshBasicMaterial({
    color: 0xffb703,
    transparent: true,
    opacity: 0.9,
  });
  const flameCoreMat = new THREE.MeshBasicMaterial({ color: 0xfff8dc });

  branchRadii.forEach((rad, i) => {
    const startY = branchHeights[i];
    const pts: THREE.Vector3[] = [];
    const segs = 22;
    for (let s = 0; s <= segs; s++) {
      const a = Math.PI + (s / segs) * Math.PI;
      pts.push(new THREE.Vector3(Math.cos(a) * rad, startY + 1.55 + Math.sin(a) * (rad * 0.72), 0));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.068, 10, false), goldMat);
    tube.castShadow = castShadow;
    group.add(tube);

    // Decorative left & right upper vertical stems reaching unified height
    [-rad, rad].forEach((ox) => {
      const arcTopY = startY + 1.55;
      const targetTopY = 3.75;
      const stemH = Math.max(0.25, targetTopY - arcTopY);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.072, stemH, 10), goldMat);
      stem.position.set(ox, arcTopY + stemH / 2, 0);
      group.add(stem);

      // Decorative knop sphere on each arm
      const knop = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), goldMat);
      knop.scale.set(1, 0.7, 1);
      knop.position.set(ox, arcTopY + stemH * 0.45, 0);
      group.add(knop);

      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.08, 0.18, 12), goldMat);
      cup.position.set(ox, targetTopY + 0.06, 0);
      group.add(cup);

      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.28, 10), flameOuterMat);
      flame.position.set(ox, targetTopY + 0.29, 0);
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), flameCoreMat);
      core.position.y = -0.04;
      flame.add(core);
      group.add(flame);
      flames.push(flame);
    });
  });

  // Center cup & flame
  const centerCup = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.09, 0.2, 12), goldMat);
  centerCup.position.set(0, 3.82, 0);
  group.add(centerCup);
  const centerFlame = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.34, 10), flameOuterMat);
  centerFlame.position.set(0, 4.08, 0);
  const centerCore = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), flameCoreMat);
  centerCore.position.y = -0.05;
  centerFlame.add(centerCore);
  group.add(centerFlame);
  flames.push(centerFlame);

  let light: THREE.PointLight | null = null;
  if (withPointLight) {
    light = new THREE.PointLight(0xffb347, 2.2, 16, 1.8);
    light.position.set(0, 4.1, 0.4);
    group.add(light);
  }

  return { group, flames, light };
}

export function createMountMoriahAndTemple(
  textures: ProceduralTextureSet,
  castShadow: boolean,
): TempleAssets {
  const group = new THREE.Group();
  group.position.set(0, 0, -16);

  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.jerusalemStone,
    bumpMap: textures.jerusalemStoneBump,
    bumpScale: 0.08,
    roughness: 0.82,
    metalness: 0.04,
  });

  const marbleMat = new THREE.MeshStandardMaterial({
    map: textures.plazaMarble,
    roughness: 0.42,
    metalness: 0.06,
  });

  const hillMat = new THREE.MeshStandardMaterial({
    color: 0xb6a182,
    bumpMap: textures.jerusalemStoneBump,
    bumpScale: 0.14,
    roughness: 0.94,
    metalness: 0.0,
  });

  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6b422,
    metalness: 0.92,
    roughness: 0.22,
    clearcoat: 0.4,
    clearcoatRoughness: 0.25,
  });

  const darkWoodMat = new THREE.MeshStandardMaterial({
    map: textures.cedarWood,
    roughness: 0.72,
    metalness: 0.05,
  });

  // Stepped Mount Moriah base (matching getTerrainHeight math)
  const mountLower = new THREE.Mesh(new THREE.CylinderGeometry(20.5, 29.5, 3.2, 32), hillMat);
  mountLower.position.y = 1.6;
  mountLower.receiveShadow = true;
  group.add(mountLower);

  const mountUpper = new THREE.Mesh(new THREE.CylinderGeometry(14.5, 20, 2.2, 28), stoneMat);
  mountUpper.position.y = 4.3;
  mountUpper.receiveShadow = true;
  group.add(mountUpper);

  // Decorative terraced retaining wall ring
  const retainingWall = new THREE.Mesh(new THREE.TorusGeometry(14.6, 0.42, 8, 36), stoneMat);
  retainingWall.rotation.x = Math.PI / 2;
  retainingWall.position.y = 5.45;
  group.add(retainingWall);

  // Broad ascending stone stairs (9 steps)
  for (let s = 0; s < 9; s++) {
    const t = s / 8;
    const step = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.62, 1.4), marbleMat);
    step.position.set(0, 0.31 + s * 0.6, 19.6 - t * 9.8);
    step.receiveShadow = true;
    step.castShadow = castShadow;
    group.add(step);
  }

  // Stairway cheek walls with golden brazier finials
  [-4.75, 4.75].forEach((sx) => {
    const pillarBottom = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.1, 1.2), stoneMat);
    pillarBottom.position.set(sx, 1.05, 19.5);
    pillarBottom.castShadow = castShadow;
    group.add(pillarBottom);
    const brazierBottom = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 12), goldMat);
    brazierBottom.position.set(sx, 2.25, 19.5);
    group.add(brazierBottom);

    const pillarTop = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.4, 1.3), stoneMat);
    pillarTop.position.set(sx, 6.5, 9.8);
    pillarTop.castShadow = castShadow;
    group.add(pillarTop);
    const brazierTop = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 12), goldMat);
    brazierTop.position.set(sx, 7.85, 9.8);
    group.add(brazierTop);
  });

  // Temple upper podium & porch
  const podium = new THREE.Mesh(new THREE.BoxGeometry(20.6, 1.3, 11.4), marbleMat);
  podium.position.set(0, 5.95, -1.6);
  podium.receiveShadow = true;
  podium.castShadow = castShadow;
  group.add(podium);

  // Main sanctuary hall (Heichal)
  const hall = new THREE.Mesh(new THREE.BoxGeometry(14.8, 10.2, 6.8), stoneMat);
  hall.position.set(0, 11.6, -2.0);
  hall.castShadow = castShadow;
  hall.receiveShadow = true;
  group.add(hall);

  // Side flanking buttress wings (referencing Second Temple facade photo)
  [-8.6, 8.6].forEach((wx) => {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(2.6, 8.6, 5.6), stoneMat);
    wing.position.set(wx, 10.8, -2.3);
    wing.castShadow = castShadow;
    wing.receiveShadow = true;
    group.add(wing);

    const wingTrim = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.55, 6.0), goldMat);
    wingTrim.position.set(wx, 15.2, -2.3);
    group.add(wingTrim);
  });

  // Layered golden cornice & roof crown spikes (kalei orev)
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.95, 7.8), goldMat);
  cornice.position.set(0, 16.9, -2.0);
  group.add(cornice);

  const roofParapet = new THREE.Mesh(new THREE.BoxGeometry(15.4, 0.7, 7.2), stoneMat);
  roofParapet.position.set(0, 17.65, -2.0);
  group.add(roofParapet);

  for (let i = -6; i <= 6; i++) {
    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.75, 6), goldMat);
    finial.position.set(i * 1.15, 18.35, 1.55);
    group.add(finial);
  }

  // Ornate cedar doorway framed in stepped stone lintels
  const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(5.8, 7.2, 0.9), marbleMat);
  frameOuter.position.set(0, 10.1, 1.55);
  group.add(frameOuter);

  const doorway = new THREE.Mesh(
    new THREE.BoxGeometry(4.1, 5.9, 0.7),
    new THREE.MeshStandardMaterial({ color: 0x1a1523, roughness: 0.95 }),
  );
  doorway.position.set(0, 9.5, 1.72);
  group.add(doorway);

  // Inner golden sanctuary curtain hint (Parochet)
  const curtain = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 5.2),
    new THREE.MeshStandardMaterial({
      color: 0x1d4e89,
      emissive: 0xb45309,
      emissiveIntensity: 0.25,
      roughness: 0.8,
    }),
  );
  curtain.position.set(0, 9.5, 1.55);
  group.add(curtain);

  // Wooden door leaves slightly ajar
  [-1.95, 1.95].forEach((dx, idx) => {
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(1.1, 5.5, 0.16), darkWoodMat);
    doorLeaf.position.set(dx * 0.78, 9.4, 2.02);
    doorLeaf.rotation.y = idx === 0 ? 0.55 : -0.55;
    group.add(doorLeaf);
  });

  // Two monumental fluted golden pillars (Jachin & Boaz) with carved capitals
  [-4.2, 4.2].forEach((px) => {
    const pBase = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.7, 1.7), marbleMat);
    pBase.position.set(px, 6.9, 2.25);
    group.add(pBase);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.66, 8.2, 20), goldMat);
    shaft.position.set(px, 11.35, 2.25);
    shaft.castShadow = castShadow;
    group.add(shaft);

    // Decorative collar bands
    [8.2, 14.5].forEach((ry) => {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.08, 8, 20), goldMat);
      band.rotation.x = Math.PI / 2;
      band.position.set(px, ry, 2.25);
      group.add(band);
    });

    const capital = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.58, 1.05, 12), goldMat);
    capital.position.set(px, 15.85, 2.25);
    group.add(capital);
  });

  // Floating Hero Choshen Mishpat (12 faceted gemstones in individual gold bezels)
  const choshenGroup = new THREE.Group();
  choshenGroup.position.set(0, 14.0, 2.75);

  const plaqueFrame = new THREE.Mesh(new THREE.BoxGeometry(3.8, 4.5, 0.36), goldMat);
  choshenGroup.add(plaqueFrame);

  const plaqueBack = new THREE.Mesh(
    new THREE.BoxGeometry(3.3, 4.0, 0.42),
    new THREE.MeshStandardMaterial({
      color: 0x3f2e17,
      roughness: 0.65,
      metalness: 0.3,
    }),
  );
  choshenGroup.add(plaqueBack);

  const choshenGems: THREE.Mesh[] = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const c = CHOSHEN_COLORS[row * 3 + col];
      const gx = (col - 1) * 1.0;
      const gy = (1.5 - row) * 0.92;

      const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.06, 8, 12), goldMat);
      bezel.position.set(gx, gy, 0.23);
      choshenGroup.add(bezel);

      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.31, 0),
        new THREE.MeshPhysicalMaterial({
          color: c,
          emissive: c,
          emissiveIntensity: 0.55,
          roughness: 0.14,
          metalness: 0.18,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08,
        }),
      );
      gem.position.set(gx, gy, 0.32);
      choshenGroup.add(gem);
      choshenGems.push(gem);
    }
  }
  group.add(choshenGroup);

  const sanctuaryGlow = new THREE.PointLight(0xffd073, 2.4, 24, 1.5);
  sanctuaryGlow.position.set(0, 12.2, 4.5);
  group.add(sanctuaryGlow);

  // Two monumental golden Menorahs flanking the entrance
  const menorahFlames: THREE.Mesh[] = [];
  const menorahLights: THREE.PointLight[] = [];
  [-7.9, 7.9].forEach((mx) => {
    const m = createSevenBranchedMenorah(goldMat, castShadow, true);
    m.group.position.set(mx, 5.4, 5.4);
    group.add(m.group);
    menorahFlames.push(...m.flames);
    if (m.light) menorahLights.push(m.light);
  });

  const templeLabel = makeLabelSprite('הַר הַמּוֹרִיָּה · חוֹשֶׁן הַשָּׁלוֹם (E)', '#e6b422', 9.2);
  templeLabel.position.set(0, 20.4, 0.8);
  group.add(templeLabel);

  return { group, choshenGems, choshenGroup, menorahFlames, menorahLights, sanctuaryGlow };
}

export function createHighPriestNPC(
  textures: ProceduralTextureSet,
  goldMat: THREE.Material,
  castShadow: boolean,
): THREE.Group {
  const g = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe8bc87, roughness: 0.62 });
  const robeMat = new THREE.MeshStandardMaterial({ color: 0x1d4e89, roughness: 0.58 });
  const linenMat = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.72 });
  const ephodMat = new THREE.MeshStandardMaterial({ map: textures.ephodFabric, roughness: 0.65 });
  const beardMat = new THREE.MeshStandardMaterial({ color: 0xd9d4ca, roughness: 0.85 });

  addContactShadow(g, textures, 0.9, 0.03, 0.45);

  // Full blue robe (Me'il Tekhelet)
  const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.56, 1.85, 20), robeMat);
  robe.position.y = 0.95;
  robe.castShadow = castShadow;
  g.add(robe);

  // Golden bells/pomegranates hem
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 8, 24), goldMat);
  hem.rotation.x = Math.PI / 2;
  hem.position.y = 0.14;
  g.add(hem);

  // Ornate Ephod front panel
  const ephod = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.92, 0.42), ephodMat);
  ephod.position.set(0, 1.42, 0.02);
  g.add(ephod);

  // White linen sleeves & hands
  [-0.46, 0.46].forEach((ax) => {
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.72, 12), linenMat);
    sleeve.position.set(ax, 1.46, 0.06);
    sleeve.rotation.z = ax < 0 ? 0.18 : -0.18;
    g.add(sleeve);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), skinMat);
    hand.position.set(ax * 1.12, 1.1, 0.1);
    g.add(hand);
  });

  // Chest Choshen plate with miniature glowing gems
  const choshen = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.48, 0.08), goldMat);
  choshen.position.set(0, 1.56, 0.28);
  g.add(choshen);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const col = CHOSHEN_COLORS[r * 3 + c];
      const dot = new THREE.Mesh(
        new THREE.BoxGeometry(0.09, 0.07, 0.05),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45 }),
      );
      dot.position.set((c - 1) * 0.12, (1.5 - r) * 0.095 + 1.56, 0.32);
      g.add(dot);
    }
  }

  // Head & venerable beard
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 20), skinMat);
  head.position.y = 2.24;
  head.castShadow = castShadow;
  g.add(head);

  const beard = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.38, 12), beardMat);
  beard.rotation.x = Math.PI;
  beard.position.set(0, 1.98, 0.15);
  g.add(beard);

  // White pleated turban (Mitznefet)
  const turban = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 14), linenMat);
  turban.scale.set(1.12, 0.72, 1.05);
  turban.position.set(0, 2.48, -0.02);
  g.add(turban);

  // Golden forehead plate (Tzitz)
  const tzitz = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.09, 0.06), goldMat);
  tzitz.position.set(0, 2.34, 0.27);
  g.add(tzitz);

  const label = makeLabelSprite('הַכֹּהֵן הַגָּדוֹל', '#38bdf8', 3.6);
  label.position.set(0, 3.25, 0);
  g.add(label);

  return g;
}

export function getGuideBubbleLabel(language: LanguageCode): string {
  if (language === 'ar') return 'المرشد الحكيم';
  if (language === 'en') return 'Peace Guide';
  return 'הַנָּבִיא הַמַּדְרִיךְ';
}

/**
 * Builds the 3D Guide NPC dynamically tailored to the active UI language:
 * - 'he': Prophet Guide (white tekhelet robe, Star of David chest + Menorah back emblem, cream wrap, long white beard)
 * - 'ar': Wise Jerusalem Scholar Guide (ivory-teal robe, emerald-gold sash & turban band, Crescent & Star front + back emblems)
 * - 'en': Interfaith Peace Guide (stone-ivory tunic, burgundy-gold mantle, scholar cap, Cross/olive emblem front + back)
 * Uses a proximity-only comic speech bubble so no static dark bar clutters the scene.
 */
export function createProphetGuideNPC(
  textures: ProceduralTextureSet,
  castShadow: boolean,
  language: LanguageCode = 'he',
): ProphetRig {
  const group = new THREE.Group();
  group.userData.isProphet = true;

  const isAr = language === 'ar';
  const isEn = language === 'en';

  const palette = isAr
    ? {
        lowerColor: 0xf4f1e6,
        upperColor: 0xfaf8f2,
        accentColor: 0x1f8a82,
        accentEmissive: 0x0f5f5a,
        auraColor: 0x2dd4bf,
        bubbleHex: '#2dd4bf',
        badgeCommunity: 'islam' as CommunityId,
        useProphetTex: false,
        beardColor: 0xe6e3dc,
        headWrapColor: 0xf8f6f0,
        mantleColor: 0x175c58,
      }
    : isEn
      ? {
          lowerColor: 0xf0ebe1,
          upperColor: 0xf7f3ec,
          accentColor: 0xb45c72,
          accentEmissive: 0x6e2d3e,
          auraColor: 0xfbbf24,
          bubbleHex: '#f59e0b',
          badgeCommunity: 'christianity' as CommunityId,
          useProphetTex: false,
          beardColor: 0xcabaa5,
          headWrapColor: 0x3b2c35,
          mantleColor: 0x6e2d3e,
        }
      : {
          lowerColor: 0xffffff,
          upperColor: 0xf7f6f1,
          accentColor: 0x38bdf8,
          accentEmissive: 0x0284c7,
          auraColor: 0x7dd3fc,
          bubbleHex: '#38bdf8',
          badgeCommunity: 'judaism' as CommunityId,
          useProphetTex: true,
          beardColor: 0xf8f8f5,
          headWrapColor: 0xf7f6f1,
          mantleColor: 0xf7f6f1,
        };

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6be93, roughness: 0.62 });
  const robeMat = new THREE.MeshStandardMaterial({
    color: palette.lowerColor,
    ...(palette.useProphetTex ? { map: textures.prophetRobe } : {}),
    roughness: 0.78,
    metalness: 0.02,
  });
  const whiteLinenMat = new THREE.MeshStandardMaterial({ color: palette.upperColor, roughness: 0.74 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: palette.accentColor,
    emissive: palette.accentEmissive,
    emissiveIntensity: 0.25,
    roughness: 0.45,
    metalness: 0.14,
  });
  const mantleMat = new THREE.MeshStandardMaterial({ color: palette.mantleColor, roughness: 0.76 });
  const beardMat = new THREE.MeshStandardMaterial({ color: palette.beardColor, roughness: 0.9 });
  const headWrapMat = new THREE.MeshStandardMaterial({ color: palette.headWrapColor, roughness: 0.74 });
  const staffMat = new THREE.MeshStandardMaterial({
    color: 0x7c5332,
    map: textures.cedarWood,
    roughness: 0.76,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe6b422,
    metalness: 0.85,
    roughness: 0.26,
  });
  const sandalMat = new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.8 });

  addContactShadow(group, textures, 0.95, 0.02, 0.42);

  // Soft welcoming ground halo matching the active Guide's community palette
  const auraRing = new THREE.Mesh(
    new THREE.RingGeometry(0.95, 1.18, 36),
    new THREE.MeshBasicMaterial({
      color: palette.auraColor,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    }),
  );
  auraRing.rotation.x = -Math.PI / 2;
  auraRing.position.y = 0.05;
  group.add(auraRing);

  // Articulated legs / sandals peeking gently under the robe
  const makeLeg = (x: number): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.65, 0);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.34), sandalMat);
    foot.position.set(0, -0.58, 0.07);
    pivot.add(foot);
    return pivot;
  };
  const legL = makeLeg(-0.18);
  const legR = makeLeg(0.18);
  group.add(legL, legR);

  // Full flowing robe (lower skirt + upper tunic body)
  const lowerRobe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.39, 0.62, 1.42, 24),
    robeMat,
  );
  lowerRobe.position.y = 0.78;
  lowerRobe.castShadow = castShadow;
  lowerRobe.receiveShadow = true;
  group.add(lowerRobe);

  const upperRobe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.41, 0.78, 20),
    whiteLinenMat,
  );
  upperRobe.position.y = 1.66;
  upperRobe.castShadow = castShadow;
  group.add(upperRobe);

  // Optional flowing outer mantle for Arabic scholar / English Peace Guide
  if (isAr || isEn) {
    const backCape = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.56, 1.25, 16, 1, true, Math.PI * 0.62, Math.PI * 0.76),
      mantleMat,
    );
    backCape.position.set(0, 1.42, -0.02);
    backCape.material.side = THREE.DoubleSide;
    group.add(backCape);
  }

  // Front & back embroidered community emblems on the garment
  if (!isAr && !isEn) {
    // Raised 3D tekhelet Star of David on front chest + Menorah badge on back
    const starGroup = new THREE.Group();
    starGroup.position.set(0, 1.62, 0.39);
    for (const rotZ of [0, Math.PI]) {
      const triPts = [
        new THREE.Vector3(0, 0.22, 0),
        new THREE.Vector3(-0.19, -0.11, 0),
        new THREE.Vector3(0.19, -0.11, 0),
        new THREE.Vector3(0, 0.22, 0),
      ];
      const triCurve = new THREE.CatmullRomCurve3(triPts, false, 'catmullrom', 0.05);
      const tri = new THREE.Mesh(new THREE.TubeGeometry(triCurve, 12, 0.024, 6, false), accentMat);
      tri.rotation.z = rotZ;
      starGroup.add(tri);
    }
    const starCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.05), accentMat);
    starGroup.add(starCore);
    group.add(starGroup);

    const backBadge = createClothingEmblemBadge('judaism', palette.bubbleHex, 0.3);
    backBadge.position.set(0, 1.64, -0.4);
    backBadge.rotation.y = Math.PI;
    group.add(backBadge);
  } else {
    const frontBadge = createClothingEmblemBadge(palette.badgeCommunity, palette.bubbleHex, 0.34);
    frontBadge.position.set(0, 1.66, 0.4);
    group.add(frontBadge);

    const backBadge = createClothingEmblemBadge(palette.badgeCommunity, palette.bubbleHex, 0.32);
    backBadge.position.set(0, 1.66, -0.46);
    backBadge.rotation.y = Math.PI;
    group.add(backBadge);
  }

  // Woven belt/sash & hem band
  const sash = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.045, 8, 24), accentMat);
  sash.rotation.x = Math.PI / 2;
  sash.position.y = 1.24;
  group.add(sash);

  const hemBand = new THREE.Mesh(new THREE.TorusGeometry(0.59, 0.032, 8, 28), accentMat);
  hemBand.rotation.x = Math.PI / 2;
  hemBand.position.y = 0.17;
  group.add(hemBand);

  // Articulated wide sleeves & hands + olive-wood staff with golden finial
  const makeArm = (x: number, withStaff: boolean): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(x, 1.88, 0);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.17, 0.72, 12), whiteLinenMat);
    sleeve.position.y = -0.34;
    sleeve.castShadow = castShadow;
    pivot.add(sleeve);

    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.022, 6, 16), accentMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.66;
    pivot.add(cuff);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), skinMat);
    hand.position.y = -0.74;
    pivot.add(hand);

    if (withStaff) {
      const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.048, 2.35, 10), staffMat);
      staff.position.set(0.08, -0.58, 0.24);
      staff.rotation.x = 0.06;
      staff.castShadow = castShadow;
      pivot.add(staff);

      const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.11), goldMat);
      finial.position.set(0.08, 0.62, 0.31);
      pivot.add(finial);
    }
    return pivot;
  };
  const armL = makeArm(-0.46, false);
  const armR = makeArm(0.46, true);
  group.add(armL, armR);

  // Warm gentle head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.27, 22, 22), skinMat);
  head.position.y = 2.34;
  head.castShadow = castShadow;
  group.add(head);

  // Kind eyes
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
  [-0.09, 0.09].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), eyeMat);
    eye.position.set(ex, 2.36, 0.245);
    group.add(eye);
  });

  // Soft eyebrows
  [-0.09, 0.09].forEach((ex) => {
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.024, 0.03), beardMat);
    brow.position.set(ex, 2.43, 0.245);
    brow.rotation.z = ex < 0 ? 0.1 : -0.1;
    group.add(brow);
  });

  // Distinct beard style per guide persona
  const beardTop = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), beardMat);
  beardTop.scale.set(1.08, 0.68, 0.84);
  beardTop.position.set(0, 2.15, 0.16);
  group.add(beardTop);

  if (!isEn) {
    const beardMid = new THREE.Mesh(
      new THREE.ConeGeometry(isAr ? 0.19 : 0.21, isAr ? 0.44 : 0.62, 14),
      beardMat,
    );
    beardMid.rotation.x = Math.PI;
    beardMid.position.set(0, isAr ? 1.96 : 1.88, 0.22);
    beardMid.castShadow = castShadow;
    group.add(beardMid);

    if (!isAr) {
      const beardTip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 10), beardMat);
      beardTip.rotation.x = Math.PI;
      beardTip.position.set(0, 1.56, 0.28);
      group.add(beardTip);
    }
  }

  // Distinct headwear per guide persona
  const turban = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 14), headWrapMat);
  turban.scale.set(isEn ? 1.04 : 1.12, isAr ? 0.78 : isEn ? 0.62 : 0.72, isEn ? 1.02 : 1.08);
  turban.position.set(0, isEn ? 2.55 : 2.57, -0.02);
  group.add(turban);

  const headBand = new THREE.Mesh(
    new THREE.TorusGeometry(0.295, isAr ? 0.036 : 0.03, 8, 22),
    isEn ? goldMat : accentMat,
  );
  headBand.rotation.x = Math.PI / 2;
  headBand.position.set(0, 2.49, 0);
  group.add(headBand);

  if (!isEn) {
    const drapeBack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.38, isAr ? 0.96 : 0.88, 14),
      headWrapMat,
    );
    drapeBack.position.set(0, 2.14, -0.18);
    group.add(drapeBack);
  }

  const label = makeComicBubbleSprite(
    getGuideBubbleLabel(language),
    palette.bubbleHex,
    3.5,
    language === 'en' ? 'ltr' : 'rtl',
  );
  label.position.set(0, 3.45, 0);
  group.add(label);

  return { group, legL, legR, armL, armR, head, auraRing, labelSprite: label, language };
}

/**
 * Builds an articulated biblical-era 3D character for the 10 historical Temple figures.
 * Supports kings (crowns/diadems/scepters), prophets (mantles/staffs/Jeremiah's yoke),
 * scribes & builders (scrolls/plumb-lines/headwraps), and the High Priest's 9-piece regalia.
 */
export function createBiblicalCharacterNPC(
  char: BiblicalCharacter,
  textures: ProceduralTextureSet,
  castShadow: boolean,
): HumanRig {
  const { visual } = char;
  const group = new THREE.Group();
  group.userData.characterId = char.id;

  const skinMat = new THREE.MeshStandardMaterial({ color: visual.skinHex, roughness: 0.6 });
  const robeMat = new THREE.MeshStandardMaterial({ color: visual.robeHex, roughness: 0.74 });
  const cloakMat = new THREE.MeshStandardMaterial({ color: visual.cloakHex, roughness: 0.68 });
  const sashMat = new THREE.MeshStandardMaterial({ color: visual.sashHex, roughness: 0.48, metalness: 0.12 });
  const linenMat = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.76 });
  const wrapMat = new THREE.MeshStandardMaterial({ color: visual.headwrapHex, roughness: 0.72 });
  const beardMat = new THREE.MeshStandardMaterial({ color: visual.beardHex, roughness: 0.88 });
  const sandalMat = new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.84 });
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x7c5332,
    map: textures.cedarWood,
    roughness: 0.78,
  });
  const parchmentMat = new THREE.MeshStandardMaterial({ color: 0xf6ebd4, roughness: 0.82 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe6b422,
    metalness: 0.85,
    roughness: 0.24,
  });
  const accentColor = new THREE.Color(char.accentHex);

  addContactShadow(group, textures, 0.85, 0.02, 0.4);

  // Subtle welcoming underfoot ring so students recognize talkable biblical characters
  const footRing = new THREE.Mesh(
    new THREE.RingGeometry(0.72, 0.86, 28),
    new THREE.MeshBasicMaterial({
      color: accentColor,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.46,
      depthWrite: false,
    }),
  );
  footRing.rotation.x = -Math.PI / 2;
  footRing.position.y = 0.04;
  group.add(footRing);

  // Articulated sandaled feet peeking under the biblical robe
  const makeLeg = (x: number): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.62, 0);
    const sandal = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.3), sandalMat);
    sandal.position.set(0, -0.56, 0.06);
    pivot.add(sandal);
    return pivot;
  };
  const legL = makeLeg(-0.16);
  const legR = makeLeg(0.16);
  group.add(legL, legR);

  // Full biblical tunic / ketonet (tapered flowing robe)
  const lowerRobe = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.54, 1.32, 18), robeMat);
  lowerRobe.position.y = 0.74;
  lowerRobe.castShadow = castShadow;
  lowerRobe.receiveShadow = true;
  group.add(lowerRobe);

  const upperRobe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.33, 0.37, 0.74, 16),
    visual.headgear === 'high_priest' ? robeMat : robeMat,
  );
  upperRobe.position.y = 1.56;
  upperRobe.castShadow = castShadow;
  group.add(upperRobe);

  // Woven waist sash (Avnet) & decorative lower hem trim
  const sash = new THREE.Mesh(new THREE.TorusGeometry(0.355, 0.048, 8, 22), sashMat);
  sash.rotation.x = Math.PI / 2;
  sash.position.y = 1.18;
  group.add(sash);

  const hemTrim = new THREE.Mesh(
    new THREE.TorusGeometry(0.525, 0.032, 8, 24),
    visual.headgear === 'high_priest' ? goldMat : sashMat,
  );
  hemTrim.rotation.x = Math.PI / 2;
  hemTrim.position.y = 0.14;
  group.add(hemTrim);

  if (visual.headgear === 'high_priest') {
    // Detailed 9-piece High Priest regalia (Me'il Tekhelet, Ephod, 12-stone Choshen, bells & pomegranates)
    const ephodMat = new THREE.MeshStandardMaterial({ map: textures.ephodFabric, roughness: 0.62 });
    const ephod = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.86, 0.4), ephodMat);
    ephod.position.set(0, 1.44, 0.02);
    group.add(ephod);

    // Pomegranates & golden bells alternating around lower hem
    const pomColors = [0x1d4ed8, 0x7e22ce, 0xdc2626, 0xe6b422];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const bead = new THREE.Mesh(
        new THREE.SphereGeometry(0.048, 8, 8),
        i % 2 === 0
          ? goldMat
          : new THREE.MeshStandardMaterial({ color: pomColors[i % pomColors.length], roughness: 0.55 }),
      );
      bead.position.set(Math.cos(a) * 0.54, 0.11, Math.sin(a) * 0.54);
      group.add(bead);
    }

    // 12-stone Choshen breastplate on the heart
    const choshen = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.08), goldMat);
    choshen.position.set(0, 1.54, 0.27);
    group.add(choshen);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 3; c++) {
        const col = CHOSHEN_COLORS[r * 3 + c];
        const gem = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 0.065, 0.045),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45 }),
        );
        gem.position.set((c - 1) * 0.11, (1.5 - r) * 0.088 + 1.54, 0.31);
        group.add(gem);
      }
    }
  } else {
    // Draped biblical cloak / shoulder mantle (Me'il / Aderet)
    const cloakBack = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.24, 0.14), cloakMat);
    cloakBack.position.set(0, 1.28, -0.26);
    cloakBack.rotation.x = 0.08;
    cloakBack.castShadow = castShadow;
    group.add(cloakBack);

    const shoulderWrap = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.085, 8, 20), cloakMat);
    shoulderWrap.rotation.x = Math.PI / 2;
    shoulderWrap.position.y = 1.84;
    group.add(shoulderWrap);
  }

  // Jeremiah's prophetic wooden yoke across the shoulders (documented in the sources)
  if (visual.prop === 'yoke') {
    const yokeBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.48, 10), woodMat);
    yokeBeam.rotation.z = Math.PI / 2;
    yokeBeam.position.set(0, 1.98, 0.04);
    yokeBeam.castShadow = castShadow;
    group.add(yokeBeam);

    [-0.58, 0.58].forEach((yx) => {
      const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.32, 8), woodMat);
      peg.position.set(yx, 1.84, 0.04);
      group.add(peg);
    });
  }

  // Articulated wide biblical sleeves, hands & historical props
  const sleeveMat = visual.headgear === 'high_priest' ? linenMat : robeMat;
  const makeArm = (x: number, isRight: boolean): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(x, 1.78, 0);

    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.155, 0.66, 12), sleeveMat);
    sleeve.position.y = -0.31;
    sleeve.castShadow = castShadow;
    pivot.add(sleeve);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 10), skinMat);
    hand.position.y = -0.68;
    pivot.add(hand);

    if (isRight) {
      if (visual.prop === 'staff' || visual.prop === 'yoke') {
        const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 2.2, 8), woodMat);
        staff.position.set(0.08, -0.52, 0.22);
        staff.rotation.x = 0.08;
        pivot.add(staff);
      } else if (visual.prop === 'scepter') {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 1.35, 10), goldMat);
        rod.position.set(0.04, -0.45, 0.24);
        rod.rotation.x = 0.35;
        pivot.add(rod);
        const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.09), goldMat);
        orb.position.set(0.04, 0.18, 0.45);
        pivot.add(orb);
      } else if (visual.prop === 'scroll') {
        const scrollBody = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.42, 10), parchmentMat);
        scrollBody.rotation.z = Math.PI / 2;
        scrollBody.position.set(-0.04, -0.68, 0.16);
        pivot.add(scrollBody);
        [-0.22, 0.22].forEach((rx) => {
          const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.08, 8), woodMat);
          roller.rotation.z = Math.PI / 2;
          roller.position.set(-0.04 + rx, -0.68, 0.16);
          pivot.add(roller);
        });
      } else if (visual.prop === 'letter') {
        const letter = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.025), parchmentMat);
        letter.position.set(-0.08, -0.62, 0.22);
        letter.rotation.x = -0.35;
        pivot.add(letter);
      } else if (visual.prop === 'plumb') {
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.045, 0.045), woodMat);
        handle.position.set(0, -0.66, 0.18);
        pivot.add(handle);
        const line = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.38, 6), goldMat);
        line.position.set(0.08, -0.86, 0.18);
        pivot.add(line);
        const weight = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.12, 8), goldMat);
        weight.rotation.x = Math.PI;
        weight.position.set(0.08, -1.07, 0.18);
        pivot.add(weight);
      }
    }

    return pivot;
  };
  const armL = makeArm(-0.42, false);
  const armR = makeArm(0.42, true);
  group.add(armL, armR);

  // Head & expressive eyes
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.255, 18, 18), skinMat);
  head.position.y = 2.22;
  head.castShadow = castShadow;
  group.add(head);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
  [-0.085, 0.085].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), eyeMat);
    eye.position.set(ex, 2.24, 0.23);
    group.add(eye);
  });

  // Distinct biblical beard style
  if (visual.beard === 'long_prophet') {
    const beardTop = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), beardMat);
    beardTop.scale.set(1.06, 0.7, 0.85);
    beardTop.position.set(0, 2.04, 0.15);
    group.add(beardTop);
    const beardLong = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.52, 12), beardMat);
    beardLong.rotation.x = Math.PI;
    beardLong.position.set(0, 1.82, 0.2);
    group.add(beardLong);
  } else if (visual.beard === 'royal') {
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.3, 12), beardMat);
    beard.rotation.x = Math.PI;
    beard.position.set(0, 1.98, 0.15);
    group.add(beard);
  } else {
    // Youthful short beard/chin contour (e.g. young King Josiah)
    const chin = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), beardMat);
    chin.scale.set(1.25, 0.6, 0.7);
    chin.position.set(0, 2.03, 0.16);
    group.add(chin);
  }

  // Distinct biblical headgear
  if (visual.headgear === 'crown_gold') {
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.265, 14, 12), beardMat);
    hair.scale.set(1.02, 0.78, 1.02);
    hair.position.set(0, 2.32, -0.04);
    group.add(hair);

    const crownBase = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.25, 0.18, 16), goldMat);
    crownBase.position.y = 2.48;
    group.add(crownBase);

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.16, 6), goldMat);
      spike.position.set(Math.cos(a) * 0.23, 2.63, Math.sin(a) * 0.23);
      group.add(spike);
    }
  } else if (visual.headgear === 'diadem') {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), wrapMat);
    cap.scale.set(1.06, 0.68, 1.04);
    cap.position.set(0, 2.42, -0.02);
    group.add(cap);
    const circlet = new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.032, 8, 22), goldMat);
    circlet.rotation.x = Math.PI / 2;
    circlet.position.y = 2.38;
    group.add(circlet);
    const jewel = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.055),
      new THREE.MeshStandardMaterial({ color: accentColor, emissive: accentColor, emissiveIntensity: 0.45 }),
    );
    jewel.position.set(0, 2.4, 0.28);
    group.add(jewel);
  } else if (visual.headgear === 'high_priest') {
    // White pleated Mitznefet turban + Golden Tzitz forehead plate
    const turban = new THREE.Mesh(new THREE.SphereGeometry(0.31, 18, 14), linenMat);
    turban.scale.set(1.12, 0.72, 1.06);
    turban.position.set(0, 2.46, -0.02);
    group.add(turban);
    const tzitz = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.085, 0.055), goldMat);
    tzitz.position.set(0, 2.32, 0.255);
    group.add(tzitz);
  } else {
    // Traditional biblical headwrap / turban with woven cord (Petil) & back drape
    const turban = new THREE.Mesh(new THREE.SphereGeometry(0.295, 16, 12), wrapMat);
    turban.scale.set(1.08, 0.72, 1.06);
    turban.position.set(0, 2.44, -0.02);
    group.add(turban);
    const cord = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.028, 8, 20), sashMat);
    cord.rotation.x = Math.PI / 2;
    cord.position.y = 2.37;
    group.add(cord);
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.34, 0.72, 12), wrapMat);
    drape.position.set(0, 2.04, -0.17);
    group.add(drape);
  }

  if (visual.scale && visual.scale !== 1) {
    group.scale.setScalar(visual.scale);
  }

  // Embed Temple / Judaism public Menorah emblem medallion on the character's garment
  // (High Priest keeps his detailed 12-stone Choshen breastplate unobstructed on the front)
  if (visual.headgear !== 'high_priest') {
    const frontEmblem = createClothingEmblemBadge('judaism', char.accentHex, 0.13);
    frontEmblem.position.set(0, 1.54, 0.39);
    group.add(frontEmblem);
  }
  const backEmblem = createClothingEmblemBadge('judaism', char.accentHex, 0.14);
  backEmblem.position.set(0, 1.54, -0.395);
  backEmblem.rotation.y = Math.PI;
  group.add(backEmblem);

  // Proximity-only comic speech bubble (hidden until the player approaches)
  const label = makeComicBubbleSprite(char.name, char.accentHex, 3.35, 'rtl');
  label.position.set(0, 3.22, 0);
  group.add(label);

  return { group, legL, legR, armL, armR, head, labelSprite: label };
}

export function createHumanCharacter(
  gender: Gender,
  primaryColor: number,
  textures: ProceduralTextureSet,
  castShadow: boolean,
): HumanRig {
  const group = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xeac08d, roughness: 0.58 });
  const clothMat = new THREE.MeshStandardMaterial({ color: primaryColor, roughness: 0.62 });
  const trouserMat = new THREE.MeshStandardMaterial({
    color: gender === 'female' ? 0x2a3142 : 0x1e293b,
    roughness: 0.75,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: gender === 'female' ? 0x3b2416 : 0x1d1a16,
    roughness: 0.85,
  });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x38281c, roughness: 0.65 });
  const beltMat = new THREE.MeshStandardMaterial({ color: 0xd4a017, metalness: 0.72, roughness: 0.3 });

  addContactShadow(group, textures, 0.7, 0.02, 0.42);

  // Articulated legs pivoted at hip
  const makeLeg = (x: number): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.92, 0);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.105, 0.82, 12), trouserMat);
    leg.position.y = -0.41;
    leg.castShadow = castShadow;
    pivot.add(leg);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.34), shoeMat);
    shoe.position.set(0, -0.84, 0.07);
    pivot.add(shoe);
    return pivot;
  };
  const legL = makeLeg(-0.17);
  const legR = makeLeg(0.17);
  group.add(legL, legR);

  // Tunic / Torso
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(gender === 'female' ? 0.28 : 0.32, gender === 'female' ? 0.36 : 0.28, 0.92, 16),
    clothMat,
  );
  torso.position.y = 1.34;
  torso.castShadow = castShadow;
  group.add(torso);

  // Golden sash belt
  const belt = new THREE.Mesh(
    new THREE.TorusGeometry(gender === 'female' ? 0.29 : 0.3, 0.045, 8, 20),
    beltMat,
  );
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 1.1;
  group.add(belt);

  // Articulated arms pivoted at shoulders
  const makeArm = (x: number): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(x, 1.72, 0);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.08, 0.72, 10), clothMat);
    arm.position.y = -0.34;
    arm.castShadow = castShadow;
    pivot.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), skinMat);
    hand.position.y = -0.74;
    pivot.add(hand);
    return pivot;
  };
  const armL = makeArm(-0.4);
  const armR = makeArm(0.4);
  group.add(armL, armR);

  // Head & hair
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 20, 20), skinMat);
  head.position.y = 2.08;
  head.castShadow = castShadow;
  group.add(head);

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(
      0.275,
      18,
      14,
      0,
      Math.PI * 2,
      0,
      gender === 'female' ? Math.PI * 0.74 : Math.PI * 0.56,
    ),
    hairMat,
  );
  hair.position.set(0, 2.12, -0.03);
  group.add(hair);

  if (gender === 'female') {
    const ponytail = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.42, 10), hairMat);
    ponytail.position.set(0, 1.94, -0.26);
    ponytail.rotation.x = 0.25;
    group.add(ponytail);
  }

  return { group, legL, legR, armL, armR, head };
}

export function createStationPavilion(
  st: StationConfig,
  textures: ProceduralTextureSet,
  castShadow: boolean,
): StationVisual {
  const group = new THREE.Group();
  group.position.set(st.pos.x, 0, st.pos.z);

  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.jerusalemStone,
    bumpMap: textures.jerusalemStoneBump,
    bumpScale: 0.06,
    roughness: 0.8,
  });
  const marbleMat = new THREE.MeshStandardMaterial({
    map: textures.plazaMarble,
    roughness: 0.42,
    metalness: 0.05,
  });
  const accentMat = new THREE.MeshPhysicalMaterial({
    color: st.color,
    emissive: st.color,
    emissiveIntensity: 0.45,
    roughness: 0.22,
    metalness: 0.25,
    clearcoat: 0.8,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd9a72a,
    metalness: 0.88,
    roughness: 0.24,
  });

  // Stepped octagonal podium
  const podLow = new THREE.Mesh(new THREE.CylinderGeometry(6.0, 6.4, 0.28, 8), stoneMat);
  podLow.position.y = 0.14;
  podLow.receiveShadow = true;
  group.add(podLow);

  const podTop = new THREE.Mesh(new THREE.CylinderGeometry(5.1, 5.4, 0.22, 8), marbleMat);
  podTop.position.y = 0.38;
  podTop.receiveShadow = true;
  group.add(podTop);

  // Glowing inlaid energy ring
  const ringMesh = new THREE.Mesh(
    new THREE.TorusGeometry(4.4, 0.12, 10, 40),
    new THREE.MeshStandardMaterial({
      color: st.color,
      emissive: st.color,
      emissiveIntensity: 0.65,
      roughness: 0.3,
    }),
  );
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.52;
  group.add(ringMesh);

  // 4 carved corner columns with capitals & plinths
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const cx = Math.cos(ang) * 4.05;
    const cz = Math.sin(ang) * 4.05;

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.5, 0.85), marbleMat);
    plinth.position.set(cx, 0.72, cz);
    group.add(plinth);

    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.33, 4.3, 14), stoneMat);
    col.position.set(cx, 3.05, cz);
    col.castShadow = castShadow;
    group.add(col);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.28, 0.42, 10), goldMat);
    cap.position.set(cx, 5.38, cz);
    group.add(cap);
  }

  // Stepped canopy roof
  const roofRing = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.9, 0.42, 8), stoneMat);
  roofRing.position.y = 5.75;
  roofRing.castShadow = castShadow;
  group.add(roofRing);

  const roofDome = new THREE.Mesh(
    new THREE.SphereGeometry(4.4, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.46),
    new THREE.MeshStandardMaterial({ color: st.color, roughness: 0.48, metalness: 0.15 }),
  );
  roofDome.position.y = 5.95;
  roofDome.castShadow = castShadow;
  group.add(roofDome);

  const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.45), goldMat);
  finial.position.y = 9.05;
  group.add(finial);

  // Thematic composite central sculpture per station
  const sculpture = new THREE.Group();
  sculpture.position.y = 0.52;
  const extraMeshes: THREE.Object3D[] = [];

  if (st.id === 0) {
    // Upgraded Even HaShtiya monument: living water basin + terraced Jerusalem bedrock + 4 cardinal stones + emerald heart crystal + meridian rings
    const basinOuter = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.35, 0.42, 24), stoneMat);
    basinOuter.position.y = 0.21;
    basinOuter.receiveShadow = true;
    sculpture.add(basinOuter);

    const water = new THREE.Mesh(
      new THREE.CircleGeometry(1.92, 32),
      new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9,
        emissive: 0x0284c7,
        emissiveIntensity: 0.32,
        roughness: 0.06,
        metalness: 0.15,
        clearcoat: 1.0,
      }),
    );
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.44;
    sculpture.add(water);

    // Expanding subtle water ripple rings
    const rippleGroup = new THREE.Group();
    rippleGroup.position.y = 0.46;
    [0.95, 1.38, 1.72].forEach((r) => {
      const rp = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.024, 6, 32),
        new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.55 }),
      );
      rp.rotation.x = Math.PI / 2;
      rippleGroup.add(rp);
    });
    sculpture.add(rippleGroup);

    // Layered bedrock outcrop emerging from the center of the water
    const bedLow = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.38, 0.55, 7), stoneMat);
    bedLow.position.y = 0.65;
    bedLow.rotation.y = 0.4;
    bedLow.castShadow = castShadow;
    sculpture.add(bedLow);

    const bedTop = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 1.02, 0.46, 6), marbleMat);
    bedTop.position.y = 1.08;
    bedTop.rotation.y = -0.35;
    bedTop.castShadow = castShadow;
    sculpture.add(bedTop);

    // 4 cardinal foundation stones converging toward the center
    const cardinalColors = [0x10b981, 0x0ea5e9, 0xf59e0b, 0xa855f7];
    cardinalColors.forEach((cc, i) => {
      const ang = (i * Math.PI) / 2;
      const pill = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.92, 0.28), marbleMat);
      pill.position.set(Math.cos(ang) * 1.62, 0.78, Math.sin(ang) * 1.62);
      pill.lookAt(0, 0.78, 0);
      sculpture.add(pill);

      const capGem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.14),
        new THREE.MeshStandardMaterial({ color: cc, emissive: cc, emissiveIntensity: 0.8 }),
      );
      capGem.position.set(Math.cos(ang) * 1.62, 1.35, Math.sin(ang) * 1.62);
      sculpture.add(capGem);
    });

    // Central floating Even HaShtiya heart stone + counter-rotating meridian rings
    const heartGroup = new THREE.Group();
    heartGroup.position.y = 2.28;
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 0), accentMat);
    heartGroup.add(stone);

    const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.045, 8, 36), goldMat);
    ringA.rotation.x = Math.PI / 2.4;
    heartGroup.add(ringA);

    const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.036, 8, 36), goldMat);
    ringB.rotation.y = Math.PI / 3;
    heartGroup.add(ringB);

    const coreLight = new THREE.PointLight(0x34d399, 1.6, 8.5, 1.8);
    heartGroup.add(coreLight);

    sculpture.add(heartGroup);
    extraMeshes.push(heartGroup, rippleGroup);
  } else if (st.id === 1) {
    // Rotating Choshen stele with 12 miniature glowing stones
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.8, 1.1, 8), marbleMat);
    ped.position.y = 0.55;
    sculpture.add(ped);

    const holder = new THREE.Group();
    holder.position.y = 2.25;
    holder.add(new THREE.Mesh(new THREE.BoxGeometry(1.65, 2.0, 0.18), goldMat));
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 3; c++) {
        const col = CHOSHEN_COLORS[r * 3 + c];
        const gem = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.16),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.65 }),
        );
        gem.position.set((c - 1) * 0.44, (1.5 - r) * 0.41, 0.16);
        holder.add(gem);
      }
    }
    sculpture.add(holder);
    extraMeshes.push(holder);
  } else if (st.id === 2) {
    // Balance fulcrum & swinging stone beam with turquoise orb
    const fulcrum = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.55, 8), marbleMat);
    fulcrum.position.y = 0.77;
    sculpture.add(fulcrum);

    const beamGroup = new THREE.Group();
    beamGroup.position.y = 1.6;
    const beam = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 0.52), goldMat);
    beamGroup.add(beam);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.45, 18, 18), accentMat);
    orb.position.set(0, 0.55, 0);
    beamGroup.add(orb);
    sculpture.add(beamGroup);
    extraMeshes.push(beamGroup);
  } else {
    // Miniature Menorah & purple harmonic halo ring
    const m = createSevenBranchedMenorah(goldMat, false, false);
    m.group.scale.setScalar(0.55);
    sculpture.add(m.group);

    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.08, 12, 36), accentMat);
    halo.position.y = 1.85;
    sculpture.add(halo);
    extraMeshes.push(halo);
  }

  group.add(sculpture);

  const label = makeLabelSprite(`${st.id + 1}. ${st.name} (E)`, st.hex, 7.2);
  label.position.y = 9.95;
  group.add(label);

  return { group, sculpture, ringMesh, extraMeshes };
}

export function createEnvironmentFoliage(
  castShadow: boolean,
): {
  group: THREE.Group;
  disposables: Array<{ dispose: () => void }>;
  colliders: Array<{ x: number; z: number; r: number }>;
} {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const colliders: Array<{ x: number; z: number; r: number }> = [];

  // Instanced Mediterranean Cypress trees around outer hillside (48 trees)
  const cypressCount = 48;
  const trunkGeo = new THREE.CylinderGeometry(0.24, 0.34, 2.2, 8);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.92 });
  const cypressGeo = new THREE.ConeGeometry(1.25, 5.8, 9);
  const cypressMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.86 });

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, cypressCount);
  const crowns = new THREE.InstancedMesh(cypressGeo, cypressMat, cypressCount);
  trunks.castShadow = castShadow;
  crowns.castShadow = castShadow;

  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const greens = [0x2f5a33, 0x3b6a3b, 0x456b38, 0x2a4f2f];

  for (let i = 0; i < cypressCount; i++) {
    const angle = (i / cypressCount) * Math.PI * 2 + (i % 3) * 0.08;
    const radius = 54 + (i % 5) * 7.5;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const s = 0.82 + ((i * 37) % 100) / 220;

    dummy.position.set(x, 1.1 * s, z);
    dummy.scale.set(s, s, s);
    dummy.rotation.y = i * 1.1;
    dummy.updateMatrix();
    trunks.setMatrixAt(i, dummy.matrix);

    dummy.position.set(x, 4.6 * s, z);
    dummy.scale.set(s * 0.95, s * 1.05, s * 0.95);
    dummy.updateMatrix();
    crowns.setMatrixAt(i, dummy.matrix);
    color.setHex(greens[i % greens.length]);
    crowns.setColorAt(i, color);
    colliders.push({ x, z, r: 0.65 * s + 0.45 });
  }
  trunks.computeBoundingSphere();
  crowns.computeBoundingSphere();
  group.add(trunks, crowns);

  // Scattered Judean limestone boulders (instanced, 36 rocks)
  const rockCount = 36;
  const rockGeo = new THREE.DodecahedronGeometry(0.9, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92 });
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
  const rockTones = [0xc2b29a, 0xb29f84, 0xd0c2ab];

  for (let i = 0; i < rockCount; i++) {
    const angle = (i / rockCount) * Math.PI * 2 + 0.14;
    const radius = 46 + ((i * 19) % 20);
    const sx = 0.7 + ((i * 13) % 10) * 0.14;
    const sy = 0.4 + ((i * 7) % 10) * 0.08;
    const sz = 0.65 + ((i * 23) % 10) * 0.12;
    const rx = Math.cos(angle) * radius;
    const rz = Math.sin(angle) * radius;
    dummy.position.set(rx, sy * 0.45, rz);
    dummy.scale.set(sx, sy, sz);
    dummy.rotation.set(i * 0.4, i * 1.3, i * 0.2);
    dummy.updateMatrix();
    rocks.setMatrixAt(i, dummy.matrix);
    color.setHex(rockTones[i % rockTones.length]);
    rocks.setColorAt(i, color);
    colliders.push({ x: rx, z: rz, r: Math.max(sx, sz) * 0.92 + 0.42 });
  }
  rocks.computeBoundingSphere();
  group.add(rocks);

  disposables.push(trunkGeo, trunkMat, cypressGeo, cypressMat, rockGeo, rockMat);
  return { group, disposables, colliders };
}

export function createAtmosphericParticles(textures: ProceduralTextureSet): {
  points: THREE.Points;
  baseY: Float32Array;
  speeds: Float32Array;
} {
  const count = 180;
  const positions = new Float32Array(count * 3);
  const baseY = new Float32Array(count);
  const speeds = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const isIncense = i < 70;
    const x = isIncense ? (Math.random() - 0.5) * 20 : (Math.random() - 0.5) * 78;
    const z = isIncense ? -14 + (Math.random() - 0.5) * 14 : (Math.random() - 0.5) * 78;
    const y = isIncense ? 5.5 + Math.random() * 14 : 1.5 + Math.random() * 18;
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    baseY[i] = y;
    speeds[i] = isIncense ? 0.65 + Math.random() * 0.55 : 0.22 + Math.random() * 0.25;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.55,
    map: textures.particleGlow,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: 0xfde68a,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  return { points, baseY, speeds };
}

export function createThreeFaithsLandmark(
  station: ThreeFaithsStation,
  textures: ProceduralTextureSet,
  castShadow: boolean,
): ThreeFaithsLandmarkVisual {
  const group = new THREE.Group();
  const [sx, sy, sz] = station.coordinates3D;
  group.position.set(sx, sy, sz);
  group.userData.threeFaithsStationId = station.id;

  // Face each of the 4 cardinal sanctuaries inward toward the central Hall of Communities (0,0,0)
  const facingYaw =
    station.id === 'temple_mount'
      ? 0 // North (0,0,-30) faces South (+Z)
      : station.id === 'dome_of_the_rock'
        ? Math.PI / 2 // West (-30,0,0) faces East (+X)
        : station.id === 'church_of_the_holy_sepulchre'
          ? -Math.PI / 2 // East (30,0,0) faces West (-X)
          : Math.PI; // South (0,0,30) faces North (-Z)
  group.rotation.y = facingYaw;

  const accentColor = new THREE.Color(station.accentColorHex);

  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.jerusalemStone,
    bumpMap: textures.jerusalemStoneBump,
    bumpScale: 0.07,
    roughness: 0.84,
    metalness: 0.03,
  });
  const marbleMat = new THREE.MeshStandardMaterial({
    map: textures.plazaMarble,
    roughness: 0.42,
    metalness: 0.06,
  });
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6b422,
    metalness: 0.92,
    roughness: 0.2,
    clearcoat: 0.45,
  });
  const accentMat = new THREE.MeshPhysicalMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 0.48,
    roughness: 0.18,
    metalness: 0.35,
    clearcoat: 0.85,
  });

  addContactShadow(group, textures, 8.6, 0.02, 0.48);

  // Grounded stepped octagonal podium
  const podLow = new THREE.Mesh(new THREE.CylinderGeometry(7.0, 7.6, 0.34, 8), stoneMat);
  podLow.position.y = 0.17;
  podLow.receiveShadow = true;
  group.add(podLow);

  const podTop = new THREE.Mesh(new THREE.CylinderGeometry(6.1, 6.45, 0.28, 8), marbleMat);
  podTop.position.y = 0.48;
  podTop.receiveShadow = true;
  group.add(podTop);

  // Glowing tradition perimeter ring
  const ringMesh = new THREE.Mesh(
    new THREE.TorusGeometry(5.55, 0.13, 10, 48),
    new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.65,
      roughness: 0.26,
      metalness: 0.35,
    }),
  );
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.65;
  group.add(ringMesh);

  const emblemGroup = new THREE.Group();
  const extraMeshes: THREE.Object3D[] = [];
  let labelHeight = 13.4;

  if (station.id === 'temple_mount') {
    // 1. The Temple (Mount Moriah) — Jerusalem stone facade, twin Jachin & Boaz golden columns, 12-stone Choshen & Stone of Unity
    const cedarMat = new THREE.MeshStandardMaterial({
      map: textures.cedarWood,
      roughness: 0.72,
      metalness: 0.05,
    });

    const hall = new THREE.Mesh(new THREE.BoxGeometry(8.2, 6.8, 4.4), stoneMat);
    hall.position.set(0, 4.02, -1.6);
    hall.castShadow = castShadow;
    hall.receiveShadow = true;
    group.add(hall);

    [-4.8, 4.8].forEach((wx) => {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(1.55, 5.6, 3.6), stoneMat);
      wing.position.set(wx, 3.42, -1.8);
      wing.castShadow = castShadow;
      group.add(wing);

      const wingCap = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.36, 3.85), goldMat);
      wingCap.position.set(wx, 6.38, -1.8);
      group.add(wingCap);
    });

    const cornice = new THREE.Mesh(new THREE.BoxGeometry(8.9, 0.62, 5.0), goldMat);
    cornice.position.set(0, 7.65, -1.6);
    group.add(cornice);

    const parapet = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.52, 4.6), stoneMat);
    parapet.position.set(0, 8.2, -1.6);
    group.add(parapet);

    for (let i = -3; i <= 3; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.52, 6), goldMat);
      spike.position.set(i * 1.15, 8.72, 0.65);
      group.add(spike);
    }

    // Ornate doorway & twin fluted golden columns
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(3.4, 4.5, 0.55), marbleMat);
    doorFrame.position.set(0, 2.86, 0.65);
    group.add(doorFrame);

    const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(2.3, 3.8, 0.4), cedarMat);
    doorPanel.position.set(0, 2.52, 0.78);
    group.add(doorPanel);

    [-2.55, 2.55].forEach((px) => {
      const colBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.45, 1.1), marbleMat);
      colBase.position.set(px, 0.85, 1.35);
      group.add(colBase);

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 5.6, 16), goldMat);
      shaft.position.set(px, 3.85, 1.35);
      shaft.castShadow = castShadow;
      group.add(shaft);

      const capital = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.38, 0.62, 12), goldMat);
      capital.position.set(px, 6.92, 1.35);
      group.add(capital);
    });

    // 12-stone Hoshen breastplate plaque mounted on facade
    const choshenPlaque = new THREE.Group();
    choshenPlaque.position.set(0, 6.1, 0.92);
    choshenPlaque.add(new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.45, 0.22), goldMat));
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 3; c++) {
        const col = CHOSHEN_COLORS[r * 3 + c];
        const gem = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.18, 0),
          new THREE.MeshPhysicalMaterial({
            color: col,
            emissive: col,
            emissiveIntensity: 0.6,
            roughness: 0.14,
            clearcoat: 1.0,
          }),
        );
        gem.position.set((c - 1) * 0.54, (1.5 - r) * 0.5, 0.18);
        choshenPlaque.add(gem);
      }
    }
    group.add(choshenPlaque);
    extraMeshes.push(choshenPlaque);

    // Forecourt pedestal holding the floating Stone of Unity
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.05, 1.05, 8), marbleMat);
    ped.position.set(0, 1.14, 3.2);
    group.add(ped);

    emblemGroup.position.set(0, 2.55, 3.2);
    const unityStone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 0), accentMat);
    emblemGroup.add(unityStone);
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.045, 8, 32), goldMat);
    orbit.rotation.x = Math.PI / 2.6;
    emblemGroup.add(orbit);
    group.add(emblemGroup);

    labelHeight = 11.2;
  } else if (station.id === 'dome_of_the_rock') {
    // 2. Dome of the Rock — Octagonal turquoise & marble pavilion, patterned drum, radiant golden dome & Dome of Light lantern
    const tealTileMat = new THREE.MeshStandardMaterial({
      color: 0x1f6e78,
      roughness: 0.34,
      metalness: 0.18,
    });
    const deepCobaltMat = new THREE.MeshStandardMaterial({
      color: 0x164e63,
      roughness: 0.42,
      metalness: 0.12,
    });

    // Lower marble octagonal wall + upper turquoise tiled octagonal body
    const octLower = new THREE.Mesh(new THREE.CylinderGeometry(5.1, 5.25, 2.1, 8), marbleMat);
    octLower.position.y = 1.67;
    octLower.castShadow = castShadow;
    octLower.receiveShadow = true;
    group.add(octLower);

    const octUpper = new THREE.Mesh(new THREE.CylinderGeometry(5.0, 5.1, 2.35, 8), tealTileMat);
    octUpper.position.y = 3.88;
    octUpper.castShadow = castShadow;
    group.add(octUpper);

    // Golden calligraphy frieze band
    const friezeBand = new THREE.Mesh(new THREE.CylinderGeometry(5.12, 5.12, 0.38, 8), goldMat);
    friezeBand.position.y = 5.18;
    group.add(friezeBand);

    // 8 corner pilasters around the octagon
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.36, 4.75, 0.36), marbleMat);
      pilaster.position.set(Math.cos(ang) * 4.95, 3.0, Math.sin(ang) * 4.95);
      pilaster.rotation.y = -ang;
      group.add(pilaster);
    }

    // Front arched porch framing the entrance
    [-1.4, 1.4].forEach((px) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 3.1, 12), marbleMat);
      col.position.set(px, 2.18, 5.15);
      col.castShadow = castShadow;
      group.add(col);
    });
    const porchArch = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.48, 1.1), goldMat);
    porchArch.position.set(0, 3.88, 5.05);
    group.add(porchArch);

    // Cylindrical mosaic drum beneath the golden dome
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(3.35, 3.45, 2.35, 24), deepCobaltMat);
    drum.position.y = 6.52;
    drum.castShadow = castShadow;
    group.add(drum);

    const drumCollar = new THREE.Mesh(new THREE.TorusGeometry(3.42, 0.14, 10, 36), goldMat);
    drumCollar.rotation.x = Math.PI / 2;
    drumCollar.position.y = 7.68;
    group.add(drumCollar);

    // Gleaming golden hemispherical dome
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(3.42, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.56),
      goldMat,
    );
    dome.position.y = 7.55;
    dome.castShadow = castShadow;
    group.add(dome);

    // Golden finial spire with crescent ring at apex
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.12, 1.65, 10), goldMat);
    spire.position.y = 11.75;
    group.add(spire);
    const apexOrb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), goldMat);
    apexOrb.position.y = 11.35;
    group.add(apexOrb);
    const crescent = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.055, 8, 24, Math.PI * 1.45),
      goldMat,
    );
    crescent.position.y = 12.68;
    crescent.rotation.z = 0.65;
    group.add(crescent);

    // Floating Dome of Light geometric emblem in front porch
    emblemGroup.position.set(0, 2.35, 5.15);
    const lightCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), accentMat);
    emblemGroup.add(lightCore);
    const geoRingA = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.04, 8, 8), goldMat);
    emblemGroup.add(geoRingA);
    const geoRingB = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.04, 8, 8), goldMat);
    geoRingB.rotation.y = Math.PI / 2;
    emblemGroup.add(geoRingB);
    group.add(emblemGroup);
    extraMeshes.push(geoRingA, geoRingB);

    labelHeight = 14.3;
  } else if (station.id === 'church_of_the_holy_sepulchre') {
    // 3. Church of the Holy Sepulchre — Arched Jerusalem limestone rotunda, burgundy-bronze dome with open oculus, Candle of Hope altar
    const domeRoofMat = new THREE.MeshPhysicalMaterial({
      color: 0x5c3641,
      metalness: 0.45,
      roughness: 0.36,
      clearcoat: 0.25,
    });
    const alabasterMat = new THREE.MeshStandardMaterial({
      color: 0xf6efe4,
      emissive: 0xfde68a,
      emissiveIntensity: 0.14,
      roughness: 0.38,
    });

    // Main circular limestone rotunda drum
    const rotundaBase = new THREE.Mesh(new THREE.CylinderGeometry(4.65, 4.85, 4.4, 24), stoneMat);
    rotundaBase.position.y = 2.82;
    rotundaBase.castShadow = castShadow;
    rotundaBase.receiveShadow = true;
    group.add(rotundaBase);

    // Encircling colonnade of 10 carved marble columns
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 4.1, 12), marbleMat);
      col.position.set(Math.cos(ang) * 4.95, 2.68, Math.sin(ang) * 4.95);
      col.castShadow = castShadow;
      group.add(col);
    }

    // Upper clerestory drum & golden cornice ring
    const corniceRing = new THREE.Mesh(new THREE.TorusGeometry(4.85, 0.18, 10, 36), marbleMat);
    corniceRing.rotation.x = Math.PI / 2;
    corniceRing.position.y = 5.05;
    group.add(corniceRing);

    const clerestory = new THREE.Mesh(new THREE.CylinderGeometry(3.85, 4.05, 1.85, 24), stoneMat);
    clerestory.position.y = 6.02;
    clerestory.castShadow = castShadow;
    group.add(clerestory);

    // Rotunda dome with open golden oculus ring at summit
    const rotundaDome = new THREE.Mesh(
      new THREE.SphereGeometry(3.9, 28, 16, 0, Math.PI * 2, 0.24, Math.PI * 0.42),
      domeRoofMat,
    );
    rotundaDome.position.y = 6.85;
    rotundaDome.castShadow = castShadow;
    group.add(rotundaDome);

    const oculusRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.12, 10, 28), goldMat);
    oculusRing.rotation.x = Math.PI / 2;
    oculusRing.position.y = 10.55;
    group.add(oculusRing);

    // Subtle arched entrance portico
    const porticoLeft = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.8, 1.0), marbleMat);
    porticoLeft.position.set(-1.55, 2.52, 4.9);
    group.add(porticoLeft);
    const porticoRight = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.8, 1.0), marbleMat);
    porticoRight.position.set(1.55, 2.52, 4.9);
    group.add(porticoRight);
    const porticoLintel = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.55, 1.15), marbleMat);
    porticoLintel.position.set(0, 4.55, 4.9);
    group.add(porticoLintel);

    // Forecourt alabaster altar holding the warm Candle of Hope
    const altar = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.84, 1.05, 12), alabasterMat);
    altar.position.set(0, 1.14, 4.95);
    group.add(altar);

    emblemGroup.position.set(0, 2.05, 4.95);
    const candleBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.24, 0.82, 16),
      alabasterMat,
    );
    emblemGroup.add(candleBody);

    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.18, 0.52, 12),
      new THREE.MeshBasicMaterial({ color: 0xffd166 }),
    );
    flame.position.y = 0.7;
    emblemGroup.add(flame);

    const flameHalo = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.035, 8, 28), accentMat);
    flameHalo.position.y = 0.65;
    emblemGroup.add(flameHalo);
    group.add(emblemGroup);
    extraMeshes.push(flame, flameHalo);

    labelHeight = 12.2;
  } else {
    // 4. Maqam Nabi Shu'ayb (Druze — Galilee) — White-limestone diwan courtyard, sage-emerald ribbed dome, olive planters & Stone of Covenant
    const sageDomeMat = new THREE.MeshPhysicalMaterial({
      color: 0x3f6a4d,
      metalness: 0.28,
      roughness: 0.34,
      clearcoat: 0.35,
    });
    const whiteWashMat = new THREE.MeshStandardMaterial({
      color: 0xf4f1e8,
      roughness: 0.72,
      metalness: 0.02,
    });
    const oliveLeafMat = new THREE.MeshStandardMaterial({
      color: 0x5c7a52,
      roughness: 0.85,
    });
    const woodMat = new THREE.MeshStandardMaterial({
      map: textures.cedarWood,
      roughness: 0.76,
    });

    // Main rectangular Galilean limestone pavilion
    const hall = new THREE.Mesh(new THREE.BoxGeometry(7.8, 4.8, 5.4), whiteWashMat);
    hall.position.set(0, 3.02, -1.0);
    hall.castShadow = castShadow;
    hall.receiveShadow = true;
    group.add(hall);

    // Upper stepped limestone parapet
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.52, 5.8), stoneMat);
    parapet.position.set(0, 5.64, -1.0);
    group.add(parapet);

    // Welcoming front arched diwan veranda (4 columns + lintel)
    [-3.1, -1.1, 1.1, 3.1].forEach((cx) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 3.8, 12), marbleMat);
      col.position.set(cx, 2.52, 2.65);
      col.castShadow = castShadow;
      group.add(col);
    });
    const verandaBeam = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.56, 1.45), stoneMat);
    verandaBeam.position.set(0, 4.65, 2.45);
    group.add(verandaBeam);

    // Welcoming cedar archway door
    const archDoor = new THREE.Mesh(new THREE.BoxGeometry(2.0, 3.4, 0.3), woodMat);
    archDoor.position.set(0, 2.32, 1.72);
    group.add(archDoor);

    // Cylindrical drum + emerald-sage dome
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.7, 1.45, 20), whiteWashMat);
    drum.position.set(0, 6.55, -1.0);
    drum.castShadow = castShadow;
    group.add(drum);

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(2.58, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.54),
      sageDomeMat,
    );
    dome.position.set(0, 7.22, -1.0);
    dome.castShadow = castShadow;
    group.add(dome);

    // Finial at apex of dome
    const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.11, 1.15, 10), goldMat);
    finial.position.set(0, 10.32, -1.0);
    group.add(finial);
    const finialOrb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), goldMat);
    finialOrb.position.set(0, 10.02, -1.0);
    group.add(finialOrb);

    // Two Galilean olive-tree stone planters flanking the courtyard veranda
    [-4.35, 4.35].forEach((ox) => {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.48, 0.72, 10), stoneMat);
      pot.position.set(ox, 0.96, 3.15);
      group.add(pot);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 1.1, 8), woodMat);
      trunk.position.set(ox, 1.78, 3.15);
      group.add(trunk);
      const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(0.78, 1), oliveLeafMat);
      canopy.position.set(ox, 2.65, 3.15);
      canopy.scale.set(1.1, 0.85, 1.1);
      group.add(canopy);
    });

    // Forecourt pedestal holding the floating Stone of Covenant
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.92, 1.0, 8), marbleMat);
    ped.position.set(0, 1.12, 4.25);
    group.add(ped);

    emblemGroup.position.set(0, 2.42, 4.25);
    const covenantStone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.56, 0), accentMat);
    emblemGroup.add(covenantStone);
    const covenantRing = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.045, 8, 32), goldMat);
    covenantRing.rotation.x = Math.PI / 2.8;
    emblemGroup.add(covenantRing);
    group.add(emblemGroup);
    extraMeshes.push(covenantRing);

    labelHeight = 12.1;
  }

  // Dual-language carved stone plaque mounted directly on each building's front facade
  // (Line 1: original source language, Line 2: selected UI language)
  let facadeSign: THREE.Mesh;
  if (station.id === 'temple_mount') {
    facadeSign = createBuildingFacadeSign(station.id, station.accentColorHex, 5.2, 1.48);
    facadeSign.position.set(0, 5.98, 0.72);
  } else if (station.id === 'dome_of_the_rock') {
    facadeSign = createBuildingFacadeSign(station.id, station.accentColorHex, 4.9, 1.42);
    facadeSign.position.set(0, 4.55, 5.45);
  } else if (station.id === 'church_of_the_holy_sepulchre') {
    facadeSign = createBuildingFacadeSign(station.id, station.accentColorHex, 5.1, 1.42);
    facadeSign.position.set(0, 4.88, 5.38);
  } else {
    facadeSign = createBuildingFacadeSign(station.id, station.accentColorHex, 5.0, 1.42);
    facadeSign.position.set(0, 4.68, 3.26);
  }
  group.add(facadeSign);

  // Hide floating roof label sprite so the mounted dual-language facade plaque stays crisp & uncluttered
  const labelSprite = makeComicBubbleSprite(
    `${station.order}. ${station.title.he}`,
    station.accentColorHex,
    6.4,
    'rtl',
  );
  labelSprite.position.set(0, labelHeight, 0);
  labelSprite.visible = false;
  group.add(labelSprite);

  return {
    stationId: station.id,
    group,
    ringMesh,
    emblemGroup,
    labelSprite,
    facadeSign,
    extraMeshes,
  };
}

export function createUnityGateMonument(
  textures: ProceduralTextureSet,
  castShadow: boolean,
): UnityGateVisual {
  const group = new THREE.Group();
  group.position.set(0, 0, -2.0);
  group.userData.isUnityGate = true;

  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.jerusalemStone,
    bumpMap: textures.jerusalemStoneBump,
    bumpScale: 0.05,
    roughness: 0.78,
  });
  const marbleMat = new THREE.MeshStandardMaterial({
    map: textures.plazaMarble,
    roughness: 0.4,
    metalness: 0.06,
  });
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6b422,
    metalness: 0.9,
    roughness: 0.2,
    clearcoat: 0.45,
  });

  addContactShadow(group, textures, 5.4, 0.02, 0.42);

  // Circular marble dais
  const dais = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, 0.36, 32), marbleMat);
  dais.position.y = 0.18;
  dais.receiveShadow = true;
  group.add(dais);

  // Twin carved stone gateway pillars
  [-2.6, 2.6].forEach((px) => {
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 1.1), marbleMat);
    base.position.set(px, 0.64, 0);
    group.add(base);

    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 4.8, 16), stoneMat);
    pillar.position.set(px, 3.28, 0);
    pillar.castShadow = castShadow;
    group.add(pillar);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.36, 1.0), goldMat);
    cap.position.set(px, 5.82, 0);
    group.add(cap);
  });

  // Semicircular golden unity arch bridging the two pillars
  const archRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.6, 0.22, 12, 36, Math.PI),
    goldMat,
  );
  archRing.position.set(0, 5.85, 0);
  group.add(archRing);

  // 4 Unity Key Pedestals (Gold, Teal, Burgundy, Emerald-Sage) representing the 4 sacred stations
  const keyColors = [0xd4a843, 0x2e8b8b, 0x8c4a5a, 0x4e7a5b];
  const pedestalGems: THREE.Mesh[] = [];

  keyColors.forEach((hex, idx) => {
    const xOffset = (idx - 1.5) * 1.18;
    const zOffset = idx === 1 || idx === 2 ? 1.58 : 1.16;

    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 1.05, 8), marbleMat);
    ped.position.set(xOffset, 0.88, zOffset);
    group.add(ped);

    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.25, 0),
      new THREE.MeshPhysicalMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.14,
        roughness: 0.2,
        metalness: 0.3,
        clearcoat: 0.9,
        transparent: true,
        opacity: 0.38,
      }),
    );
    gem.position.set(xOffset, 1.78, zOffset);
    group.add(gem);
    pedestalGems.push(gem);
  });

  const labelSprite = makeLabelSprite('שער האחדות המשותף (E)', '#f59e0b', 7.8, 'rtl');
  labelSprite.position.set(0, 9.4, 0);
  group.add(labelSprite);

  return { group, pedestalGems, archRing, labelSprite };
}

