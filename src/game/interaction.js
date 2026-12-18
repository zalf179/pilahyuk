import * as THREE from "three";
import { openBinLid, shakeBin } from "./bins.js";
import { facePoint, getHandWorldPosition } from "./player.js";
import { getHold } from "./items.js";

const PICKUP_RADIUS = 1.5;
const BIN_INTERACT_RADIUS = 1.9;

/**
 * Mekanik ambil/buang sampah dengan animasi tangan.
 * State: idle | picking | carrying | throwing
 */
export function createInteraction({ player, bins, spawner, effects, ui, game, audio, cameraRig }) {
  let mode = "idle"; // idle | picking | carrying | throwing
  let carried = null; // { item }
  let throwFlight = null; // { item, from,to,mid,t,duration,bin }
  let actionQueued = false;

  // state picking
  let pick = null; // { item, t, phase:'turn'|'reach'|'lift', itemStartPos }
  // state throwing
  let throwAnim = null; // { item, bin, t, phase, phaseT, released }

  ui.onAction(() => { actionQueued = true; });
  function queueAction() { actionQueued = true; }
  function consumeAction() { if (!actionQueued) return false; actionQueued = false; return true; }
  function clearAction() { actionQueued = false; }

  function getNearestBin(playerPos) {
    let best = null;
    let bestDist = BIN_INTERACT_RADIUS;
    for (const bin of bins) {
      const d = Math.hypot(bin.position.x - playerPos.x, bin.position.z - playerPos.z);
      if (d < bestDist) { bestDist = d; best = bin; }
    }
    return best;
  }

  function isBusy() {
    return mode === "picking" || mode === "throwing";
  }

  function hasActiveThrow() {
    return !!throwFlight || !!throwAnim;
  }

  function beginPickup(item) {
    if (mode !== "idle" || !item) return;
    if (item.state === "carried" || item.state === "throwing" || item.state === "removed") return;

    // langsung dianggap dibawa supaya tidak bisa diambil dua kali
    carried = { item };
    audio?.play("pickup");
    effects.burstPickup(item.group.position);
    item.state = "carried";
    item.outline.visible = false;
    item.shadow.visible = false;

    mode = "picking";
    pick = {
      item,
      t: 0,
      phase: "reach",
      duration: 0.25,
      reachDur: 0.12,
      liftDur: 0.13,
      startWorld: item.group.position.clone(),
      attached: false,
    };
    player.state.mode = "picking";
    player.state.pick = { t: 0, duration: 0.25, phase: "reach" };
    ui.setCarried(item.def.nama);
  }

  function attachItemToHand(item) {
    if (pick?.attached) return;
    const socket = player.parts.handSocket;
    // ambil world transform saat ini lalu reparent ke socket
    const worldPos = new THREE.Vector3();
    const worldQuat = new THREE.Quaternion();
    const worldScale = new THREE.Vector3();
    item.group.getWorldPosition(worldPos);
    item.group.getWorldQuaternion(worldQuat);
    item.group.getWorldScale(worldScale);

    socket.add(item.group);
    // set local ke posisi world yang sama
    socket.updateWorldMatrix(true, false);
    const localPos = socket.worldToLocal(worldPos.clone());
    item.group.position.copy(localPos);
    item.group.quaternion.copy(worldQuat); // akan diperbaiki saat snap
    item.group.scale.copy(worldScale);

    // snap ke hold target
    applyHoldTransform(item);
    if (pick) pick.attached = true;
  }

  function applyHoldTransform(item) {
    const hold = getHold(item.def);
    item.group.position.set(hold.pos[0], hold.pos[1], hold.pos[2]);
    item.group.rotation.set(hold.rot[0], hold.rot[1], hold.rot[2]);
    item.group.scale.setScalar(hold.scale ?? 0.85);
  }

  function beginThrow(bin) {
    if (mode !== "carrying" || !carried || !bin) return;
    mode = "throwing";
    throwAnim = {
      item: carried.item,
      bin,
      t: 0,
      phase: "windup",
      phaseT: 0,
      windupDur: 0.15,
      throwDur: 0.15,
      followDur: 0.2,
      released: false,
    };
    player.state.mode = "throwing";
    player.state.throw = { phase: "windup", phaseT: 0, t: 0 };
  }

  function releaseThrownItem(anim) {
    if (anim.released) return;
    anim.released = true;
    const item = anim.item;
    const scene = player.group.parent;
    if (!scene) return;

    // ambil posisi world dari tangan saat release
    const worldPos = new THREE.Vector3();
    const worldQuat = new THREE.Quaternion();
    item.group.getWorldPosition(worldPos);
    item.group.getWorldQuaternion(worldQuat);

    // lepas dari handSocket ke scene (pertahankan world transform)
    player.parts.handSocket.remove(item.group);
    scene.add(item.group);
    item.group.position.copy(worldPos);
    item.group.quaternion.copy(worldQuat);
    // kembalikan skala mendekati normal untuk flight
    item.group.scale.setScalar(0.85);

    // state game
    carried = null;
    ui.setCarried(null);

    item.state = "throwing";
    const target = new THREE.Vector3(anim.bin.position.x, 1.25, anim.bin.position.z);
    throwFlight = {
      item,
      bin: anim.bin,
      from: worldPos.clone(),
      to: target,
      mid: new THREE.Vector3(
        (worldPos.x + target.x) / 2,
        Math.max(worldPos.y, target.y) + 1.4,
        (worldPos.z + target.z) / 2
      ),
      t: 0,
      duration: 0.5,
    };
    audio?.play("throw");
    openBinLid(anim.bin);
  }

  function resolveThrow(flight) {
    const { item, bin } = flight;
    const correct = item.def.kategori === bin.kategori;

    if (correct) {
      effects.burstCorrect(bin.position.clone());
      const res = game?.onCorrectThrow?.({ nama: item.def.nama, kategori: item.def.kategori });
      const pts = res?.points ?? 100;
      const mult = res?.multiplier ?? 1;
      const bonus = res?.bonusTime ?? 0;
      audio?.play("correct", { multiplier: mult });
      if (bonus > 0) audio?.play("bonus");
      let title = `Benar! ${item.def.nama} masuk ${bin.name}. +${pts}`;
      if (mult > 1) title += ` (x${mult})`;
      let text = "";
      if (bonus > 0) text = `Kombo ${res?.combo ?? 0}! +${Math.round(bonus)} detik`;
      ui.showToast({ type: "ok", title, text });
      ui.showFloatingText?.(`+${pts}`, "good");
    } else {
      shakeBin(bin);
      effects.burstWrong(bin.position.clone());
      audio?.play("wrong");
      cameraRig?.impact?.(0.65);
      const res = game?.onWrongThrow?.({
        nama: item.def.nama,
        kategoriBenar: item.def.kategori,
        kategoriDipilih: bin.kategori,
        tips: item.def.tips,
      });
      if (res?.lives !== undefined && res.lives < 3) audio?.play("life");
      ui.showToast({
        type: "bad",
        title: `Salah! ${item.def.nama} bukan ${bin.name}. -1 nyawa`,
        text: item.def.tips,
      });
      ui.showFloatingText?.("-1 nyawa", "bad");
    }

    spawner.removeItem(item);
  }

  function update(dt, { isTouchDevice, allowInput = true }) {
    const playerPos = player.group.position;

    // 1) Update flight parabola (item yang sudah dilepas)
    if (throwFlight) {
      throwFlight.t += dt / throwFlight.duration;
      const t = Math.min(1, throwFlight.t);
      const a = (1 - t) * (1 - t);
      const b = 2 * (1 - t) * t;
      const c = t * t;
      throwFlight.item.group.position.set(
        a * throwFlight.from.x + b * throwFlight.mid.x + c * throwFlight.to.x,
        a * throwFlight.from.y + b * throwFlight.mid.y + c * throwFlight.to.y,
        a * throwFlight.from.z + b * throwFlight.mid.z + c * throwFlight.to.z
      );
      throwFlight.item.group.rotation.x += dt * 8;
      throwFlight.item.group.rotation.y += dt * 6;
      const s = 1 - t * 0.7;
      throwFlight.item.group.scale.setScalar(Math.max(0.001, s));
      if (t >= 1) {
        const done = throwFlight;
        throwFlight = null;
        resolveThrow(done);
        // kalau gameover tertunda, selesaikan setelah animasi lempar/flight selesai
        if (!throwAnim && !throwFlight) game?.notifyThrowAnimationDone?.();
      }
    }

    // 2) Update picking sequence
    if (mode === "picking" && pick) {
      pick.t += dt;
      // hadap ke item selama reach
      const targetFace = pick.startWorld;
      facePoint(player, targetFace, dt, 12);

      if (pick.phase === "reach") {
        player.state.pick.phase = "reach";
        player.state.pick.t = pick.t;
        player.state.pick.duration = pick.reachDur;
        // di pertengahan reach, snap item ke tangan
        if (pick.t >= pick.reachDur * 0.5 && !pick.attached) {
          attachItemToHand(pick.item);
        }
        // gerakkan item dari posisi world ke hand socket selama reach
        if (!pick.attached) {
          // item masih di world: lerp mendekat ke tangan
          const handWorld = getHandWorldPosition(player, new THREE.Vector3());
          const k = Math.min(1, pick.t / pick.reachDur);
          pick.item.group.position.lerpVectors(pick.startWorld, handWorld, easeOut(k));
        }
        if (pick.t >= pick.reachDur) {
          if (!pick.attached) attachItemToHand(pick.item);
          pick.phase = "lift";
          pick.t = 0;
          player.state.pick = { t: 0, duration: pick.liftDur, phase: "lift" };
        }
      } else if (pick.phase === "lift") {
        player.state.pick.phase = "lift";
        player.state.pick.t = pick.t;
        player.state.pick.duration = pick.liftDur;
        // pastikan item di hold transform
        applyHoldTransform(pick.item);
        if (pick.t >= pick.liftDur) {
          // selesai pickup -> carrying
          pick = null;
          player.state.pick = null;
          player.state.mode = "carrying";
          mode = "carrying";
        }
      }
    }

    // 3) Update throwing sequence
    if (mode === "throwing" && throwAnim) {
      const anim = throwAnim;
      // hadap tong
      facePoint(player, anim.bin.position, dt, 14);
      anim.t += dt;

      if (anim.phase === "windup") {
        anim.phaseT = Math.min(1, anim.t / anim.windupDur);
        player.state.throw = { phase: "windup", phaseT: anim.phaseT, t: anim.t };
        if (anim.t >= anim.windupDur) {
          anim.phase = "throw";
          anim.t = 0;
          anim.phaseT = 0;
        }
      } else if (anim.phase === "throw") {
        anim.phaseT = Math.min(1, anim.t / anim.throwDur);
        player.state.throw = { phase: "throw", phaseT: anim.phaseT, t: anim.t };
        // release di puncak ayunan (sekitar 55% throw)
        if (!anim.released && anim.phaseT >= 0.55) {
          releaseThrownItem(anim);
        }
        if (anim.t >= anim.throwDur) {
          if (!anim.released) releaseThrownItem(anim);
          anim.phase = "follow";
          anim.t = 0;
          anim.phaseT = 0;
        }
      } else if (anim.phase === "follow") {
        anim.phaseT = Math.min(1, anim.t / anim.followDur);
        player.state.throw = { phase: "follow", phaseT: anim.phaseT, t: anim.t };
        if (anim.t >= anim.followDur) {
          // selesai lempar
          throwAnim = null;
          player.state.throw = null;
          player.state.mode = "locomotion";
          mode = "idle"; // carried sudah null saat release
          if (!throwFlight) game?.notifyThrowAnimationDone?.();
        }
      }
    }

    // 4) Jika carrying, pastikan item nempel di hand socket (stabil)
    if (mode === "carrying" && carried && carried.item.state === "carried") {
      // pastikan parent benar
      if (carried.item.group.parent !== player.parts.handSocket) {
        player.parts.handSocket.add(carried.item.group);
      }
      applyHoldTransform(carried.item);
    }

    // 5) Konteks interaksi & action
    const nearBin = getNearestBin(playerPos);
    const canInteract = allowInput && !isBusy() && !throwFlight; // saat flight masih jalan, jangan terima aksi baru
    const nearest = (mode === "idle" && canInteract) ? spawner.getNearestPickup(playerPos, false) : null;
    spawner.setHighlight(nearest);

    const wantsAction = allowInput ? consumeAction() : (clearAction(), false);
    if (wantsAction && canInteract) {
      if (mode === "carrying" && carried) {
        if (nearBin) beginThrow(nearBin);
        // jauh dari tong: abaikan
      } else if (mode === "idle" && nearest) {
        beginPickup(nearest);
      }
    } else if (wantsAction && (isBusy() || throwFlight)) {
      // abaikan input spam saat busy/throwing
    }

    // 6) UI sync dari state akhir
    syncUI({ isTouchDevice, allowInput, nearBin: getNearestBin(playerPos), nearest: (mode === "idle" && canInteract) ? spawner.getNearestPickup(playerPos, false) : null });
  }

  function syncUI({ isTouchDevice, allowInput, nearBin, nearest }) {
    spawner.setHighlight(nearest);

    if (!allowInput) {
      // saat menu/pause/gameover: sembunyikan prompt aksi, tapi biarkan carried indicator apa adanya
      if (!carried && mode === "idle") ui.setCarried(null);
      ui.setPrompt("");
      ui.setAction(isTouchDevice ? (carried ? "Buang" : "Ambil") : null, false);
      return;
    }

    if (throwFlight || mode === "throwing") {
      // saat throw/release, item sudah tidak dibawa
      if (carried) ui.setCarried(carried.item.def.nama); else ui.setCarried(null);
      ui.setPrompt("");
      ui.setAction(isTouchDevice ? (carried ? "Buang" : "Ambil") : null, false);
      return;
    }

    if (mode === "picking") {
      ui.setCarried(carried?.item.def.nama ?? null);
      ui.setPrompt("");
      ui.setAction(isTouchDevice ? "Buang" : null, false);
      return;
    }

    if (mode === "carrying" && carried) {
      ui.setCarried(carried.item.def.nama);
      if (nearBin) {
        ui.setPrompt(isTouchDevice ? "" : `Tekan E untuk buang ke ${nearBin.name}`);
        ui.setAction(isTouchDevice ? "Buang" : null, Boolean(nearBin));
      } else {
        ui.setPrompt("");
        ui.setAction(isTouchDevice ? "Buang" : null, false);
      }
      return;
    }

    ui.setCarried(null);
    if (nearest) {
      ui.setPrompt(isTouchDevice ? "" : "Tekan E untuk ambil");
      ui.setAction(isTouchDevice ? "Ambil" : null, Boolean(nearest));
    } else {
      ui.setPrompt("");
      ui.setAction(isTouchDevice ? "Ambil" : null, false);
    }
  }

  function reset() {
    // batalkan semua state interaksi tanpa melempar error
    actionQueued = false;
    const scene = player.group.parent;

    const held = carried?.item || pick?.item || throwAnim?.item || null;
    if (held) {
      // lepas dari parent apapun
      try {
        const wp = new THREE.Vector3();
        held.group.getWorldPosition(wp);
        held.group.parent?.remove(held.group);
        if (scene) { scene.add(held.group); held.group.position.copy(wp); }
      } catch { /* ignore */ }
      try { spawner.removeItem(held); } catch { /* ignore */ }
    }

    if (throwFlight?.item) {
      try { spawner.removeItem(throwFlight.item); } catch { /* ignore */ }
    }

    carried = null;
    pick = null;
    throwAnim = null;
    throwFlight = null;
    mode = "idle";
    player.state.mode = "locomotion";
    player.state.pick = null;
    player.state.throw = null;
    ui.setCarried(null);
    ui.setPrompt("");
    ui.setAction(null);
  }

  function destroy() {
    reset();
  }

  return {
    update,
    queueAction,
    getCarriedItem: () => carried?.item ?? null,
    getNearestBin,
    isBusy,
    isLocked: () => isBusy() || !!throwFlight, // lock gerak saat pickup/throw/flight
    hasActiveThrow,
    reset,
    destroy,
  };
}

function easeOut(t) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3); }
