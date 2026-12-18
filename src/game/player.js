import * as THREE from "three";
import { COLORS } from "./scene.js";

/**
 * Membuat karakter pemain low poly + animasi jalan prosedural.
 * Termasuk handSocket di tangan kanan untuk pegangan item.
 */
export function createPlayer() {
  const group = new THREE.Group();
  group.position.set(2, 0, 6); // posisi awal

  // Pivot untuk bobbing badan saat jalan
  const pivot = new THREE.Group();
  group.add(pivot);

  const matBody = new THREE.MeshStandardMaterial({
    color: COLORS.greenDark,
    roughness: 0.9,
    flatShading: true,
  });
  const matPants = new THREE.MeshStandardMaterial({
    color: 0x2f3a2f,
    roughness: 1,
    flatShading: true,
  });
  const matSkin = new THREE.MeshStandardMaterial({
    color: 0xf2d6b3,
    roughness: 0.8,
    flatShading: true,
  });
  const matHat = new THREE.MeshStandardMaterial({
    color: COLORS.green,
    roughness: 0.9,
    flatShading: true,
  });
  const matHatBrim = new THREE.MeshStandardMaterial({
    color: COLORS.yellow,
    roughness: 0.9,
    flatShading: true,
  });
  const matShoe = new THREE.MeshStandardMaterial({
    color: 0x4a3a2a,
    roughness: 1,
    flatShading: true,
  });

  // --- Kaki (pivot di pinggul agar ayunan natural) ---
  const legGeo = new THREE.BoxGeometry(0.26, 0.7, 0.26);
  const legL = new THREE.Group();
  legL.position.set(-0.16, 0.7, 0); // pivot pinggul
  pivot.add(legL);
  const legLMesh = new THREE.Mesh(legGeo, matPants);
  legLMesh.position.set(0, -0.35, 0);
  legLMesh.castShadow = true;
  legLMesh.receiveShadow = true;
  legL.add(legLMesh);

  const legR = new THREE.Group();
  legR.position.set(0.16, 0.7, 0);
  pivot.add(legR);
  const legRMesh = new THREE.Mesh(legGeo, matPants);
  legRMesh.position.set(0, -0.35, 0);
  legRMesh.castShadow = true;
  legRMesh.receiveShadow = true;
  legR.add(legRMesh);

  // Sepatu
  const shoeGeo = new THREE.BoxGeometry(0.28, 0.16, 0.36);
  const shoeL = new THREE.Mesh(shoeGeo, matShoe);
  shoeL.position.set(0, -0.68, 0.04);
  shoeL.castShadow = true;
  legL.add(shoeL);
  const shoeR = new THREE.Mesh(shoeGeo, matShoe);
  shoeR.position.set(0, -0.68, 0.04);
  shoeR.castShadow = true;
  legR.add(shoeR);

  // --- Badan ---
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.75, 0.42), matBody);
  body.position.set(0, 1.02, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  pivot.add(body);

  // Aksen kuning kecil di dada
  const badge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.05), matHatBrim);
  badge.position.set(0, 0.05, 0.22);
  body.add(badge);

  // --- Lengan (pivot di bahu) ---
  const armGeo = new THREE.BoxGeometry(0.2, 0.62, 0.2);
  const armL = new THREE.Group();
  armL.position.set(-0.46, 1.3, 0); // pivot bahu
  pivot.add(armL);
  const armLMesh = new THREE.Mesh(armGeo, matSkin);
  armLMesh.position.set(0, -0.31, 0);
  armLMesh.castShadow = true;
  armL.add(armLMesh);

  const armR = new THREE.Group();
  armR.position.set(0.46, 1.3, 0);
  pivot.add(armR);
  const armRMesh = new THREE.Mesh(armGeo, matSkin);
  armRMesh.position.set(0, -0.31, 0);
  armRMesh.castShadow = true;
  armR.add(armRMesh);

  // Socket pegangan di ujung tangan kanan (child armR)
  const handSocket = new THREE.Group();
  handSocket.position.set(0, -0.62, 0.08);
  handSocket.name = "handSocket";
  armR.add(handSocket);

  // Lengan baju (sleeve)
  const sleeveGeo = new THREE.BoxGeometry(0.24, 0.22, 0.24);
  const sleeveL = new THREE.Mesh(sleeveGeo, matBody);
  sleeveL.position.set(0, -0.08, 0);
  armL.add(sleeveL);
  const sleeveR = new THREE.Mesh(sleeveGeo, matBody);
  sleeveR.position.set(0, -0.08, 0);
  armR.add(sleeveR);

  // --- Kepala (besar ala chibi) ---
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.66, 0.66), matSkin);
  head.position.set(0, 1.72, 0);
  head.castShadow = true;
  head.receiveShadow = true;
  pivot.add(head);

  // Mata
  const eyeGeo = new THREE.BoxGeometry(0.08, 0.1, 0.05);
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x2b2b2b, roughness: 1, flatShading: true });
  const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
  eyeL.position.set(-0.14, 0.05, 0.34);
  head.add(eyeL);
  const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
  eyeR.position.set(0.14, 0.05, 0.34);
  head.add(eyeR);

  // Pipi
  const cheekMat = new THREE.MeshStandardMaterial({ color: 0xe8b9a0, roughness: 1, flatShading: true });
  const cheekGeo = new THREE.BoxGeometry(0.1, 0.06, 0.02);
  const cheekL = new THREE.Mesh(cheekGeo, cheekMat);
  cheekL.position.set(-0.24, -0.08, 0.34);
  head.add(cheekL);
  const cheekR = new THREE.Mesh(cheekGeo, cheekMat);
  cheekR.position.set(0.24, -0.08, 0.34);
  head.add(cheekR);

  // Mulut kecil
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.02), eyeMat);
  mouth.position.set(0, -0.16, 0.34);
  head.add(mouth);

  // --- Topi hijau ---
  const hatBase = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.36, 0.28, 6), matHat);
  hatBase.position.set(0, 0.44, 0);
  hatBase.castShadow = true;
  head.add(hatBase);

  const brim = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.08, 0.92), matHat);
  brim.position.set(0, 0.3, 0.05);
  brim.castShadow = true;
  head.add(brim);

  const brimTip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.18), matHatBrim);
  brimTip.position.set(0, 0.3, 0.48);
  head.add(brimTip);

  // State animasi
  const state = {
    walkTime: 0,
    // mode animasi tubuh: 'locomotion' | 'picking' | 'carrying' | 'throwing'
    mode: "locomotion",
    carryBlend: 0, // 0..1 transisi pose bawa
    pick: null,   // { t, duration, phase, targetPos }
    throw: null,  // { t, phase, released }
  };

  const radius = 0.55;

  return {
    group,
    radius,
    state,
    parts: { pivot, legL, legR, armL, armR, body, head, handSocket },
  };
}

// Pose carry: lengan kanan diangkat ke depan (sekitar 70deg) + sedikit ke dalam
const CARRY_ARM_R = { x: -1.15, y: -0.18, z: -0.15 };
const CARRY_ARM_L = { x: 0.05, y: 0, z: 0 }; // kiri agak rileks

/**
 * Update animasi karakter.
 * @param {object} player
 * @param {number} dt
 * @param {boolean} isMoving
 * @param {{carrying?: boolean, busy?: boolean}} opts
 */
export function updatePlayerAnimation(player, dt, isMoving, opts = {}) {
  const { parts, state } = player;
  const { legL, legR, armL, armR, pivot, head } = parts;
  const carrying = !!opts.carrying;
  const busy = !!opts.busy;

  // blend pose bawa
  const carryTarget = (carrying || state.mode === "throwing") ? 1 : 0;
  const blendSpeed = 1 / 0.15; // ~0.15 detik
  state.carryBlend += (carryTarget - state.carryBlend) * Math.min(1, dt * blendSpeed);

  if (isMoving && !busy) {
    state.walkTime += dt * 8.5;
  } else {
    // pelan-pelan kembali ke netral saat diam/busy
    state.walkTime += dt * 2.0 * (isMoving && !busy ? 1 : 0);
  }

  const swing = Math.sin(state.walkTime) * 0.7;
  const bob = (isMoving && !busy) ? Math.abs(Math.sin(state.walkTime)) * 0.06 : 0;

  // Kaki
  if (isMoving && !busy) {
    legL.rotation.x = swing;
    legR.rotation.x = -swing;
  } else {
    legL.rotation.x = THREE.MathUtils.lerp(legL.rotation.x, 0, Math.min(1, dt * 10));
    legR.rotation.x = THREE.MathUtils.lerp(legR.rotation.x, 0, Math.min(1, dt * 10));
  }

  // Lengan kiri: tetap ayun saat jalan (walau bawa)
  if (isMoving && !busy) {
    armL.rotation.x = -swing * 0.85;
  } else {
    armL.rotation.x = THREE.MathUtils.lerp(armL.rotation.x, CARRY_ARM_L.x * state.carryBlend * 0.2, Math.min(1, dt * 10));
  }
  armL.rotation.y = THREE.MathUtils.lerp(armL.rotation.y, 0, Math.min(1, dt * 10));
  armL.rotation.z = THREE.MathUtils.lerp(armL.rotation.z, 0, Math.min(1, dt * 10));

  // Lengan kanan: pose bawa / picking / throwing / jalan normal
  let targetR = { x: 0, y: 0, z: 0 };
  if (state.mode === "picking" && state.pick) {
    targetR = getPickArmTarget(state.pick);
  } else if (state.mode === "throwing" && state.throw) {
    targetR = getThrowArmTarget(state.throw);
  } else if (carrying) {
    targetR = CARRY_ARM_R;
  } else if (isMoving && !busy) {
    targetR = { x: swing * 0.85, y: 0, z: 0 };
  } else {
    targetR = { x: 0, y: 0, z: 0 };
  }

  // blend halus ke target lengan kanan
  const armSpeed = Math.min(1, dt * 12);
  armR.rotation.x = THREE.MathUtils.lerp(armR.rotation.x, targetR.x, armSpeed);
  armR.rotation.y = THREE.MathUtils.lerp(armR.rotation.y, targetR.y, armSpeed);
  armR.rotation.z = THREE.MathUtils.lerp(armR.rotation.z, targetR.z, armSpeed);

  // Badan
  let bodyBob = bob;
  let bodyLean = 0;
  let bodyTwist = (isMoving && !busy) ? Math.sin(state.walkTime) * 0.03 : 0;
  if (state.mode === "throwing" && state.throw) {
    const th = state.throw;
    if (th.phase === "windup") {
      bodyLean = -0.08 * (th.phaseT || 0);
      bodyTwist = -0.12 * (th.phaseT || 0);
    } else if (th.phase === "throw") {
      bodyLean = 0.12 * (th.phaseT || 0);
      bodyTwist = 0.1 * (th.phaseT || 0);
    } else if (th.phase === "follow") {
      bodyLean = 0.08 * (1 - (th.phaseT || 0));
      bodyTwist = 0.06 * (1 - (th.phaseT || 0));
    }
  } else if (state.mode === "picking" && state.pick) {
    bodyLean = 0.06 * Math.sin(Math.min(1, state.pick.t / Math.max(0.001, state.pick.duration)) * Math.PI);
  }

  pivot.position.y = THREE.MathUtils.lerp(pivot.position.y, bodyBob, Math.min(1, dt * 10));
  pivot.rotation.x = THREE.MathUtils.lerp(pivot.rotation.x, bodyLean, Math.min(1, dt * 10));
  pivot.rotation.z = THREE.MathUtils.lerp(pivot.rotation.z, bodyTwist, Math.min(1, dt * 10));
  head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, (isMoving && !busy) ? Math.sin(state.walkTime * 0.5) * 0.04 : 0, Math.min(1, dt * 10));
}

function getPickArmTarget(pick) {
  // fase: reach -> lift
  const t = Math.min(1, pick.t / Math.max(0.001, pick.duration));
  if (pick.phase === "reach") {
    // julur ke bawah-depan
    return { x: -0.45, y: 0, z: -0.15 };
  }
  // lift ke pose bawa
  const k = t;
  return { x: THREE.MathUtils.lerp(-0.45, CARRY_ARM_R.x, k), y: THREE.MathUtils.lerp(0, CARRY_ARM_R.y, k), z: THREE.MathUtils.lerp(-0.15, CARRY_ARM_R.z, k) };
}

function getThrowArmTarget(th) {
  // windup: tarik ke belakang-atas; throw: ayun ke depan-atas; follow: turun
  if (th.phase === "windup") {
    const k = easeOut(th.phaseT || 0);
    return { x: THREE.MathUtils.lerp(CARRY_ARM_R.x, 0.9, k), y: 0.1, z: 0.15 * k };
  }
  if (th.phase === "throw") {
    const k = easeOut(th.phaseT || 0);
    return { x: THREE.MathUtils.lerp(0.9, -1.45, k), y: -0.1, z: THREE.MathUtils.lerp(0.15, -0.1, k) };
  }
  // follow-through
  const k = easeOut(th.phaseT || 0);
  return { x: THREE.MathUtils.lerp(-1.45, 0.0, k), y: 0, z: THREE.MathUtils.lerp(-0.1, 0, k) };
}

function easeOut(t) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3); }

/**
 * Putar karakter agar menghadap arah gerak dengan rotasi halus.
 */
export function faceDirection(player, targetAngle, dt) {
  const current = player.group.rotation.y;
  let diff = targetAngle - current;
  diff = Math.atan2(Math.sin(diff), Math.cos(diff));
  const turnSpeed = 10;
  const t = 1 - Math.exp(-turnSpeed * dt);
  player.group.rotation.y = current + diff * t;
}

export function facePoint(player, point, dt, speed = 10) {
  const dx = point.x - player.group.position.x;
  const dz = point.z - player.group.position.z;
  if (Math.hypot(dx, dz) < 0.001) return true;
  const targetAngle = Math.atan2(dx, dz);
  const current = player.group.rotation.y;
  let diff = targetAngle - current;
  diff = Math.atan2(Math.sin(diff), Math.cos(diff));
  const t = 1 - Math.exp(-speed * dt);
  player.group.rotation.y = current + diff * t;
  return Math.abs(diff) < 0.08;
}

export function getHandWorldPosition(player, out = new THREE.Vector3()) {
  player.parts.handSocket.getWorldPosition(out);
  return out;
}

/**
 * Gerakkan pemain dengan collision sederhana (lingkaran vs lingkaran/AABB).
 */
export function movePlayer(player, dx, dz, colliders, bounds) {
  const pos = player.group.position;
  const r = player.radius;

  pos.x += dx;
  resolveCollisions(pos, r, colliders);

  pos.z += dz;
  resolveCollisions(pos, r, colliders);

  const margin = r + 0.25;
  pos.x = Math.max(bounds.minX + margin, Math.min(bounds.maxX - margin, pos.x));
  pos.z = Math.max(bounds.minZ + margin, Math.min(bounds.maxZ - margin, pos.z));
}

function resolveCollisions(pos, radius, colliders) {
  for (const c of colliders) {
    if (c.type === "circle") {
      const ddx = pos.x - c.x;
      const ddz = pos.z - c.z;
      const dist = Math.hypot(ddx, ddz);
      const minDist = radius + c.r;
      if (dist > 0 && dist < minDist) {
        const push = (minDist - dist) / dist;
        pos.x += ddx * push;
        pos.z += ddz * push;
      } else if (dist === 0) {
        pos.x += minDist;
      }
    } else if (c.type === "box") {
      // Cari titik terdekat di AABB ke pusat lingkaran
      const nearestX = Math.max(c.minX, Math.min(pos.x, c.maxX));
      const nearestZ = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
      const ddx = pos.x - nearestX;
      const ddz = pos.z - nearestZ;
      const dist = Math.hypot(ddx, ddz);

      if (dist > 0 && dist < radius) {
        const push = (radius - dist) / dist;
        pos.x += ddx * push;
        pos.z += ddz * push;
      } else if (dist === 0) {
        // Pusat ada di dalam box: dorong keluar lewat sumbu terdekat
        const left = pos.x - c.minX;
        const right = c.maxX - pos.x;
        const down = pos.z - c.minZ;
        const up = c.maxZ - pos.z;
        const minPen = Math.min(left, right, down, up);
        if (minPen === left) pos.x = c.minX - radius;
        else if (minPen === right) pos.x = c.maxX + radius;
        else if (minPen === down) pos.z = c.minZ - radius;
        else pos.z = c.maxZ + radius;
      }
    }
  }
}
