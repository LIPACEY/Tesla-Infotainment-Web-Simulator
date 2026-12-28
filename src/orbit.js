// Collect the very first drag, pinch and wheel input even while the model
// is still being fetched. Only the renderer depends on Three.js.
export const DEFAULT_VIEW = Object.freeze({ yaw: 2.337, pitch: 0.404, zoom: 1 });
export const VIEW_LIMITS = { pitchMin: 0.08, pitchMax: 1.12, zoomMin: 0.82, zoomMax: 1.72 };
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));

export function bindOrbit(canvas,stage,onViewChange){
  const scale=()=>canvas.clientWidth/canvas.getBoundingClientRect().width;
  let viewT={...DEFAULT_VIEW};
  const lastReported = { ...viewT };
  function reportView(force = false) {
    const next = { yaw: +viewT.yaw.toFixed(3), pitch: +viewT.pitch.toFixed(3), zoom: +viewT.zoom.toFixed(3) };
    if (!force && next.yaw === lastReported.yaw && next.pitch === lastReported.pitch && next.zoom === lastReported.zoom) return;
    Object.assign(lastReported, next);
    onViewChange?.(next);
  }

  // ---------- interaction: orbit / zoom / pinch / reset ----------
  const pointers = new Map();
  let drag = null;
  let pinch = null;


  function onPointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (stage.classList.contains('is-fallback')) return;
    // Keep the gear-selector gesture along the left edge independent.
    const display=stage.closest('#screen'),rect=display.getBoundingClientRect();
    if((e.clientX-rect.left)*display.offsetWidth/rect.width<=16)return;
    canvas.setPointerCapture?.(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, factor:scale() };
      pinch = null;
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { dist: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), zoom: viewT.zoom };
      drag = null;
    }
    stage.classList.add('is-dragging');
    e.preventDefault();
  }
  function onPointerMove(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const dist = Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
      viewT.zoom = clamp(pinch.zoom * (dist / pinch.dist), VIEW_LIMITS.zoomMin, VIEW_LIMITS.zoomMax);
      reportView();
      e.preventDefault();
      return;
    }
    if (drag && drag.id === e.pointerId) {
      const factor=drag.factor;
      const dx = (e.clientX - drag.x)*factor;
      const dy = (e.clientY - drag.y)*factor;
      drag.x = e.clientX;
      drag.y = e.clientY;
      viewT.yaw -= dx * 0.0062;
      viewT.pitch = clamp(viewT.pitch + dy * 0.0042, VIEW_LIMITS.pitchMin, VIEW_LIMITS.pitchMax);
      reportView();
      e.preventDefault();
    }
  }
  function onPointerEnd(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    try {
      canvas.releasePointerCapture?.(e.pointerId);
    } catch {
      /* noop */
    }
    if (pointers.size === 1) {
      const [[id, p]] = [...pointers.entries()];
      drag = { id, x: p.x, y: p.y, factor:scale() };
      pinch = null;
    } else if (pointers.size === 0) {
      drag = null;
      pinch = null;
      stage.classList.remove('is-dragging');

    }
  }
  function onWheel(e) {
    if (stage.classList.contains('is-fallback')) return;
    e.preventDefault();
    const delta = clamp(e.deltaY, -160, 160);
    viewT.zoom = clamp(viewT.zoom * Math.exp(-delta * 0.0014), VIEW_LIMITS.zoomMin, VIEW_LIMITS.zoomMax);
    reportView();
  }
  function onDoubleClick() {
    if (stage.classList.contains('is-fallback')) return;
    resetView();
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerEnd);
  canvas.addEventListener('pointercancel', onPointerEnd);
  canvas.addEventListener('lostpointercapture', onPointerEnd);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('dblclick', onDoubleClick);

  /** Reset to the default three-quarter front-left showroom view (smoothly animated) */
  function resetView() {
    viewT = { ...DEFAULT_VIEW };
    reportView(true);
  }

  return {resetView};
}
