import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Geometry, Camera, Transform } from 'ogl';
import { FIELD_VERT, FIELD_FRAG } from './shaders';
import { field, consumeRenderRequest } from './fieldState';

/*
 * The single WebGL surface behind the entire page.
 *
 * One geometry, one program, one draw call, no post-processing. OGL rather
 * than Three.js: ~20kb against ~600kb, and this scene needs nothing Three
 * provides. Bloom is deliberately absent — it is the exact point at which
 * this aesthetic turns generic.
 */

const COLD: [number, number, number] = [0.247, 0.749, 0.663]; // #3FBFA9 — canvas only
const HEAT: [number, number, number] = [1.0, 0.353, 0.122]; // #FF5A1F

function qualityTier() {
  const w = window.innerWidth;
  if (w < 768) return { count: 6000, dpr: 1.5, size: 1.5 };
  if (w < 1280) return { count: 18000, dpr: 1.75, size: 1.7 };
  return { count: 40000, dpr: 2, size: 1.9 };
}

export default function FieldCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    let tier = qualityTier();

    let renderer: Renderer;
    try {
      renderer = new Renderer({ alpha: true, antialias: false, dpr: tier.dpr });
    } catch {
      // No WebGL. The DOM carries every piece of information on its own.
      return;
    }
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    host.appendChild(gl.canvas);
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    gl.canvas.style.display = 'block';

    const camera = new Camera(gl, { fov: 45, near: 0.1, far: 120 });
    camera.position.set(0, 0, field.camZ);
    const scene = new Transform();

    // One attribute. Every formation is derived from this seed in the shader,
    // so there are no per-formation position buffers to upload or morph.
    const seeds = new Float32Array(tier.count * 3);
    for (let i = 0; i < tier.count * 3; i++) seeds[i] = Math.random();

    const geometry = new Geometry(gl, { aSeed: { size: 3, data: seeds } });

    const program = new Program(gl, {
      vertex: FIELD_VERT,
      fragment: FIELD_FRAG,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uFormA: { value: 0 },
        uFormB: { value: 0 },
        uMix: { value: 0 },
        uReveal: { value: 0 },
        uSize: { value: tier.size },
        uOpacity: { value: 1 },
        uHeat: { value: 0 },
        uPointer: { value: [0, 0, 0] },
        uPointerOn: { value: 0 },
        uQuery: { value: [0, 0, 0] },
        uGate: { value: 3 },
        uGateOn: { value: 0 },
        uReject: { value: 0 },
        uDisperse: { value: 0 },
        uColdColor: { value: COLD },
        uHeatColor: { value: HEAT },
      },
    });
    // Additive: the field reads as emitted light, and it removes any need to
    // depth-sort 40k transparent points.
    program.setBlendFunc(gl.SRC_ALPHA, gl.ONE);

    const mesh = new Mesh(gl, { mode: gl.POINTS, geometry, program });
    mesh.setParent(scene);

    /* ── sizing ───────────────────────────────────────────── */
    let halfH = 1;
    let halfW = 1;
    const resize = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h);
      camera.perspective({ aspect: w / h });
      halfH = Math.tan((45 * Math.PI) / 360) * field.camZ;
      halfW = halfH * (w / h);
    };
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    };
    resize();
    window.addEventListener('resize', onResize);

    /* ── pointer ──────────────────────────────────────────── */
    const onPointerMove = (e: PointerEvent) => {
      field.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      field.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    if (!coarse && !reduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    /* ── visibility gating ────────────────────────────────── */
    let onscreen = true;
    const io = new IntersectionObserver((entries) => {
      onscreen = entries[0].isIntersecting;
    });
    io.observe(host);
    let tabVisible = !document.hidden;
    const onVisibility = () => {
      tabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);

    /* ── frame ────────────────────────────────────────────── */
    const u = program.uniforms;
    const draw = (time: number) => {
      u.uTime.value = time * 0.001;
      u.uFormA.value = field.formA;
      u.uFormB.value = field.formB;
      u.uMix.value = field.mix;
      u.uReveal.value = field.reveal;
      u.uOpacity.value = field.opacity;
      u.uHeat.value = field.heat;
      u.uPointerOn.value = field.pointerOn;
      u.uPointer.value[0] = field.pointerX * halfW;
      u.uPointer.value[1] = field.pointerY * halfH;
      u.uQuery.value[0] = field.queryX;
      u.uQuery.value[1] = field.queryY;
      u.uQuery.value[2] = field.queryZ;
      u.uGate.value = field.gate;
      u.uGateOn.value = field.gateOn;
      u.uReject.value = field.reject;
      u.uDisperse.value = field.disperse;

      camera.position.z = field.camZ;
      camera.position.y = field.camY;
      scene.rotation.y = field.rotY;

      renderer.render({ scene, camera });
    };

    let raf = 0;

    if (reduced) {
      /*
       * Reduced motion: no loop at all. The field renders exactly one frame
       * whenever a section changes its formation, so the correct static state
       * is always shown and the GPU is otherwise idle.
       */
      field.reveal = 1;
      field.pointerOn = 0;
      const poll = () => {
        raf = requestAnimationFrame(poll);
        if (consumeRenderRequest() > 0) draw(0);
      };
      draw(0);
      raf = requestAnimationFrame(poll);
    } else {
      // Adaptive quality: if the first 60 frames are slow, step down a tier
      // rather than shipping a stuttering field.
      let samples = 0;
      let acc = 0;
      let last = performance.now();
      let downgraded = false;

      const loop = (t: number) => {
        raf = requestAnimationFrame(loop);
        if (!onscreen || !tabVisible) {
          last = t;
          return;
        }

        const dt = t - last;
        last = t;

        if (!downgraded && samples < 60) {
          acc += dt;
          samples++;
          if (samples === 60 && acc / 60 > 22) {
            downgraded = true;
            u.uSize.value = tier.size * 0.85;
            // Halve the drawn points by shrinking the draw range — cheaper and
            // safer than rebuilding buffers mid-flight.
            geometry.setDrawRange(0, Math.floor(tier.count * 0.5));
          }
        }

        // Pointer influence eases in only while the pointer is actually moving
        // over the page, so an idle cursor costs nothing visually.
        const targetPointer = coarse ? 0 : 1;
        field.pointerOn += (targetPointer - field.pointerOn) * 0.04;

        draw(t);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      if (gl.canvas.parentNode === host) host.removeChild(gl.canvas);
      geometry.remove();
      program.remove();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      // layout+paint containment only: `contain: strict` adds size containment,
      // which can collapse this host to zero and take the canvas with it.
      style={{ contain: 'layout paint' }}
    />
  );
}
