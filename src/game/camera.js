import * as THREE from "three";

/**
 * Kamera third-person: mengikuti pemain dengan smoothing dan bisa diputar horizontal.
 */
export function createCamera() {
  const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );

  // Sudut horizontal kamera mengelilingi pemain (radian)
  let yaw = Math.PI * 0.25; // awal: sedikit dari belakang-kanan
  const pitch = 0.58; // sudut kemiringan ke bawah (radian-ish lewat offset)
  const distance = 11; // jarak dari pemain
  const height = 7.2; // tinggi kamera

  // Posisi lookAt yang di-smooth (sedikit di atas kaki pemain)
  const currentLookAt = new THREE.Vector3(0, 1.1, 0);
  const desiredPosition = new THREE.Vector3();
  const lookTarget = new THREE.Vector3();
  let impact = 0;
  const baseFov = camera.fov;

  // Set posisi awal
  camera.position.set(8, 8, 8);
  camera.lookAt(0, 1, 0);

  function getYaw() {
    return yaw;
  }

  function addYaw(delta) {
    yaw += delta;
  }

  /**
   * Update kamera setiap frame.
   * @param {THREE.Vector3} targetPos - posisi pemain
   * @param {number} dt - delta time
   */
  function update(targetPos, dt) {
    // Hitung posisi kamera yang diinginkan berdasarkan yaw
    const offsetX = Math.sin(yaw) * distance;
    const offsetZ = Math.cos(yaw) * distance;
    desiredPosition.set(targetPos.x + offsetX, targetPos.y + height, targetPos.z + offsetZ);

    // Smoothing posisi kamera (lerp frame-rate independent)
    const posT = 1 - Math.exp(-5 * dt);
    camera.position.lerp(desiredPosition, posT);

    // Smoothing target lookAt
    lookTarget.set(targetPos.x, targetPos.y + 1.1, targetPos.z);
    const lookT = 1 - Math.exp(-6 * dt);
    currentLookAt.lerp(lookTarget, lookT);
    camera.lookAt(currentLookAt);
    if (impact > 0) {
      impact = Math.max(0, impact - dt * 1.7);
      camera.fov = baseFov + impact * 1.4;
      camera.updateProjectionMatrix();
    } else if (camera.fov !== baseFov) {
      camera.fov = baseFov;
      camera.updateProjectionMatrix();
    }
  }

  function addImpact(amount) {
    impact = Math.min(1, impact + amount * (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.2 : 1));
  }

  function resize(width, heightPx) {
    camera.aspect = width / heightPx;
    camera.updateProjectionMatrix();
  }

  return {
    camera,
    getYaw,
    addYaw,
    update,
    resize,
    impact: addImpact,
  };
}
