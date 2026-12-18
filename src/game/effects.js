import * as THREE from "three";

const POOL_SIZE = 128;

/** Fixed-size instanced pool for all short-lived world particles. */
export function createEffects(scene) {
  const geometry = new THREE.BoxGeometry(0.075, 0.075, 0.035);
  const material = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false });
  const mesh = new THREE.InstancedMesh(geometry, material, POOL_SIZE);
  mesh.name = "game-particle-pool";
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const particles = Array.from({ length: POOL_SIZE }, () => ({
    active: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0,
    rx: 0, ry: 0, rz: 0, life: 0, maxLife: 1, size: 0, color: 0xffffff, gravity: 4.5,
  }));
  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();
  let activeCount = 0;
  let cursor = 0;
  let lowQuality = false;
  let destroyed = false;
  let dustCooldown = 0;
  const activeLimit = () => lowQuality ? 48 : POOL_SIZE;

  scene.add(mesh);
  for (let i = 0; i < POOL_SIZE; i++) {
    dummy.scale.setScalar(0);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    mesh.setColorAt(i, tint.setRGB(0, 0, 0));
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

  function getSlot() {
    if (activeCount >= activeLimit()) return -1;
    for (let n = 0; n < POOL_SIZE; n++) {
      const index = (cursor + n) % POOL_SIZE;
      if (!particles[index].active) {
        cursor = (index + 1) % POOL_SIZE;
        return index;
      }
    }
    return -1;
  }

  function burst({ position, color, count = 10, spread = 0.6, up = 2.2, size = 1, gravity = 4.5 }) {
    if (destroyed || !position) return;
    const amount = Math.min(count, activeLimit() - activeCount);
    for (let i = 0; i < amount; i++) {
      const index = getSlot();
      if (index < 0) break;
      const p = particles[index];
      p.active = true;
      activeCount++;
      p.x = position.x;
      p.y = position.y + (up < 0.5 ? 0.05 : 0.75);
      p.z = position.z;
      p.vx = (Math.random() - 0.5) * spread * 2;
      p.vy = up * (0.6 + Math.random() * 0.6);
      p.vz = (Math.random() - 0.5) * spread * 2;
      p.rx = Math.random() * 6;
      p.ry = Math.random() * 6;
      p.rz = Math.random() * 6;
      p.life = up < 0.5 ? 0.32 + Math.random() * 0.12 : 0.75 + Math.random() * 0.35;
      p.maxLife = p.life;
      p.size = size * (0.8 + Math.random() * 0.5);
      p.color = color;
      p.gravity = gravity;
    }
  }

  function burstCorrect(position) {
    burst({ position, color: 0x7ed957, count: 9, spread: 0.65, up: 2.25 });
    burst({ position, color: 0xf2b705, count: 7, spread: 0.7, up: 2.1 });
  }

  function burstWrong(position) {
    burst({ position, color: 0xe05a5a, count: 9, spread: 0.48, up: 1.5 });
  }

  function burstSpawn(position) {
    burst({ position, color: 0xf2b705, count: 4, spread: 0.22, up: 0.7, size: 0.5, gravity: 2.2 });
  }

  function burstPickup(position) {
    burst({ position, color: 0xffd44f, count: 6, spread: 0.32, up: 1.1, size: 0.62, gravity: 2.8 });
  }

  function dust(position, dt = 1 / 60) {
    dustCooldown -= dt;
    if (position && dustCooldown <= 0) {
      dustCooldown = 0.12;
      burst({ position, color: 0xc5b99f, count: 1, spread: 0.14, up: 0.28, size: 0.58, gravity: 1.1 });
    }
  }

  function update(dt) {
    if (destroyed) return;
    for (let i = 0; i < POOL_SIZE; i++) {
      const p = particles[i];
      if (!p.active) continue;
      p.life -= dt;
      p.vy -= dt * p.gravity;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.rx += 4.8 * dt;
      p.ry += 5.2 * dt;
      const alpha = Math.max(0, p.life / p.maxLife);
      if (p.life <= 0 || p.y < -0.2) {
        p.active = false;
        activeCount--;
        dummy.scale.setScalar(0);
        tint.setRGB(0, 0, 0);
      } else {
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(p.rx, p.ry, p.rz);
        dummy.scale.setScalar(p.size * (0.72 + alpha * 0.28));
        tint.setHex(p.color).multiplyScalar(alpha);
      }
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, tint);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  function clear() {
    for (let i = 0; i < POOL_SIZE; i++) {
      particles[i].active = false;
      dummy.scale.setScalar(0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    activeCount = 0;
    mesh.instanceMatrix.needsUpdate = true;
  }

  function setQuality(quality) { lowQuality = quality === "low"; }

  function dispose() {
    if (destroyed) return;
    destroyed = true;
    scene.remove(mesh);
    geometry.dispose();
    material.dispose();
  }

  return { burstCorrect, burstWrong, burstSpawn, burstPickup, dust, update, clear, setQuality, dispose };
}
