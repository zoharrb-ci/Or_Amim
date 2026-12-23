import * as THREE from 'three';
import {
  FABRIC_OF_LIGHT_STONES,
  HALL_COMMUNITIES,
} from '../data/communitiesAndCharacters';
import {
  HALL_REP_PLACEMENTS,
  type HallRepPlacement,
  type SanctuaryNpcPlacement,
} from '../data/newContent';
import type {
  HistoricalFigure18,
  HistoricalHeadwear,
  HistoricalProp,
} from '../data/historicalFigures18';
import type {
  CommunityId,
  LanguageCode,
  TextDirection,
  VirtueStation,
} from '../types';
import {
  createClothingEmblemBadge,
  makeComicBubbleSprite,
  makeLabelSprite,
  updateLabelSprite,
} from './models';
import type { ProceduralTextureSet } from './textures';

export interface HallOfCommunitiesVisual {
  group: THREE.Group;
  domeRings: THREE.Mesh[]; // 4 concentric virtue rings integrated inside the dome
  keyGems: THREE.Mesh[]; // 4 sanctuary key gems around the central Fabric of Light table
  stoneOrbs: THREE.Mesh[]; // 12 Fabric of Light stones on the central table
  hallRepNodes: Array<{
    communityId: CommunityId;
    group: THREE.Group;
    armL: THREE.Group;
    armR: THREE.Group;
    labelSprite: THREE.Sprite;
  }>;
  timelineBand: THREE.Mesh; // Kept as parchment scroll mesh alias for clean disposal/updates
  timelineScrollGroup: THREE.Group;
  timelineScrollMesh: THREE.Mesh;
  timelineScrollBubble: THREE.Sprite;
  tableLabelSprite: THREE.Sprite;
  columnColliders: Array<{ x: number; z: number; r: number }>;
  hallLabelSprite: THREE.Sprite;
}

export interface VirtueStationVisual {
  station: VirtueStation;
  group: THREE.Group;
  crystal: THREE.Group;
  ringMesh: THREE.Mesh;
  labelSprite: THREE.Sprite;
}

export interface SanctuaryNpcVisual {
  placement: SanctuaryNpcPlacement;
  group: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  baseYaw: number;
  labelSprite: THREE.Sprite;
  /** True for respectful non-figurative light beacons (e.g., Prophet Muhammad). */
  isSymbolicBeacon?: boolean;
  beaconRing?: THREE.Object3D;
}

function drawTimelineParchmentTexture(
  canvas: HTMLCanvasElement,
  language: LanguageCode,
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = canvas.width;
  const H = canvas.height;
  const isRtl = language !== 'en';

  // Rich warm aged parchment background
  const bg = ctx.createLinearGradient(0, 0, W, 0);
  bg.addColorStop(0, '#e3cea1');
  bg.addColorStop(0.08, '#f5ebd3');
  bg.addColorStop(0.5, '#fbf4e4');
  bg.addColorStop(0.92, '#f5ebd3');
  bg.addColorStop(1, '#e3cea1');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle parchment shading top & bottom edges
  const vShade = ctx.createLinearGradient(0, 0, 0, H);
  vShade.addColorStop(0, 'rgba(120, 82, 34, 0.22)');
  vShade.addColorStop(0.12, 'rgba(120, 82, 34, 0.0)');
  vShade.addColorStop(0.88, 'rgba(120, 82, 34, 0.0)');
  vShade.addColorStop(1, 'rgba(120, 82, 34, 0.25)');
  ctx.fillStyle = vShade;
  ctx.fillRect(0, 0, W, H);

  // Double decorative antique ink & gold border
  ctx.strokeStyle = '#b4832b';
  ctx.lineWidth = 8;
  ctx.strokeRect(18, 18, W - 36, H - 36);
  ctx.strokeStyle = 'rgba(72, 48, 22, 0.42)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(32, 32, W - 64, H - 64);

  // Parchment header title
  ctx.direction = isRtl ? 'rtl' : 'ltr';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#3b2410';
  ctx.font = 'bold 54px "Frank Ruhl Libre", "Heebo", Georgia, serif';
  const heading =
    language === 'ar'
      ? 'لفافة الخط الزمني · قاعة الطوائف (ق.م ← م)'
      : language === 'en'
        ? 'Timeline Scroll · Hall of Communities (BCE → CE)'
        : 'גלילת ציר הזמן · היכל העדות (לפנה״ס ← לספירה)';
  ctx.fillText(heading, W / 2, 118);

  // Horizontal ink timeline spine
  const axisY = 395;
  ctx.strokeStyle = '#7c5323';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(96, axisY);
  ctx.lineTo(W - 96, axisY);
  ctx.stroke();

  // Arrowheads on spine ends
  const arrowDir = isRtl ? -1 : 1;
  const endX = isRtl ? 96 : W - 96;
  ctx.fillStyle = '#7c5323';
  ctx.beginPath();
  ctx.moveTo(endX, axisY);
  ctx.lineTo(endX - arrowDir * 30, axisY - 22);
  ctx.lineTo(endX - arrowDir * 30, axisY + 22);
  ctx.closePath();
  ctx.fill();

  const marks =
    language === 'ar'
      ? [
          { label: '~1800 ق.م', sub: 'بداية اليهودية', color: '#b7831e', above: true },
          { label: '~1000 ق.م', sub: 'الهيكل 1', color: '#b7831e', above: false },
          { label: '516 ق.م', sub: 'الهيكل 2', color: '#b7831e', above: true },
          { label: '335 م', sub: 'القيامة', color: '#8c4a5a', above: false },
          { label: '691 م', sub: 'قبة الصخرة', color: '#217575', above: true },
          { label: 'القرن 11', sub: 'الدروز', color: '#3f6e4e', above: false },
          { label: '1844 م', sub: 'البهائية', color: '#5c58a6', above: true },
          { label: '1878 م', sub: 'كفر كما', color: '#316a99', above: false },
          { label: '1880s', sub: 'النبي شعيب', color: '#3f6e4e', above: true },
          { label: '1967 م', sub: 'الأماكن المقدسة', color: '#b7831e', above: false },
        ]
      : language === 'en'
        ? [
            { label: '~1800 BCE', sub: 'Judaism Begins', color: '#b7831e', above: true },
            { label: '~1000 BCE', sub: 'Temple I', color: '#b7831e', above: false },
            { label: '516 BCE', sub: 'Temple II', color: '#b7831e', above: true },
            { label: '335 CE', sub: 'Sepulchre', color: '#8c4a5a', above: false },
            { label: '691 CE', sub: 'Dome of Rock', color: '#217575', above: true },
            { label: '11th c.', sub: 'Druze Tawhid', color: '#3f6e4e', above: false },
            { label: '1844 CE', sub: "Bahá'í", color: '#5c58a6', above: true },
            { label: '1878 CE', sub: 'Kfar Kama', color: '#316a99', above: false },
            { label: '1880s', sub: "Nabi Shu'ayb", color: '#3f6e4e', above: true },
            { label: '1967 CE', sub: 'Open Jerusalem', color: '#b7831e', above: false },
          ]
        : [
            { label: '~1800 לפנה״ס', sub: 'ראשית היהדות', color: '#b7831e', above: true },
            { label: '~1000 לפנה״ס', sub: 'בית ראשון', color: '#b7831e', above: false },
            { label: '516 לפנה״ס', sub: 'בית שני', color: '#b7831e', above: true },
            { label: '335 לספירה', sub: 'כנסיית הקבר', color: '#8c4a5a', above: false },
            { label: '691 לספירה', sub: 'כיפת הסלע', color: '#217575', above: true },
            { label: 'מאה 11', sub: 'העדה הדרוזית', color: '#3f6e4e', above: false },
            { label: '1844', sub: 'בהאים', color: '#5c58a6', above: true },
            { label: '1878', sub: 'כפר כמא', color: '#316a99', above: false },
            { label: 'שנות ה־80', sub: 'נבי שועייב', color: '#3f6e4e', above: true },
            { label: '1967', sub: 'שחרור ירושלים', color: '#b7831e', above: false },
          ];

  const usableStart = 152;
  const usableEnd = W - 152;
  const step = (usableEnd - usableStart) / (marks.length - 1);

  marks.forEach((m, i) => {
    const x = isRtl ? usableEnd - i * step : usableStart + i * step;

    // Vertical stem from spine to badge
    ctx.strokeStyle = m.color;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x, axisY);
    ctx.lineTo(x, m.above ? axisY - 82 : axisY + 82);
    ctx.stroke();

    // Node circle on timeline spine
    ctx.fillStyle = '#fbf4e4';
    ctx.beginPath();
    ctx.arc(x, axisY, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = m.color;
    ctx.beginPath();
    ctx.arc(x, axisY, 15, 0, Math.PI * 2);
    ctx.fill();

    // Bold date + subtitle
    const labelY = m.above ? axisY - 144 : axisY + 124;
    const subY = m.above ? axisY - 102 : axisY + 168;

    ctx.fillStyle = m.color;
    ctx.font = 'bold 29px "Heebo", Arial, sans-serif';
    ctx.fillText(m.label, x, labelY);

    ctx.fillStyle = '#26180c';
    ctx.font = 'bold 27px "Heebo", Arial, sans-serif';
    ctx.fillText(m.sub, x, subY);
  });

  // Bottom hint line
  ctx.fillStyle = '#6b4d2a';
  ctx.font = '600 30px "Heebo", Arial, sans-serif';
  const footer =
    language === 'ar'
      ? 'اضغط E أو انقر لفتح لفافة الخط الزمني الكاملة'
      : language === 'en'
        ? 'Press E or click to unroll the full interactive timeline scroll'
        : 'לחצו E או הקליקו לפתיחת גלילת הקלף האופקית המלאה';
  ctx.fillText(footer, W / 2, H - 58);
}

function createTimelineTexture(language: LanguageCode = 'he'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 768;
  drawTimelineParchmentTexture(canvas, language);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function getTimelineBubbleLabel(language: LanguageCode): string {
  if (language === 'ar') return 'لفافة الخط الزمني (E)';
  if (language === 'en') return 'Timeline Scroll (E)';
  return 'גלילת קלף · ציר הזמן (E)';
}

function buildCommunityEmblem(
  communityId: CommunityId,
  accentHex: string,
  goldMat: THREE.Material,
): THREE.Group {
  const g = new THREE.Group();
  const color = new THREE.Color(accentHex);
  const accentMat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.55,
    metalness: 0.35,
    roughness: 0.28,
  });

  // Medallion backing disc
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.62, 0.14, 24),
    new THREE.MeshStandardMaterial({
      color: 0x132033,
      roughness: 0.55,
      metalness: 0.2,
    }),
  );
  disc.rotation.x = Math.PI / 2;
  g.add(disc);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.055, 8, 28), goldMat);
  g.add(rim);

  if (communityId === 'judaism') {
    // Stylized 7-branch Menorah silhouette
    const stem = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.68, 0.08), goldMat);
    stem.position.set(0, -0.02, 0.1);
    g.add(stem);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.08, 0.08), goldMat);
    base.position.set(0, -0.34, 0.1);
    g.add(base);
    [0.18, 0.3, 0.42].forEach((r) => {
      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.032, 6, 16, Math.PI),
        goldMat,
      );
      arc.rotation.z = Math.PI;
      arc.position.set(0, 0.28, 0.1);
      g.add(arc);
    });
  } else if (communityId === 'islam') {
    // Stylized Crescent & Star
    const outer = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.07, 8, 20, Math.PI * 1.45),
      accentMat,
    );
    outer.rotation.z = Math.PI * 0.32;
    outer.position.set(-0.04, 0, 0.1);
    g.add(outer);
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), goldMat);
    star.position.set(0.18, 0.12, 0.12);
    g.add(star);
  } else if (communityId === 'christianity') {
    // Simple Cross emblem
    const v = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.66, 0.08), accentMat);
    v.position.set(0, 0, 0.1);
    g.add(v);
    const h = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.08), accentMat);
    h.position.set(0, 0.1, 0.1);
    g.add(h);
  } else if (communityId === 'druze') {
    // Public Five-Color striped shield / banner (green, red, yellow, blue, white)
    const bands = [0x2e8b57, 0xc0392b, 0xf1c40f, 0x2563eb, 0xf8fafc];
    bands.forEach((hex, idx) => {
      const band = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.1, 0.08),
        new THREE.MeshStandardMaterial({
          color: hex,
          emissive: hex,
          emissiveIntensity: 0.25,
          roughness: 0.4,
        }),
      );
      band.position.set(0, 0.22 - idx * 0.11, 0.1);
      g.add(band);
    });
  } else if (communityId === 'bedouin') {
    // Stylized Dallah / hospitality arch
    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.06, 8, 20, Math.PI),
      accentMat,
    );
    arch.position.set(0, -0.05, 0.1);
    g.add(arch);
    const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), goldMat);
    diamond.position.set(0, -0.06, 0.12);
    g.add(diamond);
  } else if (communityId === 'circassian') {
    // 12-star ring emblem + crossed golden arrows
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.025, 6, 24), goldMat);
    innerRing.position.set(0, 0, 0.1);
    g.add(innerRing);
    for (let i = 0; i < 3; i++) {
      const arr = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.045, 0.06), goldMat);
      arr.position.set(0, 0, 0.12);
      arr.rotation.z = (i - 1) * 0.55;
      g.add(arr);
    }
  } else {
    // Nine-pointed star (Bahá'í)
    for (let i = 0; i < 3; i++) {
      const tri = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.34, 3), accentMat);
      tri.position.set(0, 0, 0.11);
      tri.rotation.z = (i * Math.PI * 2) / 9;
      g.add(tri);
    }
  }

  return g;
}

function buildDignifiedNPC(params: {
  communityId: CommunityId;
  accentHex: string;
  robeColor: number;
  accentColor: number;
  skinTone: number;
  headwear: HistoricalHeadwear;
  prop: HistoricalProp;
  castShadow: boolean;
}): { group: THREE.Group; armL: THREE.Group; armR: THREE.Group } {
  const { communityId, accentHex, robeColor, accentColor, skinTone, headwear, prop, castShadow } = params;
  const group = new THREE.Group();

  const robeMat = new THREE.MeshStandardMaterial({ color: robeColor, roughness: 0.78 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    roughness: 0.48,
    metalness: 0.12,
  });
  const skinMat = new THREE.MeshStandardMaterial({ color: skinTone, roughness: 0.7 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });

  // Ground contact disc
  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.58, 18),
    new THREE.MeshBasicMaterial({
      color: 0x090d16,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    }),
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.02;
  group.add(shadowDisc);

  // Flowing lower robe
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.46, 1.05, 14), robeMat);
  skirt.position.y = 0.54;
  skirt.castShadow = castShadow;
  group.add(skirt);

  // Torso tunic
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.33, 0.72, 14), robeMat);
  torso.position.y = 1.32;
  torso.castShadow = castShadow;
  group.add(torso);

  // Woven sash & accent stole
  const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.335, 0.34, 0.14, 14), accentMat);
  sash.position.y = 1.02;
  group.add(sash);

  const shawl = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.075, 8, 18), accentMat);
  shawl.rotation.x = Math.PI / 2;
  shawl.position.y = 1.62;
  group.add(shawl);

  // Embroidered community emblem badge mounted on front chest AND back cloak
  const frontBadge = createClothingEmblemBadge(communityId, accentHex, 0.14);
  frontBadge.position.set(0, 1.38, 0.345);
  group.add(frontBadge);

  const backBadge = createClothingEmblemBadge(communityId, accentHex, 0.145);
  backBadge.position.set(0, 1.38, -0.345);
  backBadge.rotation.y = Math.PI;
  group.add(backBadge);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 14, 12), skinMat);
  head.position.y = 1.92;
  head.castShadow = castShadow;
  group.add(head);

  // Eyes (subtle warm expression)
  [-0.075, 0.075].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), darkMat);
    eye.position.set(ex, 1.94, 0.2);
    group.add(eye);
  });

  // Respectful traditional headwear
  if (headwear === 'turban') {
    const turb = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.095, 10, 18), accentMat);
    turb.rotation.x = Math.PI / 2;
    turb.position.y = 2.08;
    group.add(turb);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), robeMat);
    cap.position.y = 2.1;
    group.add(cap);
  } else if (headwear === 'white_kufiya') {
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.65 });
    const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.09, 10, 18), whiteMat);
    wrap.rotation.x = Math.PI / 2;
    wrap.position.y = 2.07;
    group.add(wrap);
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.34, 12), whiteMat);
    drape.position.set(0, 1.95, -0.05);
    group.add(drape);
  } else if (headwear === 'mitre') {
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.34, 12), robeMat);
    crown.position.y = 2.18;
    group.add(crown);
    const trim = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.028, 8, 18), accentMat);
    trim.rotation.x = Math.PI / 2;
    trim.position.y = 2.08;
    group.add(trim);
  } else if (headwear === 'hood') {
    const hood = new THREE.Mesh(
      new THREE.SphereGeometry(0.255, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.62),
      robeMat,
    );
    hood.position.set(0, 1.96, -0.04);
    hood.rotation.x = -0.25;
    group.add(hood);
  } else if (headwear === 'armenian_hood') {
    // Iconic pointed conical Armenian cowl (veghar) echoing Mount Ararat
    const cowlBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.29, 0.34, 12),
      robeMat,
    );
    cowlBase.position.set(0, 2.02, -0.04);
    cowlBase.castShadow = castShadow;
    group.add(cowlBase);
    const araratCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.26, 0.56, 12),
      robeMat,
    );
    araratCone.position.set(0, 2.42, -0.07);
    araratCone.rotation.x = -0.14;
    araratCone.castShadow = castShadow;
    group.add(araratCone);
    const trimBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.245, 0.022, 8, 18),
      accentMat,
    );
    trimBand.rotation.x = Math.PI / 2;
    trimBand.position.set(0, 2.06, -0.02);
    group.add(trimBand);
    const backVeil = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.58, 0.05),
      robeMat,
    );
    backVeil.position.set(0, 1.72, -0.26);
    backVeil.rotation.x = 0.08;
    group.add(backVeil);
  } else if (headwear === 'tallit_cap') {
    // Crisp white skullcap paired with draped prayer shawl (tallit) bands
    const whiteCloth = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.6 });
    const kippah = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
      whiteCloth,
    );
    kippah.position.set(0, 2.08, -0.02);
    group.add(kippah);
    const tallitDrape = new THREE.Mesh(
      new THREE.CylinderGeometry(0.315, 0.355, 0.52, 16, 1, true),
      whiteCloth,
    );
    tallitDrape.position.set(0, 1.46, 0);
    tallitDrape.scale.set(1.06, 1, 0.96);
    group.add(tallitDrape);
    [-0.18, 0.18].forEach((sx) => {
      const frontBand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.62, 0.04), whiteCloth);
      frontBand.position.set(sx, 1.32, 0.325);
      group.add(frontBand);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.06, 0.045), stripeMat);
      stripe.position.set(sx, 1.12, 0.326);
      group.add(stripe);
    });
  } else if (headwear === 'kufi_cap') {
    // Fitted crisp white rounded kufi cap
    const kufiMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.65 });
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.205, 0.215, 0.14, 16),
      kufiMat,
    );
    cap.position.y = 2.1;
    group.add(cap);
    const domeTop = new THREE.Mesh(
      new THREE.SphereGeometry(0.205, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.5),
      kufiMat,
    );
    domeTop.position.y = 2.16;
    domeTop.scale.set(1, 0.48, 1);
    group.add(domeTop);
  } else if (headwear === 'headwrap') {
    // Simple woven scholar cloth headwrap
    const wrapMat = new THREE.MeshStandardMaterial({ color: robeColor, roughness: 0.78 });
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.065, 10, 18), wrapMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = 2.08;
    group.add(band);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), accentMat);
    crown.position.set(0, 2.09, -0.02);
    crown.scale.set(1, 0.72, 1.05);
    group.add(crown);
  } else {
    const scarf = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 12), accentMat);
    scarf.position.set(0, 1.95, -0.04);
    scarf.scale.set(1.02, 1.0, 1.08);
    group.add(scarf);
  }

  // Articulated arms
  const armGeo = new THREE.CylinderGeometry(0.085, 0.075, 0.58, 10);
  const armL = new THREE.Group();
  armL.position.set(-0.36, 1.56, 0);
  const armLMesh = new THREE.Mesh(armGeo, robeMat);
  armLMesh.position.y = -0.24;
  armL.add(armLMesh);
  const handL = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), skinMat);
  handL.position.y = -0.54;
  armL.add(handL);
  group.add(armL);

  const armR = new THREE.Group();
  armR.position.set(0.36, 1.56, 0);
  const armRMesh = new THREE.Mesh(armGeo, robeMat);
  armRMesh.position.y = -0.24;
  armR.add(armRMesh);
  const handR = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), skinMat);
  handR.position.y = -0.54;
  armR.add(handR);
  group.add(armR);

  // Cultural props
  if (prop === 'staff') {
    const staff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.038, 2.2, 8),
      new THREE.MeshStandardMaterial({ color: 0x6c4c2f, roughness: 0.78 }),
    );
    staff.position.set(0.04, -0.1, 0.14);
    armR.add(staff);
  } else if (prop === 'lantern') {
    const lan = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.09, 0.28, 6),
      new THREE.MeshStandardMaterial({
        color: 0xfde68a,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.15,
      }),
    );
    lan.position.set(0, -0.66, 0.18);
    armR.add(lan);
  } else if (prop === 'scroll') {
    const scr = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 0.36, 10),
      new THREE.MeshStandardMaterial({ color: 0xf5ebd2, roughness: 0.75 }),
    );
    scr.rotation.z = Math.PI / 2;
    scr.position.set(0, -0.52, 0.16);
    armL.add(scr);
  } else if (prop === 'tray') {
    const tray = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.22, 0.04, 16),
      new THREE.MeshStandardMaterial({ color: 0xd4a843, metalness: 0.8, roughness: 0.26 }),
    );
    tray.position.set(0, -0.52, 0.22);
    armR.add(tray);
  } else if (prop === 'tablets') {
    // Dual rounded-top stone Tablets of the Covenant held respectfully in front
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.72 });
    const trimGold = new THREE.MeshStandardMaterial({ color: 0xd4a843, metalness: 0.65, roughness: 0.35 });
    const holder = new THREE.Group();
    [-0.1, 0.1].forEach((tx) => {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.34, 0.045), stoneMat);
      slab.position.set(tx, 0, 0);
      holder.add(slab);
      const archTop = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.085, 0.045, 12),
        stoneMat,
      );
      archTop.rotation.x = Math.PI / 2;
      archTop.position.set(tx, 0.17, 0);
      holder.add(archTop);
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.018, 0.052), trimGold);
      line.position.set(tx, 0.06, 0);
      holder.add(line);
      const line2 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.018, 0.052), trimGold);
      line2.position.set(tx, -0.02, 0);
      holder.add(line2);
    });
    holder.position.set(0.18, -0.34, 0.24);
    holder.rotation.x = -0.18;
    armL.add(holder);
  } else if (prop === 'book') {
    // Bound leather/parchment scholarly volume with gold spine band
    const coverMat = new THREE.MeshStandardMaterial({ color: 0x4c2f24, roughness: 0.78 });
    const pageMat = new THREE.MeshStandardMaterial({ color: 0xf6eedb, roughness: 0.85 });
    const spineMat = new THREE.MeshStandardMaterial({ color: 0xd4a843, metalness: 0.7, roughness: 0.32 });
    const book = new THREE.Group();
    const pages = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.065), pageMat);
    book.add(pages);
    const cover = new THREE.Mesh(new THREE.BoxGeometry(0.235, 0.32, 0.08), coverMat);
    cover.position.set(-0.01, 0, -0.002);
    book.add(cover);
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.324, 0.086), spineMat);
    spine.position.set(-0.115, 0, 0);
    book.add(spine);
    book.position.set(0.06, -0.44, 0.2);
    book.rotation.set(-0.28, 0.32, 0);
    armL.add(book);
  } else if (prop === 'candle') {
    // White taper candle with warm glowing amber flame
    const wax = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.042, 0.28, 10),
      new THREE.MeshStandardMaterial({ color: 0xf8f4ec, roughness: 0.65 }),
    );
    wax.position.set(0, -0.42, 0.18);
    armR.add(wax);
    const holder = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.065, 0.04, 12),
      new THREE.MeshStandardMaterial({ color: 0xd4a843, metalness: 0.82, roughness: 0.26 }),
    );
    holder.position.set(0, -0.56, 0.18);
    armR.add(holder);
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.032, 0.11, 8),
      new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.7,
      }),
    );
    flame.position.set(0, -0.23, 0.18);
    armR.add(flame);
  } else if (prop === 'cross_staff') {
    // Tall pastoral wooden staff topped with a subtle gilded cross finial
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x6c4c2f, roughness: 0.78 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4a843, metalness: 0.84, roughness: 0.24 });
    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.036, 2.28, 8), woodMat);
    staff.position.set(0.04, -0.04, 0.14);
    armR.add(staff);
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.28, 0.032), goldMat);
    vBar.position.set(0.04, 1.18, 0.14);
    armR.add(vBar);
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.032, 0.032), goldMat);
    hBar.position.set(0.04, 1.22, 0.14);
    armR.add(hBar);
  }

  return { group, armL, armR };
}

/**
 * Respectful non-figurative symbolic light & crescent beacon
 * used strictly where religious tradition avoids depicting a human likeness (e.g., Prophet Muhammad).
 * Contains ZERO human face, body, or portrait geometry.
 */
export function buildSymbolicLightBeacon(
  accentHex: string,
  castShadow: boolean,
): { group: THREE.Group; beaconRing: THREE.Object3D } {
  const group = new THREE.Group();
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6b422,
    metalness: 0.88,
    roughness: 0.22,
    clearcoat: 0.45,
  });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xe8dfd0, roughness: 0.72 });
  const tealMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentHex),
    roughness: 0.35,
    metalness: 0.2,
  });

  // Ground shadow disc
  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.75, 20),
    new THREE.MeshBasicMaterial({
      color: 0x090d16,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    }),
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.02;
  group.add(shadowDisc);

  // Octagonal marble plinth
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 0.36, 8), stoneMat);
  base.position.y = 0.18;
  base.castShadow = castShadow;
  base.receiveShadow = true;
  group.add(base);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 0.22, 8), tealMat);
  collar.position.y = 0.47;
  group.add(collar);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 10, 24), goldMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.58;
  group.add(rim);

  // Warm soft vertical light column (non-figurative)
  const glowBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.32, 1.85, 20, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  glowBeam.position.y = 1.5;
  group.add(glowBeam);

  // Glowing golden orb core + subtle orbiting crescent ring
  const beaconRing = new THREE.Group();
  beaconRing.position.y = 1.82;

  const orb = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 20, 16),
    new THREE.MeshStandardMaterial({
      color: 0xfef9c3,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.45,
      roughness: 0.15,
    }),
  );
  beaconRing.add(orb);

  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.032, 10, 32), goldMat);
  halo.rotation.x = Math.PI / 2.8;
  beaconRing.add(halo);

  // Stylized crescent arc floating atop the halo
  const crescentOuter = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.042, 10, 24, Math.PI * 1.42),
    goldMat,
  );
  crescentOuter.position.set(0, 0.54, 0);
  crescentOuter.rotation.z = Math.PI * 0.3;
  beaconRing.add(crescentOuter);

  group.add(beaconRing);

  return { group, beaconRing };
}

/**
 * Builds the Grand Domed Hall of Communities ("היכל העדות") at (0, 0, 0)
 * containing: 7 open non-hierarchical arches, 7 community emblems, 7 live representatives,
 * BCE->CE timeline ring, 12-stone Fabric of Light central table, and 4 concentric dome rings
 * serving as the Unity Gate directly overhead.
 */
export function createHallOfCommunitiesPavilion(
  textures: ProceduralTextureSet,
  castShadow: boolean,
): HallOfCommunitiesVisual {
  const group = new THREE.Group();
  group.position.set(0, 0, 0);
  group.userData.isHallOfCommunities = true;

  const stoneMat = new THREE.MeshStandardMaterial({
    map: textures.jerusalemStone,
    bumpMap: textures.jerusalemStoneBump,
    bumpScale: 0.05,
    roughness: 0.76,
    metalness: 0.03,
  });
  const marbleMat = new THREE.MeshStandardMaterial({
    map: textures.plazaMarble,
    roughness: 0.38,
    metalness: 0.06,
  });
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6b422,
    metalness: 0.9,
    roughness: 0.2,
    clearcoat: 0.45,
  });

  // Stepped circular marble plinth (D ~ 16m)
  const baseOuter = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 8.7, 0.22, 48), stoneMat);
  baseOuter.position.y = 0.11;
  baseOuter.receiveShadow = true;
  group.add(baseOuter);

  const baseInner = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 7.8, 0.18, 48), marbleMat);
  baseInner.position.y = 0.31;
  baseInner.receiveShadow = true;
  group.add(baseInner);

  // Subtle compass inlay ring on floor
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(5.3, 0.06, 8, 56), goldMat);
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = 0.41;
  group.add(floorRing);

  // 7 equal arches & 14 slender stone columns forming an open walk-through rotunda
  const columnColliders: Array<{ x: number; z: number; r: number }> = [];
  const archRadius = 7.0;
  const colHeight = 6.2;

  for (let i = 0; i < 7; i++) {
    const centerAng = (i / 7) * Math.PI * 2 - Math.PI / 2;
    const halfSpan = 0.34; // Leaves a wide open archway between adjacent arches
    const leftAng = centerAng - halfSpan;
    const rightAng = centerAng + halfSpan;

    [leftAng, rightAng].forEach((ang) => {
      const cx = Math.cos(ang) * archRadius;
      const cz = Math.sin(ang) * archRadius;

      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.54, 0.52, 12), marbleMat);
      plinth.position.set(cx, 0.66, cz);
      group.add(plinth);

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.33, colHeight, 14), stoneMat);
      shaft.position.set(cx, 0.9 + colHeight / 2, cz);
      shaft.castShadow = castShadow;
      group.add(shaft);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.32, 0.42, 12), goldMat);
      cap.position.set(cx, 0.9 + colHeight + 0.14, cz);
      group.add(cap);

      columnColliders.push({ x: cx, z: cz, r: 0.72 });
    });

    // Overhead decorative arch beam connecting each pair
    const ax = Math.cos(centerAng) * archRadius;
    const az = Math.sin(centerAng) * archRadius;
    const archGroup = new THREE.Group();
    archGroup.position.set(ax, 7.25, az);
    archGroup.rotation.y = -centerAng + Math.PI / 2;

    const archSpan = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.22, 10, 28, Math.PI),
      stoneMat,
    );
    archGroup.add(archSpan);

    // Community 3D Emblem mounted outward AND inward above each arch
    const community = HALL_COMMUNITIES[i];
    if (community) {
      const emblemOut = buildCommunityEmblem(community.id, community.accentColorHex, goldMat);
      emblemOut.position.set(0, 2.7, 0.36);
      emblemOut.userData.hallCommunityId = community.id;
      archGroup.add(emblemOut);

      const emblemIn = buildCommunityEmblem(community.id, community.accentColorHex, goldMat);
      emblemIn.position.set(0, 2.7, -0.36);
      emblemIn.rotation.y = Math.PI;
      emblemIn.userData.hallCommunityId = community.id;
      archGroup.add(emblemIn);
    }

    group.add(archGroup);
  }

  // Drum ring supporting the translucent ribbed dome (so light pours in and 4 rings shine visibly!)
  const cornice = new THREE.Mesh(new THREE.TorusGeometry(7.05, 0.36, 12, 56), stoneMat);
  cornice.rotation.x = Math.PI / 2;
  cornice.position.y = 7.42;
  group.add(cornice);

  const upperRing = new THREE.Mesh(new THREE.TorusGeometry(6.95, 0.2, 10, 56), goldMat);
  upperRing.rotation.x = Math.PI / 2;
  upperRing.position.y = 9.35;
  group.add(upperRing);

  // Subtle translucent stone-tinted dome canopy with open oculus skylight
  const domeMat = new THREE.MeshPhysicalMaterial({
    color: 0xf5efe2,
    roughness: 0.28,
    metalness: 0.08,
    transparent: true,
    opacity: 0.26,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const domeShell = new THREE.Mesh(
    new THREE.SphereGeometry(7.05, 36, 20, 0, Math.PI * 2, 0.28, Math.PI * 0.41),
    domeMat,
  );
  domeShell.position.y = 8.45;
  group.add(domeShell);

  // 7 graceful golden dome ribs meeting the oculus
  for (let i = 0; i < 7; i++) {
    const ang = (i / 7) * Math.PI * 2;
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(7.05, 0.11, 8, 28, Math.PI * 0.42),
      goldMat,
    );
    rib.position.y = 8.45;
    rib.rotation.y = ang;
    rib.rotation.z = 0.2;
    group.add(rib);
  }

  // Oculus golden skylight ring at apex (~15.5m tall)
  const oculus = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.16, 12, 42), goldMat);
  oculus.rotation.x = Math.PI / 2;
  oculus.position.y = 15.15;
  group.add(oculus);

  // Standing Horizontal Parchment Scroll Timeline Station inside the Hall (replaces high spinning unreadable ring)
  const timelineScrollGroup = new THREE.Group();
  timelineScrollGroup.position.set(3.25, 0.4, 2.85);
  // Face slightly inward-south so it's readable from the central table AND when entering from the south
  timelineScrollGroup.rotation.y = -0.58;
  timelineScrollGroup.userData.isTimelineScroll = true;

  const woodRollerMat = new THREE.MeshStandardMaterial({
    color: 0x5d3b22,
    roughness: 0.48,
    metalness: 0.14,
  });

  // Carved Jerusalem-stone twin lectern pillars supporting the horizontal scroll
  const lecternBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.86, 0.18, 0.72),
    marbleMat,
  );
  lecternBase.position.y = 0.09;
  lecternBase.castShadow = castShadow;
  lecternBase.receiveShadow = true;
  lecternBase.userData.isTimelineScroll = true;
  timelineScrollGroup.add(lecternBase);

  [-1.08, 1.08].forEach((lx) => {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.14, 1.08, 12),
      stoneMat,
    );
    leg.position.set(lx, 0.68, 0);
    leg.castShadow = castShadow;
    leg.userData.isTimelineScroll = true;
    timelineScrollGroup.add(leg);

    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.08, 12),
      goldMat,
    );
    collar.position.set(lx, 1.2, 0);
    collar.userData.isTimelineScroll = true;
    timelineScrollGroup.add(collar);
  });

  // Slanted backing cradle frame holding the unrolled horizontal parchment
  const cradleGroup = new THREE.Group();
  cradleGroup.position.set(0, 1.38, 0.05);
  cradleGroup.rotation.x = -0.44;
  cradleGroup.userData.isTimelineScroll = true;

  const backBoard = new THREE.Mesh(
    new THREE.BoxGeometry(2.74, 1.04, 0.08),
    woodRollerMat,
  );
  backBoard.position.z = -0.05;
  backBoard.castShadow = castShadow;
  backBoard.userData.isTimelineScroll = true;
  cradleGroup.add(backBoard);

  // Crisp parchment scroll surface
  const timelineTex = createTimelineTexture('he');
  const timelineMat = new THREE.MeshStandardMaterial({
    map: timelineTex,
    roughness: 0.78,
    metalness: 0.02,
    emissive: new THREE.Color(0x6c4c1e),
    emissiveMap: timelineTex,
    emissiveIntensity: 0.28,
    side: THREE.DoubleSide,
  });
  const timelineScrollMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.58, 0.96),
    timelineMat,
  );
  timelineScrollMesh.position.z = 0.005;
  timelineScrollMesh.userData.isTimelineScroll = true;
  cradleGroup.add(timelineScrollMesh);

  // Left & Right decorative wooden parchment rollers with gold finials
  [-1.33, 1.33].forEach((rx) => {
    const roller = new THREE.Mesh(
      new THREE.CylinderGeometry(0.105, 0.105, 1.16, 18),
      woodRollerMat,
    );
    roller.position.set(rx, 0, 0.04);
    roller.castShadow = castShadow;
    roller.userData.isTimelineScroll = true;
    cradleGroup.add(roller);

    [0.64, -0.64].forEach((fy) => {
      const finial = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 14, 12),
        goldMat,
      );
      finial.position.set(rx, fy, 0.04);
      finial.userData.isTimelineScroll = true;
      cradleGroup.add(finial);
    });
  });

  // Top & bottom subtle gilded scroll guide bars
  [0.51, -0.51].forEach((ry) => {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(2.72, 0.045, 0.09),
      goldMat,
    );
    bar.position.set(0, ry, -0.01);
    bar.userData.isTimelineScroll = true;
    cradleGroup.add(bar);
  });

  timelineScrollGroup.add(cradleGroup);

  // Hover/proximity-only compact comic bubble above the scroll station
  const timelineScrollBubble = makeComicBubbleSprite(
    getTimelineBubbleLabel('he'),
    '#b4832b',
    2.25,
    'rtl',
  );
  timelineScrollBubble.position.set(0, 2.15, 0);
  timelineScrollBubble.userData.isTimelineScroll = true;
  timelineScrollGroup.add(timelineScrollBubble);

  group.add(timelineScrollGroup);
  columnColliders.push({ x: 3.25, z: 2.85, r: 1.05 });

  const timelineBand = timelineScrollMesh;

  // 4 Concentric Glowing Unity Gate Rings integrated DIRECTLY inside the Hall dome!
  // Order matches VirtueId: [pause, diversity, balance, peace]
  const ringColors = [0x38bdf8, 0xd4a843, 0x2e8b8b, 0x4e7a5b];
  const domeRings: THREE.Mesh[] = ringColors.map((hex, idx) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(5.6 - idx * 0.95, 0.14, 12, 56),
      new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.18,
        roughness: 0.22,
        metalness: 0.35,
        transparent: true,
        opacity: 0.42,
      }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 9.8 + idx * 0.92;
    ring.userData.isUnityGate = true;
    group.add(ring);
    return ring;
  });

  // Central "Fabric of Light" 12-Stone Table at (0, 0, 0)
  const tablePed = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.45, 1.15, 16), marbleMat);
  tablePed.position.y = 0.92;
  tablePed.castShadow = castShadow;
  tablePed.receiveShadow = true;
  tablePed.userData.isUnityGate = true;
  group.add(tablePed);

  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 1.95, 0.22, 32), marbleMat);
  tableTop.position.y = 1.56;
  tableTop.receiveShadow = true;
  tableTop.userData.isUnityGate = true;
  group.add(tableTop);

  const tableRim = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.08, 10, 48), goldMat);
  tableRim.rotation.x = Math.PI / 2;
  tableRim.position.y = 1.66;
  group.add(tableRim);

  // 12 Fabric of Light glowing value stones in a non-hierarchical ring on the table
  const stoneOrbs: THREE.Mesh[] = FABRIC_OF_LIGHT_STONES.map((st, idx) => {
    const ang = (idx / 12) * Math.PI * 2;
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.16, 0),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(st.colorHex),
        emissive: new THREE.Color(st.colorHex),
        emissiveIntensity: 0.52,
        roughness: 0.16,
        clearcoat: 0.9,
      }),
    );
    orb.position.set(Math.cos(ang) * 1.52, 1.88, Math.sin(ang) * 1.52);
    orb.userData.isUnityGate = true;
    group.add(orb);
    return orb;
  });

  // 4 Sanctuary Key Gems hovering around the center of the table
  const keyColors = [0xd4a843, 0x2e8b8b, 0x8c4a5a, 0x4e7a5b];
  const keyGems: THREE.Mesh[] = keyColors.map((hex, idx) => {
    const ang = (idx / 4) * Math.PI * 2;
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      new THREE.MeshPhysicalMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.18,
        roughness: 0.18,
        metalness: 0.32,
        transparent: true,
        opacity: 0.36,
      }),
    );
    gem.position.set(Math.cos(ang) * 0.65, 2.38, Math.sin(ang) * 0.65);
    gem.userData.isUnityGate = true;
    group.add(gem);
    return gem;
  });

  // Add center table collider (gold rim R=2.15 + player clearance)
  columnColliders.push({ x: 0, z: 0, r: 2.68 });

  // 7 Living Community Representatives standing inside the equal circle (R = 5.3m)
  const hallRepNodes = HALL_REP_PLACEMENTS.map((rep: HallRepPlacement) => {
    const community = HALL_COMMUNITIES.find((c) => c.id === rep.communityId);
    const headwear: 'turban' | 'scarf' | 'mitre' | 'white_kufiya' | 'hood' =
      rep.communityId === 'islam' || rep.communityId === 'circassian'
        ? 'turban'
        : rep.communityId === 'druze'
          ? 'white_kufiya'
          : rep.communityId === 'christianity'
            ? 'mitre'
            : 'scarf';

    const npc = buildDignifiedNPC({
      communityId: rep.communityId,
      accentHex: community ? community.accentColorHex : '#d4a843',
      robeColor: rep.primaryColor,
      accentColor: rep.accentColor,
      skinTone: rep.skinTone,
      headwear,
      prop: rep.communityId === 'bedouin' ? 'tray' : rep.communityId === 'judaism' ? 'scroll' : 'none',
      castShadow,
    });
    npc.group.position.set(rep.x, 0.4, rep.z);
    // Face inward toward the central Fabric of Light table
    npc.group.rotation.y = Math.atan2(-rep.x, -rep.z);
    npc.group.userData.hallCommunityId = rep.communityId;

    // Hover/proximity-only compact comic speech bubble
    const labelSprite = makeComicBubbleSprite(
      community ? community.name.he : rep.communityId,
      community ? community.accentColorHex : '#d4a843',
      2.05,
      'rtl',
    );
    labelSprite.position.set(0, 2.66, 0);
    labelSprite.userData.hallCommunityId = rep.communityId;
    npc.group.add(labelSprite);

    group.add(npc.group);
    return {
      communityId: rep.communityId,
      group: npc.group,
      armL: npc.armL,
      armR: npc.armR,
      labelSprite,
    };
  });

  // Hover/proximity-only compact comic bubble above central table
  const tableLabelSprite = makeComicBubbleSprite('שער 4 הטבעות · אריג האור', '#f59e0b', 2.95, 'rtl');
  tableLabelSprite.position.set(0, 3.35, 0);
  tableLabelSprite.userData.isUnityGate = true;
  group.add(tableLabelSprite);

  // Clean warm parchment dome header (never black)
  const hallLabelSprite = makeLabelSprite('היכל העדות · قاعة الطوائف', '#d4a843', 8.6, 'rtl');
  hallLabelSprite.position.set(0, 16.4, 0);
  hallLabelSprite.userData.isHallOfCommunities = true;
  group.add(hallLabelSprite);

  return {
    group,
    domeRings,
    keyGems,
    stoneOrbs,
    hallRepNodes,
    timelineBand,
    timelineScrollGroup,
    timelineScrollMesh,
    timelineScrollBubble,
    tableLabelSprite,
    columnColliders,
    hallLabelSprite,
  };
}

/**
 * Builds one of the 4 Universal Virtue Station monuments at R = 16m
 * in the open ring between the Hall and the 4 outer Sanctuaries.
 */
export function createVirtueStationMonument(
  station: VirtueStation,
  textures: ProceduralTextureSet,
  castShadow: boolean,
): VirtueStationVisual {
  const group = new THREE.Group();
  const [sx, sy, sz] = station.coordinates3D;
  group.position.set(sx, sy, sz);
  group.userData.virtueId = station.id;

  const accentColor = new THREE.Color(station.colorHex);
  const marbleMat = new THREE.MeshStandardMaterial({
    map: textures.plazaMarble,
    roughness: 0.42,
    metalness: 0.05,
  });
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6b422,
    metalness: 0.85,
    roughness: 0.25,
  });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.45, 0.24, 16), marbleMat);
  base.position.y = 0.12;
  base.receiveShadow = true;
  group.add(base);

  const ringMesh = new THREE.Mesh(
    new THREE.TorusGeometry(1.9, 0.08, 10, 36),
    new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.42,
      roughness: 0.25,
    }),
  );
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.26;
  group.add(ringMesh);

  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.72, 1.35, 8), marbleMat);
  ped.position.y = 0.9;
  ped.castShadow = castShadow;
  group.add(ped);

  const crystal = new THREE.Group();
  crystal.position.y = 2.45;
  const gem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.52, 0),
    new THREE.MeshPhysicalMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.45,
      roughness: 0.16,
      metalness: 0.25,
      clearcoat: 0.95,
    }),
  );
  crystal.add(gem);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.04, 8, 28), goldMat);
  halo.rotation.x = Math.PI / 2.6;
  crystal.add(halo);
  group.add(crystal);

  const labelSprite = makeComicBubbleSprite(station.title.he, station.colorHex, 2.75, 'rtl');
  labelSprite.position.set(0, 3.75, 0);
  labelSprite.userData.virtueId = station.id;
  group.add(labelSprite);

  return { station, group, crystal, ringMesh, labelSprite };
}

/**
 * Builds one of the 9 Compendium 3D NPCs standing at Islam / Christianity / Druze sanctuaries.
 */
export function createSanctuaryCompendiumNPC(
  placement: SanctuaryNpcPlacement,
  displayName: string,
  accentHex: string,
  castShadow: boolean,
): SanctuaryNpcVisual {
  const npc = buildDignifiedNPC({
    communityId: placement.communityId,
    accentHex,
    robeColor: placement.robeColor,
    accentColor: placement.accentColor,
    skinTone: placement.skinTone,
    headwear: placement.headwear,
    prop: placement.prop,
    castShadow,
  });

  npc.group.position.set(placement.x, 0, placement.z);
  const baseYaw = Math.atan2(placement.faceX - placement.x, placement.faceZ - placement.z);
  npc.group.rotation.y = baseYaw;
  npc.group.userData.compendiumCharacterId = placement.characterId;

  // Hover/proximity-only compact comic speech bubble
  const labelSprite = makeComicBubbleSprite(displayName, accentHex, 2.05, 'rtl');
  labelSprite.position.set(0, 2.66, 0);
  labelSprite.userData.compendiumCharacterId = placement.characterId;
  npc.group.add(labelSprite);

  return {
    placement,
    group: npc.group,
    armL: npc.armL,
    armR: npc.armR,
    baseYaw,
    labelSprite,
  };
}

/**
 * Builds a 3D representative node for one of the 18 Historical Figures.
 * Uses a respectful non-figurative symbolic light beacon when
 * fig.visual.representationKind === 'symbolic_light' (e.g., Prophet Muhammad).
 */
export function createHistorical18SanctuaryNode(
  fig: HistoricalFigure18,
  displayName: string,
  placement: SanctuaryNpcPlacement,
  castShadow: boolean,
): SanctuaryNpcVisual {
  const baseYaw = Math.atan2(placement.faceX - placement.x, placement.faceZ - placement.z);

  if (fig.visual.representationKind === 'symbolic_light') {
    const beacon = buildSymbolicLightBeacon(fig.accentColorHex, castShadow);
    beacon.group.position.set(placement.x, 0, placement.z);
    beacon.group.rotation.y = baseYaw;
    beacon.group.userData.compendiumCharacterId = fig.id;

    const labelSprite = makeComicBubbleSprite(displayName, fig.accentColorHex, 2.25, 'rtl');
    labelSprite.position.set(0, 3.05, 0);
    labelSprite.userData.compendiumCharacterId = fig.id;
    beacon.group.add(labelSprite);

    const dummyL = new THREE.Group();
    const dummyR = new THREE.Group();
    return {
      placement,
      group: beacon.group,
      armL: dummyL,
      armR: dummyR,
      baseYaw,
      labelSprite,
      isSymbolicBeacon: true,
      beaconRing: beacon.beaconRing,
    };
  }

  const npc = buildDignifiedNPC({
    communityId: fig.religion,
    accentHex: fig.accentColorHex,
    robeColor: fig.visual.robeHex,
    accentColor: fig.visual.accentHex,
    skinTone: fig.visual.skinHex,
    headwear: fig.visual.headwear,
    prop: fig.visual.prop,
    castShadow,
  });

  npc.group.position.set(placement.x, 0, placement.z);
  npc.group.rotation.y = baseYaw;
  npc.group.userData.compendiumCharacterId = fig.id;

  const labelSprite = makeComicBubbleSprite(displayName, fig.accentColorHex, 2.15, 'rtl');
  labelSprite.position.set(0, fig.visual.headwear === 'armenian_hood' ? 2.95 : 2.68, 0);
  labelSprite.userData.compendiumCharacterId = fig.id;
  npc.group.add(labelSprite);

  return {
    placement,
    group: npc.group,
    armL: npc.armL,
    armR: npc.armR,
    baseYaw,
    labelSprite,
  };
}

export function updateHallLanguageLabels(
  hall: HallOfCommunitiesVisual,
  language: LanguageCode,
  dir: TextDirection,
  gateUnlocked: boolean,
): void {
  const hallTitle =
    language === 'he'
      ? 'היכל העדות · قاعة الطوائف'
      : language === 'ar'
        ? 'قاعة الطوائف · היכל העדות'
        : 'היכל העדות · Hall of Communities';
  updateLabelSprite(hall.hallLabelSprite, hallTitle, dir, '#d4a843');

  const tableTitle = gateUnlocked
    ? language === 'he'
      ? 'שער 4 הטבעות פתוח ✦ (E)'
      : language === 'ar'
        ? 'بوابة الحلقات الأربع مفتوحة ✦ (E)'
        : '4-Ring Unity Gate Open ✦ (E)'
    : language === 'he'
      ? 'שער 4 הטבעות · אריג האור (E)'
      : language === 'ar'
        ? 'بوابة الحلقات الأربع · نسيج النور (E)'
        : '4-Ring Unity Gate · Fabric of Light (E)';
  updateLabelSprite(
    hall.tableLabelSprite,
    tableTitle,
    dir,
    gateUnlocked ? '#10b981' : '#f59e0b',
  );

  hall.hallRepNodes.forEach((node) => {
    const community = HALL_COMMUNITIES.find((c) => c.id === node.communityId);
    if (!community) return;
    updateLabelSprite(
      node.labelSprite,
      community.name[language],
      dir,
      community.accentColorHex,
    );
  });

  // Update 3D horizontal parchment scroll texture & proximity bubble to match UI language
  const mat = hall.timelineScrollMesh.material as THREE.MeshStandardMaterial;
  const tex = mat.map as THREE.CanvasTexture | null;
  if (tex && tex.image instanceof HTMLCanvasElement) {
    drawTimelineParchmentTexture(tex.image, language);
    tex.needsUpdate = true;
  }
  updateLabelSprite(
    hall.timelineScrollBubble,
    getTimelineBubbleLabel(language),
    dir,
    '#b4832b',
  );
}
