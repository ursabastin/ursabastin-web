"use client";

import React, { useEffect, useRef, useState } from "react";

type Vec3 = [number, number, number];
type Edge = [number, number];

// Rotate a 3D point around X, Y, Z axes
function rotate3D(p: Vec3, ax: number, ay: number, az: number): Vec3 {
  let [x, y, z] = p;

  // Rotate X
  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y1 = y * cosX - z * sinX;
  const z1 = y * sinX + z * cosX;
  y = y1;
  z = z1;

  // Rotate Y
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x2 = x * cosY + z * sinY;
  const z2 = -x * sinY + z * cosY;
  x = x2;
  z = z2;

  // Rotate Z
  const cosZ = Math.cos(az);
  const sinZ = Math.sin(az);
  const x3 = x * cosZ - y * sinZ;
  const y3 = x * sinZ + y * cosZ;

  return [x3, y3, z];
}

// Perspective projection from 3D to 2D canvas coordinates
function project(
  p: Vec3,
  width: number,
  height: number,
  scale: number,
  fov = 4.2
): { x: number; y: number; z: number; factor: number } {
  const [x, y, z] = p;
  const distance = fov - z;
  const factor = (scale * fov) / Math.max(distance, 1.2);
  return {
    x: width / 2 + x * factor,
    y: height / 2 + y * factor,
    z,
    factor,
  };
}

// Build Left Artifact Geometry: Nested Icosahedron + Inner Octahedron Core
function createLeftGeometry(): { vertices: Vec3[]; edges: Edge[]; coreCount: number } {
  const phi = (1 + Math.sqrt(5)) / 2;
  const norm = Math.sqrt(1 + phi * phi);
  const a = 1 / norm;
  const b = phi / norm;

  const icoVertices: Vec3[] = [
    [-a, b, 0],
    [a, b, 0],
    [-a, -b, 0],
    [a, -b, 0],
    [0, -a, b],
    [0, a, b],
    [0, -a, -b],
    [0, a, -b],
    [b, 0, -a],
    [b, 0, a],
    [-b, 0, -a],
    [-b, 0, a],
  ];

  // Inner suspended Octahedron core
  const c = 0.52;
  const coreVertices: Vec3[] = [
    [c, 0, 0],
    [-c, 0, 0],
    [0, c, 0],
    [0, -c, 0],
    [0, 0, c],
    [0, 0, -c],
  ];

  const vertices: Vec3[] = [...coreVertices, ...icoVertices];
  const edges: Edge[] = [];

  // Octahedron core edges
  const coreEdges: Edge[] = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2],
  ];
  edges.push(...coreEdges);

  // Icosahedron outer edges (connect vertices with distance ~ 2*a)
  const offset = coreVertices.length;
  for (let i = 0; i < icoVertices.length; i++) {
    for (let j = i + 1; j < icoVertices.length; j++) {
      const dx = icoVertices[i][0] - icoVertices[j][0];
      const dy = icoVertices[i][1] - icoVertices[j][1];
      const dz = icoVertices[i][2] - icoVertices[j][2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < 1.15) {
        edges.push([offset + i, offset + j]);
      }
    }
  }

  return { vertices, edges, coreCount: coreVertices.length };
}

// Build Right Artifact Geometry: 4D-to-3D Tesseract (Nested Hypercube Projection)
function createRightGeometry(): { vertices: Vec3[]; edges: Edge[]; coreCount: number } {
  const inner = 0.45;
  const outer = 0.92;
  const vertices: Vec3[] = [];

  // First 8: Inner cube
  for (const x of [-inner, inner]) {
    for (const y of [-inner, inner]) {
      for (const z of [-inner, inner]) {
        vertices.push([x, y, z]);
      }
    }
  }

  // Next 8: Outer cube
  for (const x of [-outer, outer]) {
    for (const y of [-outer, outer]) {
      for (const z of [-outer, outer]) {
        vertices.push([x, y, z]);
      }
    }
  }

  const edges: Edge[] = [];

  // Cube edges helper
  const addCubeEdges = (offset: number) => {
    for (let i = 0; i < 8; i++) {
      for (let j = i + 1; j < 8; j++) {
        // Connect if they differ in exactly 1 coordinate
        const diff = (i ^ j);
        if (diff === 1 || diff === 2 || diff === 4) {
          edges.push([offset + i, offset + j]);
        }
      }
    }
  };

  addCubeEdges(0);
  addCubeEdges(8);

  // Dimensional struts connecting inner cube to outer cube
  for (let i = 0; i < 8; i++) {
    edges.push([i, i + 8]);
  }

  return { vertices, edges, coreCount: 8 };
}

export default function DesktopSideline3D() {
  const leftCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const rightCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [telemetryAngle, setTelemetryAngle] = useState("000.0°");

  useEffect(() => {
    const leftGeo = createLeftGeometry();
    const rightGeo = createRightGeometry();

    let animId = 0;
    let time = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let scrollOffset = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.4;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 1.4;
    };

    const handleScroll = () => {
      scrollOffset = window.scrollY * 0.0025;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    const renderArtifact = (
      canvas: HTMLCanvasElement | null,
      geo: { vertices: Vec3[]; edges: Edge[]; coreCount: number },
      ax: number,
      ay: number,
      az: number,
      invertRing: boolean
    ) => {
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = 200;
      const height = 240;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
      } else {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      ctx.clearRect(0, 0, width, height);

      // Subtle architectural crosshairs
      ctx.strokeStyle = "rgba(24, 24, 22, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(width / 2, 16);
      ctx.lineTo(width / 2, height - 16);
      ctx.moveTo(16, height / 2);
      ctx.lineTo(width - 16, height / 2);
      ctx.stroke();

      // Outer orbital threshold ring in 3D
      ctx.beginPath();
      const ringSegments = 48;
      for (let i = 0; i <= ringSegments; i++) {
        const theta = (i / ringSegments) * Math.PI * 2;
        const rx = Math.cos(theta) * 1.15;
        const ry = Math.sin(theta) * 1.15;
        const rz = 0;
        const rotated = rotate3D(
          [rx, ry, rz],
          invertRing ? ax * 0.6 + 0.8 : -ax * 0.6 + 1.1,
          ay * 0.7,
          az * 0.5
        );
        const proj = project(rotated, width, height, 68);
        if (i === 0) ctx.moveTo(proj.x, proj.y);
        else ctx.lineTo(proj.x, proj.y);
      }
      ctx.strokeStyle = "rgba(154, 107, 16, 0.28)";
      ctx.setLineDash([3, 4]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Rotate & project all vertices
      const projected = geo.vertices.map((v, idx) => {
        // Core spins counter to outer shell for depth
        const isCore = idx < geo.coreCount;
        const r = isCore
          ? rotate3D(v, -ax * 1.35, -ay * 1.25, az * 0.9)
          : rotate3D(v, ax, ay, az);
        return { ...project(r, width, height, 68), isCore };
      });

      // Sort edges back-to-front by average Z
      const sortedEdges = geo.edges
        .map(([i, j]) => ({
          i,
          j,
          zAvg: (projected[i].z + projected[j].z) / 2,
          isCoreEdge: i < geo.coreCount && j < geo.coreCount,
          isStrut:
            (i < geo.coreCount && j >= geo.coreCount) ||
            (j < geo.coreCount && i >= geo.coreCount),
        }))
        .sort((a, b) => a.zAvg - b.zAvg);

      // Draw edges
      for (const edge of sortedEdges) {
        const p1 = projected[edge.i];
        const p2 = projected[edge.j];
        const depthAlpha = Math.max(0.18, Math.min(0.92, (edge.zAvg + 1.2) / 2.2));

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);

        if (edge.isCoreEdge) {
          ctx.strokeStyle = `rgba(154, 107, 16, ${depthAlpha * 0.95})`;
          ctx.lineWidth = 1.35;
        } else if (edge.isStrut) {
          ctx.strokeStyle = `rgba(154, 107, 16, ${depthAlpha * 0.45})`;
          ctx.lineWidth = 0.85;
        } else {
          ctx.strokeStyle = `rgba(24, 24, 22, ${depthAlpha * 0.85})`;
          ctx.lineWidth = depthAlpha > 0.55 ? 1.25 : 0.8;
        }
        ctx.stroke();
      }

      // Draw vertices
      for (const pt of projected) {
        const depthAlpha = Math.max(0.25, Math.min(1, (pt.z + 1.2) / 2.2));
        const radius = pt.isCore ? 2.2 : 1.7;

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = pt.isCore
          ? `rgba(154, 107, 16, ${depthAlpha})`
          : `rgba(24, 24, 22, ${depthAlpha})`;
        ctx.fill();
      }
    };

    let frameCounter = 0;
    const animate = () => {
      time += 0.008;
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.06;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.06;

      const ax = time * 0.7 + smoothMouseY + scrollOffset;
      const ay = time * 1.0 + smoothMouseX + scrollOffset * 0.7;
      const az = time * 0.4;

      renderArtifact(leftCanvasRef.current, leftGeo, ax, ay, az, false);
      renderArtifact(
        rightCanvasRef.current,
        rightGeo,
        -ax * 0.85 + 0.5,
        ay * 0.9 + 0.4,
        -az * 0.7,
        true
      );

      frameCounter++;
      if (frameCounter % 12 === 0) {
        const deg = (((ay * 180) / Math.PI) % 360 + 360) % 360;
        setTelemetryAngle(`${deg.toFixed(1).padStart(5, "0")}°`);
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* LEFT DESKTOP SIDELINE 3D ARTIFACT (Hidden on mobile/phone) */}
      <aside
        aria-hidden="true"
        className="hidden lg:flex fixed left-3 xl:left-6 2xl:left-12 top-1/2 -translate-y-1/2 z-10 flex-col items-center pointer-events-none select-none"
      >
        <div className="text-[9px] text-noir-dim tracking-[0.25em] uppercase mb-2 flex items-center space-x-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-noir-ochre/80" />
          <span>SEALED GEOMETRY {"//"} I</span>
        </div>

        <div className="relative border border-noir-border/80 bg-noir-surface/40 backdrop-blur-[2px] p-1">
          {/* Corner ticks */}
          <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-noir-bone" />
          <span className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-noir-bone" />
          <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-noir-bone" />
          <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-noir-bone" />

          <canvas
            ref={leftCanvasRef}
            width={200}
            height={240}
            className="w-[140px] h-[168px] xl:w-[180px] xl:h-[216px] 2xl:w-[200px] 2xl:h-[240px]"
          />
        </div>

        <div className="mt-2 w-full flex items-center justify-between text-[9px] text-noir-dim tracking-widest px-1">
          <span>ICOSAHEDRON CORE</span>
          <span className="text-noir-ochre tabular-nums">{telemetryAngle}</span>
        </div>
      </aside>

      {/* RIGHT DESKTOP SIDELINE 3D ARTIFACT (Hidden on mobile/phone) */}
      <aside
        aria-hidden="true"
        className="hidden lg:flex fixed right-3 xl:right-6 2xl:right-12 top-1/2 -translate-y-1/2 z-10 flex-col items-center pointer-events-none select-none"
      >
        <div className="text-[9px] text-noir-dim tracking-[0.25em] uppercase mb-2 flex items-center space-x-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-noir-ochre/80" />
          <span>SPATIAL FOLD {"//"} II</span>
        </div>

        <div className="relative border border-noir-border/80 bg-noir-surface/40 backdrop-blur-[2px] p-1">
          {/* Corner ticks */}
          <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-noir-bone" />
          <span className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-noir-bone" />
          <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-noir-bone" />
          <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-noir-bone" />

          <canvas
            ref={rightCanvasRef}
            width={200}
            height={240}
            className="w-[140px] h-[168px] xl:w-[180px] xl:h-[216px] 2xl:w-[200px] 2xl:h-[240px]"
          />
        </div>

        <div className="mt-2 w-full flex items-center justify-between text-[9px] text-noir-dim tracking-widest px-1">
          <span>4D TESSERACT</span>
          <span className="text-noir-ochre">LOCKED</span>
        </div>
      </aside>
    </>
  );
}
