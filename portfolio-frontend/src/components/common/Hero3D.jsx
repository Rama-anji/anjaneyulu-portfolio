import { useEffect, useRef } from "react";

/**
 * Hero3D — a dependency-free real-3D animated banner scene.
 *
 * Renders a rotating globe of glowing particles using genuine 3D math
 * (rotation matrices + perspective projection) on a 2D canvas. The globe
 * rotates on its own and parallax-tilts toward the cursor. Neighboring
 * particles are linked with faint lines for a "network / constellation" feel.
 *
 * No WebGL library required, so it stays light and can't break the build.
 * Respects prefers-reduced-motion (renders a slow, calm version).
 */
export default function Hero3D({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // ---- Build a sphere of points (fibonacci distribution) ----
    const COUNT = 190;
    const R = 1; // unit sphere; scaled at draw time
    const points = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2; // 1 .. -1
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      points.push({
        x: Math.cos(theta) * r * R,
        y: y * R,
        z: Math.sin(theta) * r * R,
      });
    }

    // ---- Precompute near-neighbour edges (sphere is rigid → constant) ----
    const edges = [];
    const LINK_DIST = 0.34; // in unit-sphere space
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dz = points[i].z - points[j].z;
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d < LINK_DIST) edges.push([i, j]);
      }
    }

    // Pointer parallax (targets eased each frame)
    let targetRX = 0;
    let targetRY = 0;
    let rx = 0;
    let ry = 0;

    const onPointerMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetRY = nx * 0.9;
      targetRX = ny * 0.6;
    };
    window.addEventListener("pointermove", onPointerMove);

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let spin = 0;
    let raf;

    const draw = () => {
      spin += reduce ? 0.0012 : 0.0032;
      // ease pointer parallax
      rx += (targetRX - rx) * 0.05;
      ry += (targetRY - ry) * 0.05;

      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height) * (width < 640 ? 0.34 : 0.32);
      const fov = 3.2;

      // Rotation angles
      const ay = spin + ry; // yaw
      const ax = rx; // pitch
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);

      // Project all points
      const proj = new Array(COUNT);
      for (let i = 0; i < COUNT; i++) {
        const p = points[i];
        // rotate Y
        let x = p.x * cosY - p.z * sinY;
        let z = p.x * sinY + p.z * cosY;
        let y = p.y;
        // rotate X
        const y2 = y * cosX - z * sinX;
        const z2 = y * sinX + z * cosX;
        y = y2;
        z = z2;

        const depth = fov / (fov + z); // perspective
        proj[i] = {
          sx: cx + x * scale * depth,
          sy: cy + y * scale * depth,
          depth,
          z,
        };
      }

      ctx.clearRect(0, 0, width, height);

      // Edges (draw first, behind points)
      for (let e = 0; e < edges.length; e++) {
        const a = proj[edges[e][0]];
        const b = proj[edges[e][1]];
        const md = (a.depth + b.depth) / 2;
        const alpha = Math.max(0, (md - 0.72)) * 0.55;
        if (alpha <= 0) continue;
        ctx.strokeStyle = `rgba(96,165,250,${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.6 * md;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Points (sort by depth so near ones draw on top)
      const order = proj
        .map((p, i) => i)
        .sort((i, j) => proj[i].z - proj[j].z);
      for (let k = 0; k < order.length; k++) {
        const p = proj[order[k]];
        const t = (p.depth - 0.6) / 0.8; // 0..1 front-ness
        const size = (1.1 + t * 2.6);
        const alpha = 0.25 + Math.max(0, t) * 0.75;
        // brand blue -> lighter toward front
        const g = Math.floor(140 + t * 90);
        ctx.beginPath();
        ctx.fillStyle = `rgba(59,${g},246,${alpha.toFixed(3)})`;
        ctx.shadowColor = "rgba(59,130,246,0.9)";
        ctx.shadowBlur = 8 * p.depth;
        ctx.arc(p.sx, p.sy, size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
