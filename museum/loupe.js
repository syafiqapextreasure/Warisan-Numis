import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/** Attach an optional viewer to an item's dialog content. Returns an idempotent cleanup function. */
export function attachLoupe(content, model, lang = 'ms', hasReverse = false) {
  if (!content || !model?.isObject3D) return () => {};
  const en = lang === 'en' || lang === true;
  const t = (ms, english) => en ? english : ms;
  const dialog = content.closest('dialog');
  const photo = content.querySelector('img.exhibit, img');
  const wrap = document.createElement('section');
  wrap.className = 'specimen-loupe';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'specimen-loupe-toggle';
  toggle.textContent = t('Lihat dalam 3D', 'Examine in 3D');
  toggle.setAttribute('aria-expanded', 'false');
  const panel = document.createElement('div');
  panel.className = 'specimen-loupe-panel';
  panel.hidden = true;
  const instructions = document.createElement('p');
  instructions.className = 'specimen-loupe-instructions';
  instructions.setAttribute('role', 'status');
  instructions.setAttribute('aria-live', 'polite');
  instructions.textContent = t('Seret untuk memutar. Gunakan kekunci anak panah atau butang untuk melihat sisi dan belakang.', 'Drag to rotate. Use the arrow keys or buttons to see the sides and back.');
  const reverseNote = document.createElement('p');
  reverseNote.className = 'specimen-loupe-instructions';
  reverseNote.textContent = t('Foto belakang belum tersedia.', 'Reverse photograph unavailable.');
  reverseNote.hidden = true;
  const viewport = document.createElement('div');
  viewport.className = 'specimen-loupe-viewport';
  viewport.tabIndex = 0;
  viewport.setAttribute('role', 'region');
  viewport.setAttribute('aria-label', t('Model item 3D', '3D item model'));
  const controls = document.createElement('div');
  controls.className = 'specimen-loupe-controls';
  const button = (label, action) => {
    const el = document.createElement('button'); el.type = 'button'; el.textContent = label;
    el.addEventListener('click', action); controls.append(el); return el;
  };
  panel.append(instructions, viewport, controls, reverseNote);
  wrap.append(toggle, panel);
  if (photo) photo.insertAdjacentElement('afterend', wrap); else content.append(wrap);

  let renderer, scene, camera, pivot, resizeObserver, observer, localEnvironment, destroyed = false;
  let pointer = null, yaw = 0, pitch = 0;
  const hadHidden = photo?.hidden;
  function render() {
    if (!renderer || panel.hidden || destroyed) return;
    reverseNote.hidden = hasReverse || Math.cos(yaw) > -.4;
    pivot.rotation.set(pitch, yaw, 0);
    renderer.render(scene, camera);
  }
  function resize() {
    if (!renderer || panel.hidden) return;
    const width = Math.max(1, viewport.clientWidth), height = Math.max(1, viewport.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height; camera.updateProjectionMatrix(); render();
  }
  function rotate(dy, dx = 0) {
    yaw += dy; pitch = THREE.MathUtils.clamp(pitch + dx, -Math.PI / 2.5, Math.PI / 2.5); render();
  }
  button(t('Pusing kiri', 'Rotate left'), () => rotate(-Math.PI / 6));
  button(t('Pusing kanan', 'Rotate right'), () => rotate(Math.PI / 6));
  button(t('Hadapan', 'Front'), () => { yaw = 0; pitch = 0; render(); });
  button(t('Belakang', 'Back'), () => { yaw = Math.PI; pitch = 0; render(); });
  function init() {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute('aria-hidden', 'true'); viewport.append(renderer.domElement);
    scene = new THREE.Scene();
    // Render-target textures belong to their creating WebGL context. Generate
    // a studio environment with this renderer rather than sharing the hall's.
    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    try { localEnvironment = pmrem.fromScene(room, .04); scene.environment = localEnvironment.texture; scene.environmentIntensity = .7; }
    finally { room.dispose(); pmrem.dispose(); }
    scene.add(new THREE.HemisphereLight(0xfff2d3, 0x344337, 1.2));
    const key = new THREE.DirectionalLight(0xffedce, 1.7); key.position.set(3, 4, 5); scene.add(key);
    const fill = new THREE.DirectionalLight(0xdde8ff, .8); fill.position.set(-4, 1, 2); scene.add(fill);
    camera = new THREE.PerspectiveCamera(35, 1, .01, 100); camera.position.set(0, 0, 4.6); camera.lookAt(0, 0, 0);
    // clone(true) creates new transforms while sharing source geometry, materials and textures.
    const copy = model.clone(true); copy.position.set(0, 0, 0); copy.rotation.set(0, 0, 0);
    copy.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(copy), size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    if (!Number.isFinite(size.x + size.y + size.z) || Math.max(size.x, size.y, size.z) <= 0) throw new Error('Empty model');
    const holder = new THREE.Group(); holder.add(copy); holder.position.copy(center).multiplyScalar(-1);
    pivot = new THREE.Group(); pivot.add(holder); pivot.scale.setScalar(2.2 / Math.max(size.x, size.y, size.z)); scene.add(pivot);
    if (typeof ResizeObserver !== 'undefined') { resizeObserver = new ResizeObserver(resize); resizeObserver.observe(viewport); }
    window.addEventListener('resize', resize); resize();
  }
  function toggleView() {
    if (destroyed) return;
    if (!panel.hidden) {
      panel.hidden = true; if (photo) photo.hidden = hadHidden;
      toggle.textContent = t('Lihat dalam 3D', 'Examine in 3D'); toggle.setAttribute('aria-expanded', 'false'); return;
    }
    panel.hidden = false;
    try { if (!renderer) init(); else resize(); }
    catch (error) {
      localEnvironment?.dispose(); localEnvironment = null; renderer?.dispose(); renderer?.domElement.remove(); renderer = null;
      panel.hidden = true; instructions.textContent = t('Paparan 3D tidak tersedia pada peranti ini.', 'The 3D view is unavailable on this device.');
      toggle.disabled = true; toggle.textContent = instructions.textContent; return;
    }
    if (photo) photo.hidden = true;
    toggle.textContent = t('Kembali ke foto', 'Back to photo'); toggle.setAttribute('aria-expanded', 'true');
    resize(); viewport.focus();
  }
  function pointerDown(e) { if (e.button !== 0) return; pointer = { id: e.pointerId, x: e.clientX, y: e.clientY }; viewport.setPointerCapture(e.pointerId); }
  function pointerMove(e) { if (!pointer || e.pointerId !== pointer.id) return; const dx = e.clientX - pointer.x, dy = e.clientY - pointer.y; pointer.x = e.clientX; pointer.y = e.clientY; rotate(dx * .012, dy * .012); }
  function pointerEnd(e) { if (pointer?.id === e.pointerId) pointer = null; }
  function keyDown(e) {
    const steps = { ArrowLeft: [-Math.PI / 12, 0], ArrowRight: [Math.PI / 12, 0], ArrowUp: [0, -Math.PI / 12], ArrowDown: [0, Math.PI / 12] };
    if (steps[e.key]) { e.preventDefault(); e.stopPropagation(); rotate(...steps[e.key]); }
  }
  toggle.addEventListener('click', toggleView);
  viewport.addEventListener('pointerdown', pointerDown); viewport.addEventListener('pointermove', pointerMove);
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) viewport.addEventListener(event, pointerEnd);
  viewport.addEventListener('keydown', keyDown);
  function cleanup() {
    if (destroyed) return; destroyed = true;
    observer?.disconnect(); resizeObserver?.disconnect(); window.removeEventListener('resize', resize);
    dialog?.removeEventListener('close', cleanup);
    toggle.removeEventListener('click', toggleView); viewport.removeEventListener('pointerdown', pointerDown); viewport.removeEventListener('pointermove', pointerMove); viewport.removeEventListener('keydown', keyDown);
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) viewport.removeEventListener(event, pointerEnd);
    if (photo?.isConnected) photo.hidden = hadHidden;
    localEnvironment?.dispose(); localEnvironment = null; renderer?.dispose(); renderer?.forceContextLoss(); renderer?.domElement.remove(); wrap.remove();
  }
  dialog?.addEventListener('close', cleanup, { once: true });
  observer = new MutationObserver(() => { if (!wrap.isConnected || !content.isConnected) cleanup(); });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  return cleanup;
}
