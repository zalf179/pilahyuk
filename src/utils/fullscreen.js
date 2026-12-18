function fullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

export function isFullscreen() {
  return Boolean(fullscreenElement());
}

export function isFullscreenSupported() {
  const root = document.documentElement;
  return Boolean(root.requestFullscreen || root.webkitRequestFullscreen);
}

export async function enterFullscreen() {
  if (isFullscreen()) return true;
  if (!isFullscreenSupported()) return false;

  try {
    const root = document.documentElement;
    const request = root.requestFullscreen || root.webkitRequestFullscreen;
    await request.call(root);
    return true;
  } catch {
    // Fullscreen can be denied by browser policy; game navigation still proceeds.
    return false;
  }
}

export async function exitFullscreen() {
  if (!isFullscreen()) return false;

  try {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (!exit) return false;
    await exit.call(document);
    return true;
  } catch {
    return false;
  }
}
