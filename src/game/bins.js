import * as THREE from "three";

export const BIN_DEFS = [
  { id: "organik", nama: "Organik", label: "ORGANIK", color: 0x2e7d32, icon: "leaf" },
  { id: "anorganik", nama: "Anorganik", label: "ANORGANIK", color: 0xf5a623, icon: "recycle" },
  { id: "b3", nama: "B3", label: "B3", color: 0xc62828, icon: "hazard" },
  { id: "residu", nama: "Residu", label: "RESIDU", color: 0x5a5a5a, icon: "trash" },
];

/**
 * Membuat 4 tong sampah + area pad.
 * Menambahkan collider tong ke colliders.
 */
export function createBins(scene, colliders) {
  const group = new THREE.Group();
  group.name = "bins-area";
  scene.add(group);

  // Posisi berjajar rapi (area mudah dijangkau)
  const baseZ = 9;
  const startX = -4.5;
  const gap = 3.0;

  // Pad/area buang di bawah keempat tong
  const pad = new THREE.Mesh(
    new THREE.BoxGeometry(13.5, 0.12, 3.4),
    new THREE.MeshStandardMaterial({ color: 0xd8ccb0, roughness: 1, flatShading: true })
  );
  pad.position.set(startX + gap * 1.5, 0.06, baseZ);
  pad.receiveShadow = true;
  group.add(pad);

  const padBorder = new THREE.Mesh(
    new THREE.BoxGeometry(13.8, 0.06, 3.7),
    new THREE.MeshStandardMaterial({ color: 0xbba98a, roughness: 1, flatShading: true })
  );
  padBorder.position.set(startX + gap * 1.5, 0.03, baseZ);
  padBorder.receiveShadow = true;
  group.add(padBorder);

  const targetRingGeometry = new THREE.RingGeometry(0.72, 0.82, 28);
  const targetRingMaterial = new THREE.MeshBasicMaterial({ color: 0xffe082, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false });
  const bins = BIN_DEFS.map((def, i) => {
    const x = startX + i * gap;
    const z = baseZ;
    const bin = createBin(def, x, z);
    group.add(bin.group);
    const targetRing = new THREE.Mesh(targetRingGeometry, targetRingMaterial);
    targetRing.rotation.x = -Math.PI / 2;
    targetRing.position.y = 0.13;
    targetRing.visible = false;
    bin.group.add(targetRing);
    bin.targetRing = targetRing;

    // Collider lingkaran kecil (pemain tidak bisa menembus)
    colliders.push({ type: "circle", x, z, r: 0.7 });

    return bin;
  });

  return { group, bins };
}

function createBin(def, x, z) {
  const binGroup = new THREE.Group();
  binGroup.position.set(x, 0, z);

  const bodyMat = new THREE.MeshStandardMaterial({ color: def.color, roughness: 0.85, flatShading: true });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.9, flatShading: true });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xf0eadf, roughness: 0.8, flatShading: true });

  // Badan tong (silinder sedikit mengecil ke bawah)
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.5, 1.1, 10), bodyMat);
  body.position.y = 0.67;
  body.castShadow = true;
  body.receiveShadow = true;
  binGroup.add(body);

  // Bibir atas tong
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.64, 0.1, 10), rimMat);
  rim.position.y = 1.24;
  rim.castShadow = true;
  binGroup.add(rim);

  // Strip warna/aksen di badan (sedikit lebih terang)
  const stripe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.6, 0.55, 0.16, 10),
    new THREE.MeshStandardMaterial({ color: lighten(def.color, 0.18), roughness: 0.8, flatShading: true })
  );
  stripe.position.y = 0.72;
  binGroup.add(stripe);

  // Lubang dalam (gelap)
  const inner = new THREE.Mesh(
    new THREE.CircleGeometry(0.52, 10),
    new THREE.MeshBasicMaterial({ color: 0x1a1a1a })
  );
  inner.rotation.x = -Math.PI / 2;
  inner.position.y = 1.2;
  binGroup.add(inner);

  // Tutup + engsel (pivot di sisi belakang)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 1.3, -0.55); // engsel belakang
  binGroup.add(lidPivot);

  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.08, 1.1), bodyMat);
  lid.position.set(0, 0.04, 0.55); // menutup ke depan
  lid.castShadow = true;
  lid.receiveShadow = true;
  lidPivot.add(lid);

  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.12), darkMat);
  handle.position.set(0, 0.12, 0.72);
  handle.castShadow = true;
  lidPivot.add(handle);

  // Label depan (CanvasTexture) - menghadap ke area main (arah -Z)
  const labelTex = makeLabelTexture(def);
  const labelMat = new THREE.MeshBasicMaterial({ map: labelTex, transparent: true });
  const label = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.72), labelMat);
  label.position.set(0, 0.68, -0.56);
  label.rotation.y = Math.PI;
  binGroup.add(label);

  // State animasi tutup
  const state = { lidOpen: 0, lidTarget: 0, lidTimer: 0, shakeTime: 0, shakeAmp: 0 };

  return {
    def,
    id: def.id,
    name: def.nama,
    kategori: def.id,
    group: binGroup,
    lidPivot,
    state,
    position: new THREE.Vector3(x, 0, z),
    collisionRadius: 0.7,
    interactRadius: 1.9,
  };
}

function makeLabelTexture(def) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 200;
  const ctx = canvas.getContext("2d");
  const colorHex = "#" + def.color.toString(16).padStart(6, "0");

  // background panel
  ctx.fillStyle = "rgba(243,238,226,0.96)";
  roundRect(ctx, 10, 10, 236, 180, 18);
  ctx.fill();

  // border
  ctx.strokeStyle = "#173022";
  ctx.lineWidth = 6;
  roundRect(ctx, 10, 10, 236, 180, 18);
  ctx.stroke();

  // icon
  drawIcon(ctx, def.icon, 128, 62, colorHex);

  // label text
  ctx.fillStyle = "#173022";
  ctx.font = "bold 34px 'DM Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(def.label, 128, 148);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function drawIcon(ctx, icon, x, y, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (icon === "leaf") {
    ctx.beginPath();
    ctx.moveTo(x, y - 34);
    ctx.quadraticCurveTo(x + 34, y - 10, x, y + 34);
    ctx.quadraticCurveTo(x - 34, y - 10, x, y - 34);
    ctx.fill();
    ctx.strokeStyle = "#f3eee2";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, y - 22);
    ctx.lineTo(x, y + 24);
    ctx.stroke();
  } else if (icon === "recycle") {
    ctx.strokeStyle = color;
    ctx.lineWidth = 6;
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((i * Math.PI * 2) / 3);
      ctx.beginPath();
      ctx.moveTo(-18, -18);
      ctx.lineTo(10, -18);
      ctx.lineTo(18, -4);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(10, -18);
      ctx.lineTo(6, -28);
      ctx.moveTo(10, -18);
      ctx.lineTo(20, -22);
      ctx.stroke();
      ctx.restore();
    }
  } else if (icon === "hazard") {
    ctx.beginPath();
    ctx.moveTo(x, y - 34);
    ctx.lineTo(x + 38, y + 30);
    ctx.lineTo(x - 38, y + 30);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f3eee2";
    ctx.font = "bold 42px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("!", x, y + 8);
  } else if (icon === "trash") {
    ctx.fillStyle = color;
    roundRect(ctx, x - 22, y - 18, 44, 50, 6);
    ctx.fill();
    ctx.fillRect(x - 28, y - 26, 56, 8);
    ctx.fillRect(x - 10, y - 34, 20, 8);
    ctx.strokeStyle = "#f3eee2";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x - 10, y - 8); ctx.lineTo(x - 10, y + 20);
    ctx.moveTo(x, y - 8); ctx.lineTo(x, y + 20);
    ctx.moveTo(x + 10, y - 8); ctx.lineTo(x + 10, y + 20);
    ctx.stroke();
  }
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function lighten(hex, amount) {
  const c = new THREE.Color(hex);
  c.lerp(new THREE.Color(0xffffff), amount);
  return c;
}

/**
 * Update animasi tutup & shake tong.
 */
export function updateBins(bins, dt, targetBin = null) {
  for (const bin of bins) {
    if (bin.targetRing) {
      const active = bin === targetBin;
      bin.targetRing.visible = active;
      if (active) {
        bin.targetRing.material.opacity = 0.48 + Math.sin(performance.now() * 0.006) * 0.16;
        bin.targetRing.rotation.z += dt * 0.12;
      }
    }
    const s = bin.state;
    // timer tutup terbuka
    if (s.lidTimer > 0) {
      s.lidTimer -= dt;
      if (s.lidTimer <= 0) s.lidTarget = 0;
    }
    // lerp rotasi tutup (buka ke belakang = rotasi negatif X)
    const targetRot = s.lidTarget;
    s.lidOpen += (targetRot - s.lidOpen) * Math.min(1, dt * 8);
    bin.lidPivot.rotation.x = s.lidOpen;

    // shake
    if (s.shakeTime > 0) {
      s.shakeTime -= dt;
      const t = Math.max(0, s.shakeTime);
      bin.group.position.x = bin.position.x + Math.sin(t * 40) * s.shakeAmp * t;
      if (s.shakeTime <= 0) {
        bin.group.position.x = bin.position.x;
        s.shakeAmp = 0;
      }
    }
  }
}

export function openBinLid(bin) {
  bin.state.lidTarget = -1.15; // buka ke belakang
  bin.state.lidTimer = 0.9; // terbuka sebentar
}

export function shakeBin(bin) {
  bin.state.shakeTime = 0.35;
  bin.state.shakeAmp = 0.18;
}
