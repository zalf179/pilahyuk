import * as THREE from "three";

// Definisi item sampah (disamakan dengan data sampah di web/DB)
export const ITEM_DEFS = [
  // Organik
  { id: "kulit-pisang", nama: "Kulit Pisang", kategori: "organik", jebakan: false,
    tips: "Kulit pisang gampang terurai, jadi aman masuk organik." },
  { id: "daun-kering", nama: "Daun Kering", kategori: "organik", jebakan: false,
    tips: "Daun kering bisa dikompos, masuknya ke organik ya." },
  { id: "sisa-nasi", nama: "Sisa Nasi", kategori: "organik", jebakan: false,
    tips: "Sisa makanan seperti nasi termasuk sampah organik." },
  { id: "kulit-telur", nama: "Kulit Telur", kategori: "organik", jebakan: false,
    tips: "Kulit telur termasuk sisa alami, jadi masuk organik." },
  { id: "ampas-kopi", nama: "Ampas Kopi", kategori: "organik", jebakan: false,
    tips: "Ampas kopi bisa terurai alami, buang ke organik." },
  { id: "kulit-jeruk", nama: "Kulit Jeruk", kategori: "organik", jebakan: false,
    tips: "Kulit buah seperti jeruk termasuk organik, gampang terurai." },
  { id: "ranting-kayu", nama: "Ranting Kayu", kategori: "organik", jebakan: false,
    tips: "Ranting kayu bisa terurai alami, jadi masuk organik." },

  // Anorganik
  { id: "botol-pet", nama: "Botol Plastik PET", kategori: "anorganik", jebakan: false,
    tips: "Botol PET bisa didaur ulang, jadi masuk anorganik." },
  { id: "kaleng-aluminium", nama: "Kaleng Minuman Aluminium", kategori: "anorganik", jebakan: false,
    tips: "Kaleng aluminium bisa dilebur ulang, masuk anorganik ya." },
  { id: "kardus-bekas", nama: "Kardus Bekas", kategori: "anorganik", jebakan: false,
    tips: "Kardus bersih bisa didaur ulang, jadi masuk anorganik." },
  { id: "kertas", nama: "Kertas", kategori: "anorganik", jebakan: false,
    tips: "Kertas bersih/kering bisa didaur ulang, masuk anorganik." },
  { id: "botol-kaca", nama: "Botol Kaca", kategori: "anorganik", jebakan: false,
    tips: "Botol kaca bisa didaur ulang, buang ke anorganik." },
  { id: "kaleng-makanan", nama: "Kaleng Makanan", kategori: "anorganik", jebakan: false,
    tips: "Kaleng makanan bekas (sudah bersih) bisa masuk anorganik." },

  // B3
  { id: "baterai", nama: "Baterai Kering", kategori: "b3", jebakan: true,
    tips: "Baterai mengandung bahan berbahaya, jangan campur sampah biasa." },
  { id: "lampu-neon", nama: "Lampu Neon (TL)", kategori: "b3", jebakan: false,
    tips: "Lampu neon mengandung zat berbahaya, jadi masuk B3." },
  { id: "obat-kedaluwarsa", nama: "Obat Kedaluwarsa", kategori: "b3", jebakan: false,
    tips: "Obat kedaluwarsa termasuk limbah B3, jangan buang sembarangan." },
  { id: "kaleng-semprot", nama: "Kaleng Semprot (Aerosol)", kategori: "b3", jebakan: true,
    tips: "Kaleng semprot masih bertekanan dan mudah terbakar, masuk B3." },
  { id: "charger-rusak", nama: "Charger Rusak", kategori: "b3", jebakan: false,
    tips: "Charger rusak termasuk e-waste, sebaiknya masuk B3." },

  // Residu
  { id: "tisu-bekas", nama: "Tisu Bekas", kategori: "residu", jebakan: true,
    tips: "Tisu bekas sudah terkontaminasi, jadi masuk residu, bukan kertas." },
  { id: "styrofoam", nama: "Styrofoam (EPS)", kategori: "residu", jebakan: true,
    tips: "Styrofoam susah didaur ulang, buangnya ke residu ya." },
  { id: "popok-bekas", nama: "Popok Bekas", kategori: "residu", jebakan: true,
    tips: "Popok bekas terkontaminasi dan sulit diolah, masuk residu." },
  { id: "puntung-rokok", nama: "Puntung Rokok", kategori: "residu", jebakan: false,
    tips: "Puntung rokok kotor dan sulit terurai, masuk residu." },
  { id: "plastik-kresek-kotor", nama: "Plastik Kresek Kotor", kategori: "residu", jebakan: false,
    tips: "Plastik yang sudah kotor berminyak biasanya masuk residu." },
  { id: "masker-bekas", nama: "Masker Bekas", kategori: "residu", jebakan: true,
    tips: "Masker bekas termasuk limbah terkontaminasi, buang ke residu." },
];

// Helper material flat
function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.9, metalness: 0.05, ...opts });
}

// Konfigurasi pegangan per item (offset lokal terhadap handSocket)
// pos:[x,y,z], rot:[x,y,z] (radian), scale
const HOLD = {
  "kulit-pisang":      { pos:[0,-0.02,0.02], rot:[0.2,0.4,0.8],  scale:0.85 },
  "daun-kering":       { pos:[0,-0.02,0.02], rot:[1.2,0.2,0.2],  scale:0.9 },
  "sisa-nasi":         { pos:[0,-0.03,0.02], rot:[0,0,0],        scale:0.9 },
  "kulit-telur":       { pos:[0,-0.03,0.02], rot:[0,0,0.2],      scale:0.9 },
  "ampas-kopi":        { pos:[0,-0.04,0.02], rot:[0,0,0],        scale:0.9 },
  "kulit-jeruk":       { pos:[0,-0.02,0.02], rot:[0.3,0.2,0.4],  scale:0.85 },
  "ranting-kayu":      { pos:[0,-0.02,0.02], rot:[0.2,0.6,1.2],  scale:0.85 },
  "botol-pet":         { pos:[0,-0.08,0.02], rot:[0,0,0],        scale:0.82 },
  "kaleng-aluminium":  { pos:[0,-0.06,0.02], rot:[0,0,0],        scale:0.85 },
  "kardus-bekas":      { pos:[0,-0.06,0.04], rot:[0,0.2,0],      scale:0.78 },
  "kertas":            { pos:[0,-0.02,0.03], rot:[0.2,0.2,0.1],  scale:0.82 },
  "botol-kaca":        { pos:[0,-0.08,0.02], rot:[0,0,0],        scale:0.82 },
  "kaleng-makanan":    { pos:[0,-0.05,0.02], rot:[0,0,0],        scale:0.85 },
  "baterai":           { pos:[0,-0.08,0.02], rot:[0,0,0.2],      scale:0.9 },
  "lampu-neon":        { pos:[0,-0.04,0.02], rot:[0,0.2,1.57],   scale:0.72 },
  "obat-kedaluwarsa":  { pos:[0,-0.06,0.02], rot:[0,0,0],        scale:0.85 },
  "kaleng-semprot":    { pos:[0,-0.08,0.02], rot:[0,0,0],        scale:0.82 },
  "charger-rusak":     { pos:[0,-0.05,0.03], rot:[0.2,0.4,0],    scale:0.85 },
  "tisu-bekas":        { pos:[0,-0.02,0.02], rot:[0,0,0],        scale:0.9 },
  "styrofoam":         { pos:[0,-0.05,0.04], rot:[0,0.2,0],      scale:0.72 },
  "popok-bekas":       { pos:[0,-0.04,0.03], rot:[0,0,0],        scale:0.82 },
  "puntung-rokok":     { pos:[0,-0.01,0.02], rot:[0,0.2,1.2],    scale:1.0 },
  "plastik-kresek-kotor": { pos:[0,-0.04,0.02], rot:[0,0,0],     scale:0.88 },
  "masker-bekas":      { pos:[0,-0.03,0.03], rot:[0.2,0,0],      scale:0.82 },
};
const DEFAULT_HOLD = { pos:[0,-0.04,0.02], rot:[0,0,0], scale:0.85 };

export function getHold(defOrId) {
  const id = typeof defOrId === "string" ? defOrId : defOrId?.id;
  return HOLD[id] || DEFAULT_HOLD;
}

// Cache shared immutable model resources and clone only the lightweight scene graph.
const ITEM_MODEL_CACHE = new Map();

export function createItemModel(def) {
  let template = ITEM_MODEL_CACHE.get(def.id);
  if (!template) {
    template = buildItemModel(def);
    ITEM_MODEL_CACHE.set(def.id, template);
  }
  return template.clone(true);
}

export function disposeItemModelCache() {
  const geometries = new Set();
  const materials = new Set();
  for (const template of ITEM_MODEL_CACHE.values()) {
    template.traverse((obj) => {
      if (obj.geometry) geometries.add(obj.geometry);
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((material) => materials.add(material));
        else materials.add(obj.material);
      }
    });
  }
  geometries.forEach((geometry) => geometry.dispose());
  materials.forEach((material) => material.dispose());
  ITEM_MODEL_CACHE.clear();
}

function buildItemModel(def) {
  const g = new THREE.Group();
  g.userData.itemId = def.id;

  const add = (geo, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.scale.set(sx, sy, sz);
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  };

  switch (def.id) {
    case "kulit-pisang": {
      // pisang lengkung sederhana (3 box)
      const peel = mat(0xf2c94c);
      const tip = mat(0x7a5a2a);
      add(new THREE.BoxGeometry(0.12, 0.12, 0.45), peel, 0, 0.08, 0, 0.25, 0, 0);
      add(new THREE.BoxGeometry(0.1, 0.1, 0.35), peel, 0.09, 0.04, -0.02, 0.35, 0.35, 0.2);
      add(new THREE.BoxGeometry(0.1, 0.1, 0.35), peel, -0.09, 0.04, -0.02, 0.35, -0.35, -0.2);
      add(new THREE.BoxGeometry(0.08, 0.08, 0.08), tip, 0, 0.14, -0.24);
      add(new THREE.BoxGeometry(0.08, 0.08, 0.08), tip, 0, 0.02, 0.24);
      break;
    }
    case "daun-kering": {
      const leaf = mat(0xc58a3a);
      add(new THREE.BoxGeometry(0.34, 0.03, 0.5), leaf, 0, 0.04, 0, 0, 0.2, 0);
      add(new THREE.BoxGeometry(0.06, 0.03, 0.5), mat(0x8a5a2a), 0, 0.05, 0, 0, 0.2, 0);
      add(new THREE.BoxGeometry(0.18, 0.03, 0.2), leaf, 0.12, 0.04, 0.05, 0, 0.8, 0);
      add(new THREE.BoxGeometry(0.18, 0.03, 0.2), leaf, -0.12, 0.04, -0.05, 0, 0.8, 0);
      break;
    }
    case "sisa-nasi": {
      add(new THREE.CylinderGeometry(0.2, 0.24, 0.12, 7), mat(0xf4efe6), 0, 0.06, 0);
      add(new THREE.SphereGeometry(0.16, 6, 5), mat(0xf8f4ea), 0, 0.12, 0, 0, 0, 0, 1, 0.7, 1);
      add(new THREE.SphereGeometry(0.07, 5, 4), mat(0xf8f4ea), 0.12, 0.12, 0.05);
      break;
    }
    case "kulit-telur": {
      const shell = mat(0xf2eadb);
      add(new THREE.SphereGeometry(0.2, 7, 6, 0, Math.PI * 2, 0, Math.PI / 2), shell, 0, 0.05, 0);
      add(new THREE.SphereGeometry(0.18, 6, 5, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xe8dcc8), 0.08, 0.03, 0.06, 0.4, 0.2, 0.1);
      break;
    }
    case "ampas-kopi": {
      add(new THREE.CylinderGeometry(0.22, 0.2, 0.14, 7), mat(0x6b4a2f), 0, 0.07, 0);
      add(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 7), mat(0x4a3322), 0, 0.15, 0);
      break;
    }
    case "kulit-jeruk": {
      const peel = mat(0xf28a1a);
      add(new THREE.SphereGeometry(0.2, 7, 6, Math.PI * 0.1, Math.PI * 1.1, 0, Math.PI), peel, 0, 0.14, 0, 0.2, 0.2, 0.7);
      add(new THREE.SphereGeometry(0.2, 7, 6, Math.PI * 1.2, Math.PI * 0.9, 0, Math.PI), peel, 0.12, 0.08, 0.08, -0.4, 0.5, 0.2);
      add(new THREE.BoxGeometry(0.05, 0.05, 0.05), mat(0x7a8a3a), 0, 0.2, -0.12);
      break;
    }
    case "ranting-kayu": {
      const wood = mat(0x8a5a35);
      add(new THREE.CylinderGeometry(0.045, 0.055, 0.7, 6), wood, 0, 0.07, 0, 0, 0, Math.PI / 2);
      add(new THREE.CylinderGeometry(0.03, 0.04, 0.28, 6), wood, 0.12, 0.1, 0.06, 0.4, 0.5, Math.PI / 2.4);
      add(new THREE.CylinderGeometry(0.025, 0.03, 0.2, 6), wood, -0.18, 0.1, -0.05, -0.3, 0.3, Math.PI / 2.2);
      break;
    }
    case "botol-pet": {
      const blue = mat(0x7fc7ff, { transparent: true, opacity: 0.75, roughness: 0.3 });
      add(new THREE.CylinderGeometry(0.16, 0.18, 0.55, 8), blue, 0, 0.3, 0);
      add(new THREE.CylinderGeometry(0.08, 0.12, 0.14, 8), blue, 0, 0.63, 0);
      add(new THREE.CylinderGeometry(0.09, 0.09, 0.07, 8), mat(0x2f6fb3), 0, 0.73, 0);
      add(new THREE.BoxGeometry(0.2, 0.12, 0.02), mat(0xdff4ff, { transparent: true, opacity: 0.5 }), 0, 0.3, 0.17);
      break;
    }
    case "kaleng-aluminium": {
      const silver = mat(0xc9ced3, { metalness: 0.35, roughness: 0.4 });
      add(new THREE.CylinderGeometry(0.18, 0.18, 0.5, 10), silver, 0, 0.25, 0);
      add(new THREE.CylinderGeometry(0.19, 0.19, 0.04, 10), mat(0xb0b7bd, { metalness: 0.4, roughness: 0.4 }), 0, 0.5, 0);
      add(new THREE.CylinderGeometry(0.19, 0.19, 0.04, 10), mat(0xb0b7bd, { metalness: 0.4, roughness: 0.4 }), 0, 0.02, 0);
      add(new THREE.BoxGeometry(0.22, 0.18, 0.02), mat(0xe06a5a), 0, 0.28, 0.18);
      break;
    }
    case "kardus-bekas": {
      add(new THREE.BoxGeometry(0.55, 0.35, 0.4), mat(0xc79a63), 0, 0.18, 0);
      add(new THREE.BoxGeometry(0.56, 0.04, 0.06), mat(0xd8b98a), 0, 0.2, 0);
      add(new THREE.BoxGeometry(0.06, 0.36, 0.41), mat(0xb8834f), 0, 0.18, 0);
      break;
    }
    case "kertas": {
      add(new THREE.BoxGeometry(0.42, 0.03, 0.55), mat(0xf6f4ef), 0, 0.02, 0, 0, 0.15, 0);
      add(new THREE.BoxGeometry(0.4, 0.03, 0.52), mat(0xece8df), 0.03, 0.05, 0.02, 0, 0.28, 0);
      add(new THREE.BoxGeometry(0.1, 0.04, 0.12), mat(0xded8cc), -0.1, 0.06, -0.1, 0, 0.1, 0);
      break;
    }
    case "botol-kaca": {
      const glass = mat(0x8fd3a8, { transparent: true, opacity: 0.55, roughness: 0.2 });
      add(new THREE.CylinderGeometry(0.16, 0.18, 0.55, 8), glass, 0, 0.28, 0);
      add(new THREE.CylinderGeometry(0.07, 0.11, 0.2, 8), glass, 0, 0.62, 0);
      add(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 8), mat(0x6b6b6b), 0, 0.74, 0);
      break;
    }
    case "kaleng-makanan": {
      const tin = mat(0xb9c2c9, { metalness: 0.3, roughness: 0.5 });
      add(new THREE.CylinderGeometry(0.2, 0.2, 0.32, 10), tin, 0, 0.16, 0);
      add(new THREE.CylinderGeometry(0.205, 0.205, 0.03, 10), mat(0xa8b2ba), 0, 0.32, 0);
      add(new THREE.BoxGeometry(0.32, 0.14, 0.02), mat(0xe28b4a), 0, 0.16, 0.2);
      break;
    }
    case "baterai": {
      add(new THREE.CylinderGeometry(0.12, 0.12, 0.45, 8), mat(0x2f6fb3), 0, 0.24, 0);
      add(new THREE.CylinderGeometry(0.121, 0.121, 0.18, 8), mat(0xd85a4a), 0, 0.42, 0);
      add(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 8), mat(0xf2b705), 0, 0.5, 0);
      add(new THREE.BoxGeometry(0.02, 0.1, 0.01), mat(0xf2b705), 0, 0.25, 0.125);
      add(new THREE.BoxGeometry(0.1, 0.02, 0.01), mat(0xf2b705), 0, 0.25, 0.125);
      break;
    }
    case "lampu-neon": {
      add(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 8), mat(0xf3f6fb, { roughness: 0.3 }), 0, 0.22, 0, 0, 0, Math.PI / 2);
      add(new THREE.CylinderGeometry(0.055, 0.055, 0.08, 8), mat(0xd7dbe2), -0.45, 0.22, 0, 0, 0, Math.PI / 2);
      add(new THREE.CylinderGeometry(0.055, 0.055, 0.08, 8), mat(0xd7dbe2), 0.45, 0.22, 0, 0, 0, Math.PI / 2);
      break;
    }
    case "obat-kedaluwarsa": {
      add(new THREE.BoxGeometry(0.28, 0.4, 0.18), mat(0xf4efe8), 0, 0.2, 0);
      add(new THREE.BoxGeometry(0.3, 0.12, 0.2), mat(0xd85a4a), 0, 0.42, 0);
      add(new THREE.BoxGeometry(0.16, 0.08, 0.01), mat(0x4fa3d1), 0, 0.2, 0.095);
      add(new THREE.BoxGeometry(0.03, 0.12, 0.01), mat(0x4fa3d1), 0, 0.2, 0.1);
      add(new THREE.BoxGeometry(0.12, 0.03, 0.01), mat(0x4fa3d1), 0, 0.2, 0.1);
      break;
    }
    case "kaleng-semprot": {
      add(new THREE.CylinderGeometry(0.16, 0.16, 0.55, 10), mat(0xd35b47), 0, 0.28, 0);
      add(new THREE.CylinderGeometry(0.12, 0.16, 0.1, 10), mat(0xe7e1d8), 0, 0.58, 0);
      add(new THREE.BoxGeometry(0.12, 0.06, 0.16), mat(0x2f2f2f), 0.05, 0.64, 0);
      add(new THREE.BoxGeometry(0.18, 0.16, 0.01), mat(0xf2f0ea), 0, 0.3, 0.165);
      break;
    }
    case "charger-rusak": {
      add(new THREE.BoxGeometry(0.28, 0.35, 0.16), mat(0xf2efe8), 0, 0.22, 0);
      add(new THREE.BoxGeometry(0.05, 0.1, 0.04), mat(0xcfcac2), -0.07, 0.42, 0);
      add(new THREE.BoxGeometry(0.05, 0.1, 0.04), mat(0xcfcac2), 0.07, 0.42, 0);
      // kabel melilit
      add(new THREE.TorusGeometry(0.16, 0.035, 6, 10, Math.PI * 1.5), mat(0x2f2f2f), 0.22, 0.08, 0.05, Math.PI / 2, 0.4, 0);
      add(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 6), mat(0x2f2f2f), 0.35, 0.08, 0.18, 0, 0.4, Math.PI / 2);
      break;
    }
    case "tisu-bekas": {
      const white = mat(0xf3f1ec);
      add(new THREE.IcosahedronGeometry(0.2, 0), white, 0, 0.18, 0);
      add(new THREE.IcosahedronGeometry(0.14, 0), white, 0.16, 0.14, 0.06, 0.4, 0.2, 0);
      add(new THREE.IcosahedronGeometry(0.12, 0), mat(0xe8e3da), -0.14, 0.12, -0.05, 0.2, 0.6, 0.1);
      break;
    }
    case "styrofoam": {
      add(new THREE.BoxGeometry(0.5, 0.28, 0.38), mat(0xf5f5f2), 0, 0.14, 0);
      // detail gerigi/lubang kecil
      add(new THREE.BoxGeometry(0.08, 0.08, 0.4), mat(0xe7e7e2), -0.15, 0.14, 0);
      add(new THREE.BoxGeometry(0.08, 0.08, 0.4), mat(0xe7e7e2), 0.1, 0.1, 0);
      add(new THREE.BoxGeometry(0.52, 0.04, 0.06), mat(0xe7e7e2), 0, 0.28, 0.1);
      break;
    }
    case "popok-bekas": {
      const diaper = mat(0xf4f1ea);
      add(new THREE.SphereGeometry(0.24, 7, 6), diaper, 0, 0.16, 0, 0, 0, 0, 1.1, 0.7, 1);
      add(new THREE.BoxGeometry(0.42, 0.08, 0.26), mat(0xe8e2d8), 0, 0.12, 0);
      add(new THREE.BoxGeometry(0.08, 0.1, 0.3), mat(0xded7ca), -0.2, 0.2, 0, 0, 0, -0.2);
      add(new THREE.BoxGeometry(0.08, 0.1, 0.3), mat(0xded7ca), 0.2, 0.2, 0, 0, 0, 0.2);
      break;
    }
    case "puntung-rokok": {
      add(new THREE.CylinderGeometry(0.05, 0.05, 0.45, 7), mat(0xf2efe8), 0, 0.05, 0, 0, 0, Math.PI / 2);
      add(new THREE.CylinderGeometry(0.052, 0.052, 0.12, 7), mat(0xe0a458), 0.17, 0.05, 0, 0, 0, Math.PI / 2);
      add(new THREE.CylinderGeometry(0.055, 0.055, 0.06, 7), mat(0x555555), -0.24, 0.05, 0, 0, 0, Math.PI / 2);
      add(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 7), mat(0xd95a4a), -0.28, 0.05, 0, 0, 0, Math.PI / 2);
      break;
    }
    case "plastik-kresek-kotor": {
      const bag = mat(0xdedbd3, { transparent: true, opacity: 0.82 });
      add(new THREE.DodecahedronGeometry(0.22, 0), bag, 0, 0.2, 0);
      add(new THREE.BoxGeometry(0.12, 0.18, 0.05), bag, -0.08, 0.42, 0, 0, 0, -0.2);
      add(new THREE.BoxGeometry(0.12, 0.18, 0.05), bag, 0.08, 0.42, 0, 0, 0, 0.2);
      add(new THREE.SphereGeometry(0.08, 5, 4), mat(0x9a7a5a), 0.05, 0.16, 0.12);
      break;
    }
    case "masker-bekas": {
      const mask = mat(0xbfdcf0);
      add(new THREE.BoxGeometry(0.42, 0.24, 0.08), mask, 0, 0.16, 0);
      add(new THREE.BoxGeometry(0.38, 0.03, 0.09), mat(0xeaf4fb), 0, 0.22, 0);
      add(new THREE.BoxGeometry(0.38, 0.03, 0.09), mat(0xeaf4fb), 0, 0.16, 0);
      add(new THREE.BoxGeometry(0.38, 0.03, 0.09), mat(0xeaf4fb), 0, 0.1, 0);
      add(new THREE.BoxGeometry(0.18, 0.03, 0.03), mat(0xf2f2f2), -0.28, 0.18, -0.04, 0, 0.4, 0);
      add(new THREE.BoxGeometry(0.18, 0.03, 0.03), mat(0xf2f2f2), 0.28, 0.18, -0.04, 0, -0.4, 0);
      break;
    }
    default: {
      add(new THREE.BoxGeometry(0.3, 0.3, 0.3), mat(0xcccccc), 0, 0.15, 0);
    }
  }

  return g;
}
