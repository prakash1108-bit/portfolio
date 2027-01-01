import { useEffect, useRef } from 'react';

/**
 * Point 5 — Three.js hero.
 * Real WebGL scene (code-split via dynamic import so three.js is not in the
 * main bundle): glass icosahedron core, wireframe shell, orbit rings,
 * floating labelled tech cards and sparse particles.
 * 60-30-10: paper structure, burnt orange only on the core / one card / a
 * few particles. Pointer parallax with lerped tilt; pauses offscreen and
 * when the tab is hidden; DPR capped; reduced-motion renders a still frame.
 */
export default function HeroScene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      let THREE: typeof import('three');
      try {
        THREE = await import('three');
      } catch {
        return; // chips remain as the fallback visual
      }
      if (disposed) return;

      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const coarse = matchMedia('(pointer: coarse)').matches;

      let renderer: import('three').WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, coarse ? 1.5 : 1.75));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 0, 9);

      const PAPER = new THREE.Color('#f5efe6');
      const ACCENT = new THREE.Color('#ff6b2c');

      scene.add(new THREE.AmbientLight(PAPER, 0.55));
      const key = new THREE.DirectionalLight(PAPER, 2.2);
      key.position.set(4, 5, 6);
      scene.add(key);
      const rim = new THREE.PointLight(ACCENT, 18, 30);
      rim.position.set(-4, -2, 3);
      scene.add(rim);

      const world = new THREE.Group();
      scene.add(world);

      const disposables: { dispose: () => void }[] = [];
      const track = <T extends { dispose: () => void }>(x: T): T => {
        disposables.push(x);
        return x;
      };

      // Glass core + wireframe shell + glowing centre
      const coreGeo = track(new THREE.IcosahedronGeometry(1.55, 1));
      const glass = new THREE.Mesh(
        coreGeo,
        track(new THREE.MeshPhysicalMaterial({
          color: PAPER, transparent: true, opacity: 0.14, roughness: 0.12,
          metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.25, flatShading: true,
        })),
      );
      world.add(glass);

      const shell = new THREE.LineSegments(
        track(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.58, 1))),
        track(new THREE.LineBasicMaterial({ color: PAPER, transparent: true, opacity: 0.5 })),
      );
      world.add(shell);

      const heart = new THREE.Mesh(
        track(new THREE.IcosahedronGeometry(0.52, 0)),
        track(new THREE.MeshStandardMaterial({
          color: ACCENT, emissive: ACCENT, emissiveIntensity: 1.6,
          roughness: 0.3, flatShading: true,
        })),
      );
      world.add(heart);

      // Orbit rings
      const rings: import('three').Mesh[] = [];
      [
        { r: 2.45, tube: 0.012, tilt: 1.15, op: 0.35, col: PAPER },
        { r: 2.8, tube: 0.01, tilt: 1.35, op: 0.2, col: PAPER },
        { r: 2.62, tube: 0.016, tilt: 0.95, op: 0.55, col: ACCENT },
      ].forEach(({ r, tube, tilt, op, col }) => {
        const ring = new THREE.Mesh(
          track(new THREE.TorusGeometry(r, tube, 8, 160)),
          track(new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op })),
        );
        ring.rotation.x = tilt;
        ring.rotation.y = tilt * 0.4;
        rings.push(ring);
        world.add(ring);
      });

      // Floating glass tech cards (canvas-texture labels, no external assets)
      const cardTexture = (label: string, sub: string, accent: boolean) => {
        const c = document.createElement('canvas');
        c.width = 512; c.height = 288;
        const g = c.getContext('2d')!;
        const rr = (x: number, y: number, w: number, h: number, r: number) => {
          g.beginPath();
          g.moveTo(x + r, y);
          g.arcTo(x + w, y, x + w, y + h, r);
          g.arcTo(x + w, y + h, x, y + h, r);
          g.arcTo(x, y + h, x, y, r);
          g.arcTo(x, y, x + w, y, r);
          g.closePath();
        };
        rr(6, 6, 500, 276, 36);
        g.fillStyle = 'rgba(23,20,16,0.92)';
        g.fill();
        g.strokeStyle = accent ? 'rgba(255,107,44,0.9)' : 'rgba(245,239,230,0.35)';
        g.lineWidth = 3;
        g.stroke();
        g.fillStyle = accent ? '#ff6b2c' : '#f5efe6';
        g.beginPath(); g.arc(64, 76, 14, 0, 7); g.fill();
        g.fillStyle = '#f5efe6';
        g.font = '700 64px "Space Grotesk", sans-serif';
        g.fillText(label, 48, 176);
        g.fillStyle = 'rgba(245,239,230,0.62)';
        g.font = '500 36px "JetBrains Mono", monospace';
        g.fillText(sub, 50, 236);
        const tex = new THREE.CanvasTexture(c);
        tex.anisotropy = 4;
        tex.colorSpace = THREE.SRGBColorSpace;
        return track(tex);
      };

      const CARDS = [
        { label: 'Laravel', sub: 'REST APIs', pos: [-2.45, 1.5, 0.4], accent: false },
        { label: 'React', sub: 'TypeScript UI', pos: [2.5, 1.3, 0.2], accent: false },
        { label: 'Node.js', sub: 'NestJS services', pos: [-2.5, -1.4, 0.1], accent: false },
        { label: 'RAG', sub: 'pgvector search', pos: [2.45, -1.55, 0.5], accent: true },
        { label: 'MySQL', sub: 'PostgreSQL', pos: [0.1, 2.55, -0.6], accent: false },
      ] as const;
      const cardGeo = track(new THREE.BoxGeometry(1.72, 0.97, 0.06));
      const cardEdge = track(new THREE.EdgesGeometry(cardGeo));
      const cards = CARDS.map(({ label, sub, pos, accent }, i) => {
        const face = track(new THREE.MeshBasicMaterial({ map: cardTexture(label, sub, accent), transparent: true }));
        const side = track(new THREE.MeshStandardMaterial({ color: '#171410', roughness: 0.4, metalness: 0.2 }));
        const mesh = new THREE.Mesh(cardGeo, [side, side, side, side, face, side]);
        mesh.position.set(pos[0], pos[1], pos[2]);
        const edge = new THREE.LineSegments(
          cardEdge,
          track(new THREE.LineBasicMaterial({
            color: accent ? ACCENT : PAPER, transparent: true, opacity: accent ? 0.8 : 0.3,
          })),
        );
        mesh.add(edge);
        mesh.userData = { baseY: pos[1], phase: i * 1.37 };
        world.add(mesh);
        return mesh;
      });

      // Sparse particles — mostly paper, a few accent (60-30-10)
      const COUNT = coarse ? 140 : 260;
      const pos = new Float32Array(COUNT * 3);
      const col = new Float32Array(COUNT * 3);
      for (let i = 0; i < COUNT; i++) {
        const r = 3.1 + Math.random() * 2.4;
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        pos.set([
          r * Math.sin(ph) * Math.cos(th),
          r * Math.cos(ph) * 0.82,
          r * Math.sin(ph) * Math.sin(th) - 1.2,
        ], i * 3);
        const c = Math.random() < 0.12 ? ACCENT : PAPER;
        col.set([c.r, c.g, c.b], i * 3);
      }
      const pGeo = track(new THREE.BufferGeometry());
      pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const particles = new THREE.Points(
        pGeo,
        track(new THREE.PointsMaterial({
          size: 0.045, vertexColors: true, transparent: true, opacity: 0.75,
          depthWrite: false,
        })),
      );
      world.add(particles);

      // Pointer parallax (lerped) — relative to the hero visual, not window
      let tx = 0, ty = 0, px = 0, py = 0;
      const onMove = (e: PointerEvent) => {
        const r = cv.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      };
      const onLeave = () => { tx = 0; ty = 0; };
      if (!coarse && !reduced) {
        addEventListener('pointermove', onMove, { passive: true });
        document.documentElement.addEventListener('pointerleave', onLeave);
      }

      const resize = () => {
        const r = cv.getBoundingClientRect();
        const s = Math.max(240, Math.round(r.width));
        renderer.setSize(s, s, false);
        camera.aspect = 1;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(cv);

      let raf = 0;
      let running = false;
      let visible = true;
      const clock = new THREE.Clock();

      const frame = () => {
        if (!running) return;
        raf = requestAnimationFrame(frame);
        const t = clock.getElapsedTime();
        px += (tx - px) * 0.045;
        py += (ty - py) * 0.045;

        world.rotation.y = px * 0.42 + Math.sin(t * 0.22) * 0.08;
        world.rotation.x = py * 0.3 + Math.cos(t * 0.18) * 0.05;
        world.position.y = Math.sin(t * 0.7) * 0.08;

        glass.rotation.y = t * 0.16;
        glass.rotation.x = t * 0.07;
        shell.rotation.copy(glass.rotation);
        heart.rotation.y = -t * 0.45;
        heart.rotation.z = t * 0.2;
        const pulse = 1 + Math.sin(t * 2.1) * 0.07;
        heart.scale.setScalar(pulse);
        rim.intensity = 16 + Math.sin(t * 2.1) * 5;

        rings[0].rotation.z = t * 0.12;
        rings[1].rotation.z = -t * 0.08;
        rings[2].rotation.z = t * 0.18;
        particles.rotation.y = t * 0.025;

        cards.forEach((card, i) => {
          card.position.y = card.userData.baseY + Math.sin(t * 0.9 + card.userData.phase) * 0.13;
          card.rotation.y = -px * 0.35 + Math.sin(t * 0.5 + i) * 0.07;
          card.rotation.x = py * 0.22;
        });

        camera.position.x = px * 0.55;
        camera.position.y = -py * 0.4;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      };

      const start = () => {
        if (running || reduced) return;
        running = true;
        clock.start();
        frame();
      };
      const stop = () => {
        running = false;
        cancelAnimationFrame(raf);
      };
      const sync = () => {
        if (visible && !document.hidden) start();
        else stop();
      };

      if (reduced) {
        // Single still frame, no animation loop
        world.rotation.set(0.08, -0.35, 0);
        renderer.render(scene, camera);
      } else {
        const io = new IntersectionObserver(([e]) => {
          visible = e.isIntersecting;
          sync();
        }, { threshold: 0.05 });
        io.observe(cv);
        document.addEventListener('visibilitychange', sync);
        sync();
        cleanup = () => {
          io.disconnect();
          document.removeEventListener('visibilitychange', sync);
        };
      }

      const baseCleanup = cleanup;
      cleanup = () => {
        baseCleanup();
        stop();
        ro.disconnect();
        removeEventListener('pointermove', onMove);
        document.documentElement.removeEventListener('pointerleave', onLeave);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <canvas ref={ref} className="hero-obj" aria-hidden="true" />;
}
