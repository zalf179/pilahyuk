import * as THREE from "three";

// Palet warna
export const COLORS = {
  cream: 0xf3eee2,
  greenDark: 0x173022,
  green: 0x2e7d32,
  yellow: 0xf2b705,
  ground: 0xdbe6c9, // krem-hijau muda
  sky: 0xe9f0e4,
  fog: 0xe9f0e4,
  trunk: 0x7a5a3a,
  leaf: 0x3f8a43,
  leafDark: 0x2f6f35,
  houseWall: 0xf7f1e6,
  houseRoof: 0x173022,
  wood: 0xb78a5a,
  fence: 0xc9a97a,
};

/**
 * Membuat scene dunia low poly.
 * Mengembalikan scene, objek collision, dan batas area.
 */
export function createScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COLORS.sky);
  scene.fog = new THREE.Fog(COLORS.fog, 18, 55);

  // --- Pencahayaan ---
  // HemisphereLight untuk warna langit/tanah yang lembut
  const hemiLight = new THREE.HemisphereLight(0xf6f3e8, 0x9bb37a, 1.05);
  hemiLight.position.set(0, 20, 0);
  scene.add(hemiLight);

  // DirectionalLight sebagai matahari + soft shadow
  const dirLight = new THREE.DirectionalLight(0xfff6dd, 1.15);
  dirLight.position.set(12, 18, 10);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(1024, 1024);
  const d = 18;
  dirLight.shadow.camera.left = -d;
  dirLight.shadow.camera.right = d;
  dirLight.shadow.camera.top = d;
  dirLight.shadow.camera.bottom = -d;
  dirLight.shadow.camera.near = 1;
  dirLight.shadow.camera.far = 45;
  dirLight.shadow.bias = -0.0005;
  dirLight.shadow.normalBias = 0.025;
  scene.add(dirLight);
  // target default di (0,0,0) sudah cocok

  // --- Lantai / halaman ---
  const groundSize = 36;
  const groundGeo = new THREE.PlaneGeometry(groundSize, groundSize);
  const groundMat = new THREE.MeshStandardMaterial({
    color: COLORS.ground,
    roughness: 1,
    metalness: 0,
    flatShading: true,
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Aksen tanah kecil (patch) supaya tidak terlalu polos
  const patchMat = new THREE.MeshStandardMaterial({
    color: 0xcfdcbc,
    roughness: 1,
    metalness: 0,
    flatShading: true,
  });
  const patches = [
    { x: -6, z: -4, s: 5 },
    { x: 7, z: 6, s: 4.5 },
    { x: 5, z: -8, s: 3.5 },
  ];
  patches.forEach((p) => {
    const patch = new THREE.Mesh(new THREE.CircleGeometry(p.s, 7), patchMat);
    patch.rotation.x = -Math.PI / 2;
    patch.position.set(p.x, 0.01, p.z);
    patch.receiveShadow = true;
    scene.add(patch);
  });

  // --- Batas area & pagar low poly ---
  const bounds = { minX: -16, maxX: 16, minZ: -16, maxZ: 16 };
  const colliders = [];
  const fenceMeshes = createFence(scene, bounds, colliders);

  // --- Pohon ---
  const treePositions = [
    { x: -11, z: -10, s: 1.0 },
    { x: -12, z: 6, s: 0.9 },
    { x: 11, z: -11, s: 1.1 },
    { x: 12, z: 9, s: 0.95 },
    { x: -6, z: 12, s: 1.05 },
    { x: 8, z: 12, s: 0.85 },
  ];
  const treeTemplate = createTree(1);
  const movingTrees = [];
  treePositions.forEach((t) => {
    const tree = treeTemplate.clone(true);
    tree.scale.setScalar(t.s);
    tree.position.set(t.x, 0, t.z);
    scene.add(tree);
    movingTrees.push({ tree, phase: (t.x + t.z) * 0.13, scale: t.s });
    // Collider lingkaran untuk batang/area pohon
    colliders.push({ type: "circle", x: t.x, z: t.z, r: 0.75 * t.s });
  });

  // --- Rumah kecil ---
  const house = createHouse();
  house.group.position.set(-7, 0, -7);
  scene.add(house.group);
  colliders.push(house.collider);

  // --- Meja ---
  const table = createTable();
  table.group.position.set(5.5, 0, 1.5);
  scene.add(table.group);
  colliders.push(table.collider);

  // --- Kursi ---
  const chair1 = createChair();
  chair1.group.position.set(5.5, 0, 3.2);
  chair1.group.rotation.y = Math.PI;
  scene.add(chair1.group);
  colliders.push(makeBoxCollider(5.5, 3.2, 0.55, 0.55));

  const chair2 = createChair();
  chair2.group.position.set(5.5, 0, -0.2);
  scene.add(chair2.group);
  colliders.push(makeBoxCollider(5.5, -0.2, 0.55, 0.55));

  // Dekorasi kecil: batu (tanpa collider besar, murni visual)
  createStones(scene);

  const clouds = [];
  const cloudGeo = new THREE.DodecahedronGeometry(1, 0);
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, flatShading: true, transparent: true, opacity: 0.66 });
  for (let i = 0; i < 3; i++) {
    const cloud = new THREE.Group();
    for (let j = 0; j < 3; j++) {
      const puff = new THREE.Mesh(cloudGeo, cloudMat);
      puff.position.set(j * 0.85, j % 2 ? 0.2 : 0, 0);
      puff.scale.set(0.9 + j * 0.1, 0.45, 0.55);
      cloud.add(puff);
    }
    cloud.position.set(-14 + i * 12, 9 + (i % 2), -12 - (i % 2) * 5);
    scene.add(cloud);
    clouds.push(cloud);
  }
  const moteGeo = new THREE.TetrahedronGeometry(0.11, 0);
  const moteMat = new THREE.MeshBasicMaterial({ color: 0xf2b705, flatShading: true });
  const motes = new THREE.InstancedMesh(moteGeo, moteMat, 6);
  const moteDummy = new THREE.Object3D();
  const motePhases = [0, 1.2, 2.4, 3.6, 4.8, 5.4];
  for (let i = 0; i < motePhases.length; i++) {
    moteDummy.position.set(Math.cos(motePhases[i]) * 9, 1.5 + (i % 3), Math.sin(motePhases[i]) * 9);
    moteDummy.updateMatrix();
    motes.setMatrixAt(i, moteDummy.matrix);
  }
  scene.add(motes);
  let worldTime = 0;
  let shadowAnchorX = Infinity;
  let shadowAnchorZ = Infinity;

  function updateWorld(dt, playerPos, reducedMotion = false) {
    worldTime += dt;
    if (!reducedMotion) {
      for (const entry of movingTrees) entry.tree.rotation.z = Math.sin(worldTime * 0.65 + entry.phase) * 0.012;
      for (let i = 0; i < clouds.length; i++) {
        const cloud = clouds[i];
        cloud.position.x += dt * (i % 2 ? 0.10 : 0.07);
        if (cloud.position.x > 17) cloud.position.x = -17;
      }
      for (let i = 0; i < motePhases.length; i++) {
        const phase = worldTime * 0.4 + motePhases[i];
        moteDummy.position.set(Math.cos(phase) * 9, 1.4 + Math.sin(worldTime + i) * 0.35, Math.sin(phase) * 9);
        moteDummy.rotation.set(phase, phase * 0.7, phase * 0.35);
        moteDummy.updateMatrix();
        motes.setMatrixAt(i, moteDummy.matrix);
      }
      motes.instanceMatrix.needsUpdate = true;
    }
    if (playerPos && Math.hypot(playerPos.x - shadowAnchorX, playerPos.z - shadowAnchorZ) > 3) {
      shadowAnchorX = playerPos.x;
      shadowAnchorZ = playerPos.z;
      dirLight.position.set(playerPos.x + 12, 18, playerPos.z + 10);
      dirLight.target.position.set(playerPos.x, 0, playerPos.z);
      dirLight.target.updateMatrixWorld();
    }
  }
  function setQuality(quality) {
    const low = quality === "low";
    dirLight.shadow.mapSize.set(low ? 512 : 1024, low ? 512 : 1024);
    dirLight.shadow.needsUpdate = true;
    motes.visible = !low;
    for (const mesh of fenceMeshes) mesh.castShadow = !low;
    for (const entry of movingTrees) entry.tree.traverse((obj) => { if (obj.isMesh && obj !== treeTemplate.children[0]) obj.castShadow = !low; });
  }

  freezeStatic(scene);

  return { scene, colliders, bounds, ground, updateWorld, setQuality };
}

function freezeStatic(root) {
  root.traverse((object) => {
    if (!object.isMesh) return;
    object.updateMatrix();
    object.matrixAutoUpdate = false;
  });
}

function createFence(scene, bounds, colliders) {
  const fenceMat = new THREE.MeshStandardMaterial({
    color: COLORS.fence,
    roughness: 1,
    metalness: 0,
    flatShading: true,
  });
  const { minX, maxX, minZ, maxZ } = bounds;
  const postSpacing = 2;
  const posts = [];

  // Tiang di sepanjang keempat sisi
  for (let x = minX; x <= maxX; x += postSpacing) {
    posts.push([x, 0.55, minZ, 0], [x, 0.55, maxZ, 0]);
  }
  for (let z = minZ + postSpacing; z <= maxZ - postSpacing; z += postSpacing) {
    posts.push([minX, 0.55, z, 0], [maxX, 0.55, z, 0]);
  }

  // Rel horizontal (atas & bawah) per sisi
  const rails = [];
  const railsY = [0.35, 0.8];
  railsY.forEach((y) => {
    // sisi atas/bawah (sepanjang X)
    for (let x = minX + postSpacing / 2; x < maxX; x += postSpacing) {
      rails.push([x, y, minZ, 0], [x, y, maxZ, 0]);
    }
    // sisi kiri/kanan (sepanjang Z)
    for (let z = minZ + postSpacing / 2; z < maxZ; z += postSpacing) {
      rails.push([minX, y, z, Math.PI / 2], [maxX, y, z, Math.PI / 2]);
    }
  });

  const postMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.35, 1.1, 0.35), fenceMat, posts.length);
  const railMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.18, 0.18), fenceMat, rails.length);
  const dummy = new THREE.Object3D();
  posts.forEach(([x, y, z], i) => {
    dummy.position.set(x, y, z); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); postMesh.setMatrixAt(i, dummy.matrix);
  });
  rails.forEach(([x, y, z, rotation], i) => {
    dummy.position.set(x, y, z); dummy.rotation.set(0, rotation, 0); dummy.scale.set(postSpacing, 1, 1); dummy.updateMatrix(); railMesh.setMatrixAt(i, dummy.matrix);
  });
  postMesh.castShadow = postMesh.receiveShadow = true;
  railMesh.castShadow = railMesh.receiveShadow = true;
  scene.add(postMesh, railMesh);

  // Collider batas pagar (kotak tipis di tiap sisi, sedikit ke dalam)
  const t = 0.4; // ketebalan collider
  colliders.push({ type: "box", minX: minX - t, maxX: minX + t, minZ: minZ - t, maxZ: maxZ + t }); // corner helpers
  // Empat sisi sebagai box statis
  colliders.push({ type: "box", minX: minX - t, maxX: maxX + t, minZ: minZ - t, maxZ: minZ + t }); // atas
  colliders.push({ type: "box", minX: minX - t, maxX: maxX + t, minZ: maxZ - t, maxZ: maxZ + t }); // bawah
  colliders.push({ type: "box", minX: minX - t, maxX: minX + t, minZ: minZ - t, maxZ: maxZ + t }); // kiri
  colliders.push({ type: "box", minX: maxX - t, maxX: maxX + t, minZ: minZ - t, maxZ: maxZ + t }); // kanan
  return [postMesh, railMesh];
}

function createTree(scale = 1) {
  const group = new THREE.Group();

  const trunkMat = new THREE.MeshStandardMaterial({
    color: COLORS.trunk,
    roughness: 1,
    flatShading: true,
  });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 1.6, 6), trunkMat);
  trunk.position.y = 0.8;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  const leafMat = new THREE.MeshStandardMaterial({
    color: COLORS.leaf,
    roughness: 1,
    flatShading: true,
  });
  const leafDarkMat = new THREE.MeshStandardMaterial({
    color: COLORS.leafDark,
    roughness: 1,
    flatShading: true,
  });

  const lower = new THREE.Mesh(new THREE.ConeGeometry(1.25, 1.8, 7), leafMat);
  lower.position.y = 2.0;
  lower.castShadow = true;
  lower.receiveShadow = true;
  group.add(lower);

  const upper = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.5, 7), leafDarkMat);
  upper.position.y = 2.9;
  upper.castShadow = true;
  upper.receiveShadow = true;
  group.add(upper);

  // Buah/aksen kuning kecil
  const fruitMat = new THREE.MeshStandardMaterial({ color: COLORS.yellow, flatShading: true, roughness: 0.9 });
  const fruitGeo = new THREE.SphereGeometry(0.12, 5, 5);
  [
    [0.6, 2.1, 0.4],
    [-0.5, 2.5, -0.5],
    [0.2, 2.9, 0.55],
  ].forEach(([x, y, z]) => {
    const f = new THREE.Mesh(fruitGeo, fruitMat);
    f.position.set(x, y, z);
    f.castShadow = true;
    group.add(f);
  });

  group.scale.setScalar(scale);
  return group;
}

function createHouse() {
  const group = new THREE.Group();

  const wallMat = new THREE.MeshStandardMaterial({
    color: COLORS.houseWall,
    roughness: 1,
    flatShading: true,
  });
  const roofMat = new THREE.MeshStandardMaterial({
    color: 0xc0502f, // terakota/oranye bata
    roughness: 0.95,
    flatShading: true,
  });
  const ridgeMat = new THREE.MeshStandardMaterial({
    color: 0x8e3a20, // wuwungan lebih gelap
    roughness: 1,
    flatShading: true,
  });
  const doorMat = new THREE.MeshStandardMaterial({
    color: 0x5a3a24, // coklat tua
    roughness: 1,
    flatShading: true,
  });
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0xf2ede6, // bingkai putih
    roughness: 1,
    flatShading: true,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x9fd3ea, // kaca biru muda
    roughness: 0.4,
    metalness: 0.05,
    flatShading: true,
  });
  const knobMat = new THREE.MeshStandardMaterial({
    color: COLORS.yellow,
    roughness: 0.6,
    flatShading: true,
  });
  const chimneyMat = new THREE.MeshStandardMaterial({
    color: 0x9a9a96, // abu-abu
    roughness: 1,
    flatShading: true,
  });

  // Badan rumah
  const body = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.4, 3.4), wallMat);
  body.position.y = 1.2;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // --- Atap pelana (prisma segitiga) ---
  // Overhang 0.3 di semua sisi: lebar 4.8, kedalaman 4.0
  const roofW = 4.8;
  const roofD = 4.0;
  const roofH = 1.5;
  const baseY = 2.38; // sedikit masuk ke dinding agar tidak ada gap/z-fighting

  const shape = new THREE.Shape();
  shape.moveTo(-roofW / 2, 0);
  shape.lineTo(roofW / 2, 0);
  shape.lineTo(0, roofH);
  shape.closePath();

  // Extrude sepanjang Z, lalu geser agar center di Z dan duduk di baseY
  const roofGeo = new THREE.ExtrudeGeometry(shape, { depth: roofD, bevelEnabled: false });
  roofGeo.translate(0, baseY, -roofD / 2);
  roofGeo.computeVertexNormals();

  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.castShadow = true;
  roof.receiveShadow = true;
  group.add(roof);

  // Wuwungan tipis di puncak atap
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, roofD + 0.1), ridgeMat);
  ridge.position.set(0, baseY + roofH + 0.04, 0);
  ridge.castShadow = true;
  ridge.receiveShadow = true;
  group.add(ridge);

  // Cerobong kecil di salah satu sisi atap
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.0, 0.55), chimneyMat);
  chimney.position.set(1.1, baseY + 0.95, -0.5);
  chimney.castShadow = true;
  chimney.receiveShadow = true;
  group.add(chimney);

  const chimneyCap = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.14, 0.75), ridgeMat);
  chimneyCap.position.set(1.1, baseY + 1.48, -0.5);
  chimneyCap.castShadow = true;
  group.add(chimneyCap);

  // --- Pintu (coklat tua + gagang kuning) ---
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.35, 0.1), doorMat);
  door.position.set(0, 0.675, 1.73);
  door.castShadow = true;
  group.add(door);

  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.45, 0.06), frameMat);
  doorFrame.position.set(0, 0.7, 1.71);
  group.add(doorFrame);

  // Re-add door in front of frame visual (frame as border behind)
  door.position.set(0, 0.675, 1.74);

  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), knobMat);
  knob.position.set(0.28, 0.68, 1.8);
  group.add(knob);

  // --- Jendela (bingkai putih + kaca biru muda) ---
  function createWindow(x, y, z) {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.8, 0.08), frameMat);
    frame.position.set(x, y, z);
    group.add(frame);

    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.58, 0.1), glassMat);
    glass.position.set(x, y, z + 0.01);
    group.add(glass);

    // Palang jendela
    const barV = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.62, 0.12), frameMat);
    barV.position.set(x, y, z + 0.015);
    group.add(barV);
    const barH = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, 0.12), frameMat);
    barH.position.set(x, y, z + 0.015);
    group.add(barH);
  }

  createWindow(-1.15, 1.45, 1.71);
  createWindow(1.15, 1.45, 1.71);

  // Collider AABB (footprint dinding, sama seperti sebelumnya)
  const collider = {
    type: "box",
    minX: -7 - 2.3,
    maxX: -7 + 2.3,
    minZ: -7 - 1.9,
    maxZ: -7 + 1.9,
  };

  return { group, collider };
}

function createTable() {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    color: COLORS.wood,
    roughness: 1,
    flatShading: true,
  });
  const topMat = new THREE.MeshStandardMaterial({
    color: 0xd8b98a,
    roughness: 1,
    flatShading: true,
  });

  // Papan meja
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.18, 1.4), topMat);
  top.position.y = 1.0;
  top.castShadow = true;
  top.receiveShadow = true;
  group.add(top);

  // Kaki meja
  const legGeo = new THREE.BoxGeometry(0.14, 1.0, 0.14);
  const legPositions = [
    [-0.95, 0.5, -0.55],
    [0.95, 0.5, -0.55],
    [-0.95, 0.5, 0.55],
    [0.95, 0.5, 0.55],
  ];
  legPositions.forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, woodMat);
    leg.position.set(x, y, z);
    leg.castShadow = true;
    leg.receiveShadow = true;
    group.add(leg);
  });

  // Collider AABB (posisi akan di-offset saat dipasang, jadi simpan ukuran lokal)
  const collider = {
    type: "box",
    minX: 5.5 - 1.25,
    maxX: 5.5 + 1.25,
    minZ: 1.5 - 0.85,
    maxZ: 1.5 + 0.85,
  };

  return { group, collider };
}

function createChair() {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    color: COLORS.wood,
    roughness: 1,
    flatShading: true,
  });
  const seatMat = new THREE.MeshStandardMaterial({
    color: 0xcfa97a,
    roughness: 1,
    flatShading: true,
  });

  // Dudukan
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.9), seatMat);
  seat.position.y = 0.55;
  seat.castShadow = true;
  seat.receiveShadow = true;
  group.add(seat);

  // Sandaran
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.12), woodMat);
  back.position.set(0, 1.05, -0.39);
  back.castShadow = true;
  back.receiveShadow = true;
  group.add(back);

  // Kaki
  const legGeo = new THREE.BoxGeometry(0.1, 0.55, 0.1);
  [
    [-0.35, 0.275, -0.35],
    [0.35, 0.275, -0.35],
    [-0.35, 0.275, 0.35],
    [0.35, 0.275, 0.35],
  ].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, woodMat);
    leg.position.set(x, y, z);
    leg.castShadow = true;
    group.add(leg);
  });

  return { group };
}

// Helper collider box dari pusat + half-size
function makeBoxCollider(cx, cz, hw, hd) {
  return { type: "box", minX: cx - hw, maxX: cx + hw, minZ: cz - hd, maxZ: cz + hd };
}

function createStones(scene) {
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xb9b7ad,
    roughness: 1,
    flatShading: true,
  });
  const stones = [
    { x: 2.2, z: -5.5, s: 0.35 },
    { x: 2.8, z: -5.0, s: 0.22 },
    { x: -2.5, z: 5.2, s: 0.3 },
  ];
  stones.forEach((st) => {
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(st.s, 0), stoneMat);
    stone.position.set(st.x, st.s * 0.5, st.z);
    stone.rotation.set(Math.random(), Math.random(), Math.random());
    stone.castShadow = true;
    stone.receiveShadow = true;
    scene.add(stone);
  });
}
