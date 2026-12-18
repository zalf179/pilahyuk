import * as THREE from "three";
import { ITEM_DEFS, createItemModel } from "./items.js";

const PICKUP_RADIUS = 1.5;
const MIN_PLAYER_DIST = 4;

// Default (awal)
const DEFAULTS = {
  maxActive: 4,
  spawnInterval: 3,
  trapWeight: 0.25,
};

/**
 * Spawner sampah dunia.
 */
export function createSpawner(scene, bounds, colliders, bins, effects) {
  const active = []; // { def, group, shadow, outline, baseY, bobPhase, spawnT, state }
  let spawnTimer = 1.0; // spawn cepat di awal
  let lastId = null;
  let enabled = false;
  let maxActive = DEFAULTS.maxActive;
  let spawnInterval = DEFAULTS.spawnInterval;
  let trapWeight = DEFAULTS.trapWeight; // 0..1
  let lowQuality = false;
  const shadowGeometry = new THREE.CircleGeometry(0.32, 12);
  const shadowMaterial = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18 });
  const outlineMaterial = new THREE.MeshBasicMaterial({ color: 0xf2b705, side: THREE.BackSide });

  // Precompute area terlarang (dari colliders + bins + margin)
  const blockedCircles = [];
  for (const c of colliders) {
    if (c.type === "circle") blockedCircles.push({ x: c.x, z: c.z, r: c.r + 0.9 });
  }
  for (const b of bins) {
    blockedCircles.push({ x: b.position.x, z: b.position.z, r: 1.2 });
  }
  const blockedBoxes = [];
  for (const c of colliders) {
    if (c.type === "box") {
      blockedBoxes.push({ minX: c.minX - 0.8, maxX: c.maxX + 0.8, minZ: c.minZ - 0.8, maxZ: c.maxZ + 0.8 });
    }
  }
  // area pad tong sampah (jangan spawn di atas pad)
  blockedBoxes.push({ minX: -12, maxX: 12, minZ: 7.2, maxZ: 10.8 });

  function isValidSpawn(x, z, playerPos) {
    // dalam pagar dengan margin
    const m = 1.4;
    if (x < bounds.minX + m || x > bounds.maxX - m || z < bounds.minZ + m || z > bounds.maxZ - m) return false;
    // jauh dari pemain
    if (Math.hypot(x - playerPos.x, z - playerPos.z) < MIN_PLAYER_DIST) return false;
    // tidak kena collider lingkaran
    for (const c of blockedCircles) {
      if (Math.hypot(x - c.x, z - c.z) < c.r) return false;
    }
    // tidak kena collider box
    for (const b of blockedBoxes) {
      if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ) return false;
    }
    // tidak terlalu dekat item lain
    for (const it of active) {
      if (Math.hypot(x - it.group.position.x, z - it.group.position.z) < 1.2) return false;
    }
    return true;
  }

  function randomSpawnPos(playerPos) {
    for (let i = 0; i < 40; i++) {
      const x = THREE.MathUtils.lerp(bounds.minX + 2, bounds.maxX - 2, Math.random());
      const z = THREE.MathUtils.lerp(bounds.minZ + 2, bounds.maxZ - 2, Math.random());
      if (isValidSpawn(x, z, playerPos)) return { x, z };
    }
    // fallback: posisi aman di tengah area kosong
    const fallbacks = [
      { x: 0, z: 0 }, { x: 3, z: -3 }, { x: -3, z: 3 }, { x: 8, z: -4 }, { x: -8, z: 0 }, { x: 0, z: -10 }
    ];
    for (const p of fallbacks) {
      if (isValidSpawn(p.x, p.z, playerPos)) return p;
    }
    return { x: 0, z: 0 };
  }

  function pickDef() {
    // bobot jebakan naik sesuai kesulitan
    // trapWeight 0.25 => jebakan ~25% peluang, 0.55 => ~55%
    // gunakan weighted pick sederhana: jebakan weight = w, non-jebakan = 1-w dibagi jumlah
    const traps = ITEM_DEFS.filter((d) => d.jebakan);
    const normals = ITEM_DEFS.filter((d) => !d.jebakan);
    const useTrap = Math.random() < trapWeight;
    const pool = useTrap ? traps : normals;
    let chosen = pool[Math.floor(Math.random() * pool.length)];
    for (let tries = 0; tries < 6 && chosen.id === lastId; tries++) {
      chosen = pool[Math.floor(Math.random() * pool.length)];
    }
    lastId = chosen.id;
    return chosen;
  }

  function spawnOne(playerPos) {
    const def = pickDef();
    const pos = randomSpawnPos(playerPos);
    const group = createItemModel(def);
    group.position.set(pos.x, 0, pos.z);
    group.scale.setScalar(0.001); // mulai kecil untuk animasi pop
    group.traverse((obj) => { if (obj.isMesh) { obj.castShadow = !lowQuality; } });
    scene.add(group);

    // bayangan bulat kecil
    const shadow = new THREE.Mesh(shadowGeometry, shadowMaterial);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(pos.x, 0.02, pos.z);
    scene.add(shadow);

    // outline/glow kuning (clone backface)
    const outline = buildOutline(group);
    outline.visible = false;
    group.add(outline);

    const item = {
      def,
      group,
      shadow,
      outline,
      bobPhase: Math.random() * Math.PI * 2,
      spawnT: 0, // 0..1 animasi pop
      state: "spawning", // spawning | idle | carried | throwing | removed
      baseY: 0,
    };
    active.push(item);
    effects?.burstSpawn?.(group.position);
    return item;
  }

  function buildOutline(sourceGroup) {
    const outlineGroup = new THREE.Group();
    outlineGroup.name = "outline";
    sourceGroup.traverse((obj) => {
      if (!obj.isMesh) return;
      // skip shadow/label-like planes (optional small guard)
      const m = new THREE.Mesh(obj.geometry, outlineMaterial);
      m.position.copy(obj.position);
      m.rotation.copy(obj.rotation);
      m.scale.copy(obj.scale).multiplyScalar(1.18);
      m.renderOrder = -1;
      outlineGroup.add(m);
    });
    return outlineGroup;
  }

  function removeItem(item) {
    if (item.state === "removed") return;
    item.state = "removed";
    scene.remove(item.group);
    scene.remove(item.shadow);

    const idx = active.indexOf(item);
    if (idx >= 0) active.splice(idx, 1);
  }

  function getWorldCount() {
    return active.filter((i) => i.state !== "carried" && i.state !== "throwing" && i.state !== "removed").length;
  }

  function update(dt, playerPos, opts = {}) {
    const canSpawn = opts.canSpawn !== false && enabled;
    const diff = opts.difficulty;
    if (diff) {
      maxActive = Math.max(4, Math.min(8, Math.round(diff.maxActive ?? maxActive)));
      spawnInterval = Math.max(0.8, diff.spawnInterval ?? spawnInterval);
      trapWeight = Math.max(0, Math.min(0.8, diff.trapWeight ?? trapWeight));
    }

    // spawn timer (hanya saat boleh spawn)
    if (canSpawn) {
      spawnTimer -= dt;
      const worldCount = getWorldCount();
      if (spawnTimer <= 0 && worldCount < maxActive) {
        spawnOne(playerPos);
        spawnTimer = spawnInterval * (0.85 + Math.random() * 0.3);
      }
      // pastikan minimal saat awal permainan
      if (worldCount < Math.min(4, maxActive) && spawnTimer > 0.4) {
        spawnTimer = 0.2;
      }
      // kalau penuh (>=8) tidak ada hukuman, spawn berhenti saja
    }

    // update item animasi (tetap jalan walau pause? caller yang atur)
    for (const item of active) {
      if (item.state === "carried" || item.state === "throwing" || item.state === "removed") continue;

      item.bobPhase += dt * 2.2;
      const bob = Math.sin(item.bobPhase) * 0.06;

      if (item.state === "spawning") {
        item.spawnT = Math.min(1, item.spawnT + dt * 3.5);
        // pop ease out back-ish
        const t = item.spawnT;
        const s = easeOutBack(t);
        item.group.scale.setScalar(Math.max(0.001, s));
        if (t >= 1) item.state = "idle";
      }

      item.group.position.y = item.baseY + bob + 0.08;
      item.group.rotation.y += dt * 0.8;

      // shadow ikut
      item.shadow.position.x = item.group.position.x;
      item.shadow.position.z = item.group.position.z;
      const shadowScale = 1 - bob * 0.8;
      item.shadow.scale.setScalar(shadowScale);
      item.shadow.material.opacity = 0.16 - bob * 0.15;
    }
  }

  function getNearestPickup(playerPos, carrying) {
    if (carrying) return null;
    let best = null;
    let bestDist = PICKUP_RADIUS;
    for (const item of active) {
      if (item.state !== "idle" && item.state !== "spawning") continue;
      const d = Math.hypot(item.group.position.x - playerPos.x, item.group.position.z - playerPos.z);
      if (d < bestDist) {
        bestDist = d;
        best = item;
      }
    }
    return best;
  }

  function setHighlight(targetItem) {
    for (const item of active) {
      if (item.outline) item.outline.visible = item === targetItem;
    }
  }

  function clearAll() {
    // copy array karena removeItem mutates
    [...active].forEach(removeItem);
  }

  // spawn awal
  function spawnInitial(playerPos) {
    for (let i = 0; i < 4; i++) spawnOne(playerPos);
    spawnTimer = 2.0;
  }

  function reset(playerPos) {
    clearAll();
    lastId = null;
    maxActive = DEFAULTS.maxActive;
    spawnInterval = DEFAULTS.spawnInterval;
    trapWeight = DEFAULTS.trapWeight;
    spawnTimer = 1.0;
    enabled = false;
    // jangan spawn sampai start
  }

  function start(playerPos) {
    enabled = true;
    spawnTimer = 0.5;
    // pastikan ada item awal
    if (getWorldCount() === 0) spawnInitial(playerPos);
  }

  function stop() {
    enabled = false;
  }

  function setQuality(quality) {
    lowQuality = quality === "low";
    for (const item of active) item.group.traverse((obj) => { if (obj.isMesh) obj.castShadow = !lowQuality; });
  }

  function dispose() {
    clearAll();
    shadowGeometry.dispose();
    shadowMaterial.dispose();
    outlineMaterial.dispose();
  }

  return {
    active,
    update,
    spawnOne,
    spawnInitial,
    removeItem,
    getNearestPickup,
    setHighlight,
    clearAll,
    reset,
    start,
    stop,
    dispose,
    setQuality,
    setEnabled: (v) => { enabled = !!v; },
    getWorldCount,
  };
}

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}
