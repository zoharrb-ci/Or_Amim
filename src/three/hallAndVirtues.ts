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
  timelineBand: THREE.Mesh;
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
}

function createTimelineTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, '#1f2937');
  grad.addColorStop(0.35, '#2b3446');
  grad.addColorStop(0.7, '#22383a');
  grad.addColorStop(1, '#262b44');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle golden top & bottom trim
  ctx.fillStyle = '#d4a843';
  ctx.fillRect(0, 0, canvas.width, 8);
  ctx.fillRect(0, canvas.height - 8, canvas.width, 8);

  // Horizontal timeline spine
  ctx.strokeStyle = 'rgba(248, 244, 236, 0.45)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(40, 88);
  ctx.lineTo(canvas.width - 40, 88);
  ctx.stroke();

  const marks = [
    { x: 140, label: 'BCE ~1000', sub: 'Temple I', color: '#d4a843' },
    { x: 370, label: 'BCE ~516', sub: 'Temple II', color: '#d4a843' },
    { x: 610, label: '335 CE', sub: 'Holy Sepulchre', color: '#c07082' },
    { x: 860, label: '691 CE', sub: 'Dome of Rock', color: '#38b2ac' },
    { x: 1120, label: '11th c. CE', sub: 'Druze Tawhid', color: '#6ca67c' },
    { x: 1380, label: '1844 CE', sub: "Bahá'í", color: '#9ca3e0' },
    { x: 1620, label: '1878 CE', sub: 'Kfar Kama', color: '#63b3ed' },
    { x: 1860, label: '1880s CE', sub: "Nabi Shu'ayb", color: '#6ca67c' },
  ];

  marks.forEach((m) => {
    ctx.fillStyle = m.color;
    ctx.beginPath();
    ctx.arc(m.x, 88, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 26px "Heebo", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(m.label, m.x, 54);

    ctx.fillStyle = '#e5e7eb';
    ctx.font = '600 21px "Heebo", Arial, sans-serif';
    ctx.fillText(m.sub, m.x, 128);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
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
  headwear: 'turban' | 'scarf' | 'mitre' | 'white_kufiya' | 'hood';
  prop: 'lantern' | 'scroll' | 'staff' | 'tray' | 'none';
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
    const hood = new THREE.Mesh(new THREE.SphereGeometry(0.255, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), robeMat);
    hood.position.set(0, 1.96, -0.04);
    hood.rotation.x = -0.25;
    group.add(hood);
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
  }

  return { group, armL, armR };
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

  // Engraved BCE -> CE Timeline Band floating gracefully around the inner upper drum
  const timelineTex = createTimelineTexture();
  const timelineMat = new THREE.MeshBasicMaterial({
    map: timelineTex,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.92,
  });
  const timelineBand = new THREE.Mesh(
    new THREE.CylinderGeometry(6.75, 6.75, 0.88, 64, 1, true),
    timelineMat,
  );
  timelineBand.position.y = 8.28;
  group.add(timelineBand);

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

  // Add center table collider
  columnColliders.push({ x: 0, z: 0, r: 2.35 });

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

    // Proximity-only comic speech bubble (hidden until player nears)
    const labelSprite = makeComicBubbleSprite(
      community ? community.name.he : rep.communityId,
      community ? community.accentColorHex : '#d4a843',
      3.55,
      'rtl',
    );
    labelSprite.position.set(0, 2.86, 0);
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

  // Proximity-only comic bubble above central table
  const tableLabelSprite = makeComicBubbleSprite('שער 4 הטבעות · אריג האור', '#f59e0b', 5.2, 'rtl');
  tableLabelSprite.position.set(0, 3.65, 0);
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

  const labelSprite = makeComicBubbleSprite(station.title.he, station.colorHex, 4.9, 'rtl');
  labelSprite.position.set(0, 4.15, 0);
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

  // Proximity-only comic speech bubble (hidden until player nears)
  const labelSprite = makeComicBubbleSprite(displayName, accentHex, 3.65, 'rtl');
  labelSprite.position.set(0, 2.86, 0);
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
}
