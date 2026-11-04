"use client";

import React, { useEffect, useRef } from "react";

type Vec3 = [number, number, number];
type Edge = [number, number];

interface GeometryData {
  vertices: Vec3[];
  edges: Edge[];
  accentVertices?: number;
}

interface SpawnedObject {
  id: number;
  side: "left" | "right";
  topRatio: number; // 0.14 to 0.84 of viewport height
  distFromCenterPx: number; // Distance from center X (right beside max-w-3xl column)
  scale: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  initAx: number;
  initAy: number;
  initAz: number;
  geometry: GeometryData;
}

// Normalize all vertices so max distance from origin is exactly 1.0
function normalizeGeometry(geo: GeometryData): GeometryData {
  let maxR = 0;
  for (const [x, y, z] of geo.vertices) {
    const r = Math.sqrt(x * x + y * y + z * z);
    if (r > maxR) maxR = r;
  }
  const scale = maxR > 0 ? 1 / maxR : 1;
  return {
    ...geo,
    vertices: geo.vertices.map(([x, y, z]) => [
      x * scale,
      y * scale,
      z * scale,
    ]),
  };
}

function rotate3D(p: Vec3, ax: number, ay: number, az: number): Vec3 {
  let [x, y, z] = p;

  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y1 = y * cosX - z * sinX;
  const z1 = y * sinX + z * cosX;
  y = y1;
  z = z1;

  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x2 = x * cosY + z * sinY;
  const z2 = -x * sinY + z * cosY;
  x = x2;
  z = z2;

  const cosZ = Math.cos(az);
  const sinZ = Math.sin(az);
  const x3 = x * cosZ - y * sinZ;
  const y3 = x * sinZ + y * cosZ;

  return [x3, y3, z];
}

function projectAt(
  p: Vec3,
  cx: number,
  cy: number,
  scale: number,
  fov = 4.5
) {
  const [x, y, z] = p;
  const distance = fov - z;
  const factor = (scale * fov) / Math.max(distance, 1.5);
  return {
    x: cx + x * factor,
    y: cy + y * factor,
    z,
  };
}

// 1. Icosahedron
function createIcosahedron(): GeometryData {
  const phi = (1 + Math.sqrt(5)) / 2;
  const norm = Math.sqrt(1 + phi * phi);
  const a = 1 / norm;
  const b = phi / norm;

  const vertices: Vec3[] = [
    [-a, b, 0], [a, b, 0], [-a, -b, 0], [a, -b, 0],
    [0, -a, b], [0, a, b], [0, -a, -b], [0, a, -b],
    [b, 0, -a], [b, 0, a], [-b, 0, -a], [-b, 0, a],
  ];
  const edges: Edge[] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const dx = vertices[i][0] - vertices[j][0];
      const dy = vertices[i][1] - vertices[j][1];
      const dz = vertices[i][2] - vertices[j][2];
      if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 1.15) {
        edges.push([i, j]);
      }
    }
  }
  return normalizeGeometry({ vertices, edges, accentVertices: 4 });
}

// 2. 4D Tesseract (Nested Hypercube)
function createTesseract(): GeometryData {
  const inner = 0.48;
  const outer = 1.0;
  const vertices: Vec3[] = [];

  for (const r of [inner, outer]) {
    for (const x of [-r, r]) {
      for (const y of [-r, r]) {
        for (const z of [-r, r]) {
          vertices.push([x, y, z]);
        }
      }
    }
  }

  const edges: Edge[] = [];
  const addCube = (offset: number) => {
    for (let i = 0; i < 8; i++) {
      for (let j = i + 1; j < 8; j++) {
        const diff = i ^ j;
        if (diff === 1 || diff === 2 || diff === 4) {
          edges.push([offset + i, offset + j]);
        }
      }
    }
  };
  addCube(0);
  addCube(8);
  for (let i = 0; i < 8; i++) edges.push([i, i + 8]);

  return normalizeGeometry({ vertices, edges, accentVertices: 8 });
}

// 3. Merkaba (Star Tetrahedron)
function createMerkaba(): GeometryData {
  const s = 1.0;
  const tetA: Vec3[] = [
    [s, s, s],
    [s, -s, -s],
    [-s, s, -s],
    [-s, -s, s],
  ];
  const tetB: Vec3[] = [
    [-s, -s, -s],
    [-s, s, s],
    [s, -s, s],
    [s, s, -s],
  ];

  const vertices: Vec3[] = [...tetA, ...tetB];
  const edges: Edge[] = [
    [0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3],
    [4, 5], [4, 6], [4, 7], [5, 6], [5, 7], [6, 7],
  ];
  return normalizeGeometry({ vertices, edges, accentVertices: 4 });
}

// 4. Nested Dual Octahedron
function createDualOctahedron(): GeometryData {
  const r1 = 1.0;
  const r2 = 0.5;
  const vertices: Vec3[] = [
    [r2, 0, 0], [-r2, 0, 0], [0, r2, 0], [0, -r2, 0], [0, 0, r2], [0, 0, -r2],
    [r1, 0, 0], [-r1, 0, 0], [0, r1, 0], [0, -r1, 0], [0, 0, r1], [0, 0, -r1],
  ];
  const octEdges = (o: number): Edge[] => [
    [o + 0, o + 2], [o + 0, o + 3], [o + 0, o + 4], [o + 0, o + 5],
    [o + 1, o + 2], [o + 1, o + 3], [o + 1, o + 4], [o + 1, o + 5],
    [o + 2, o + 4], [o + 4, o + 3], [o + 3, o + 5], [o + 5, o + 2],
  ];
  const edges: Edge[] = [
    ...octEdges(0),
    ...octEdges(6),
    [0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11],
  ];
  return normalizeGeometry({ vertices, edges, accentVertices: 6 });
}

// 5. Hexagonal Bipyramid Monolith
function createHexBipyramid(): GeometryData {
  const vertices: Vec3[] = [
    [0, 1.0, 0],
    [0, -1.0, 0],
  ];
  const ringCount = 6;
  const radius = 0.72;
  for (let i = 0; i < ringCount; i++) {
    const angle = (i / ringCount) * Math.PI * 2;
    vertices.push([Math.cos(angle) * radius, 0, Math.sin(angle) * radius]);
  }
  const edges: Edge[] = [[0, 1]];
  for (let i = 0; i < ringCount; i++) {
    const curr = 2 + i;
    const next = 2 + ((i + 1) % ringCount);
    edges.push([curr, next]);
    edges.push([0, curr]);
    edges.push([1, curr]);
  }
  return normalizeGeometry({ vertices, edges, accentVertices: 2 });
}

// 6. 3D Torus / Spatial Ring Lattice
function createTorusLattice(): GeometryData {
  const vertices: Vec3[] = [];
  const edges: Edge[] = [];
  const majorSegs = 10;
  const minorSegs = 6;
  const R = 0.68;
  const r = 0.3;

  for (let i = 0; i < majorSegs; i++) {
    const u = (i / majorSegs) * Math.PI * 2;
    for (let j = 0; j < minorSegs; j++) {
      const v = (j / minorSegs) * Math.PI * 2;
      const x = (R + r * Math.cos(v)) * Math.cos(u);
      const y = (R + r * Math.cos(v)) * Math.sin(u);
      const z = r * Math.sin(v);
      vertices.push([x, y, z]);
    }
  }

  for (let i = 0; i < majorSegs; i++) {
    const nextI = (i + 1) % majorSegs;
    for (let j = 0; j < minorSegs; j++) {
      const nextJ = (j + 1) % minorSegs;
      const curr = i * minorSegs + j;
      edges.push([curr, i * minorSegs + nextJ]);
      edges.push([curr, nextI * minorSegs + j]);
    }
  }

  return normalizeGeometry({ vertices, edges, accentVertices: 12 });
}

export default function DesktopSideline3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const generators = [
      createIcosahedron,
      createTesseract,
      createMerkaba,
      createDualOctahedron,
      createHexBipyramid,
      createTorusLattice,
    ];

    // Shuffle geometry generators on every refresh
    const shuffled = [...generators];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Randomized vertical slots on left and right sidelines, positioned close to the middle column
    const leftTops = [
      0.18 + Math.random() * 0.22, // Upper-left (18% - 40% vh)
      0.58 + Math.random() * 0.24, // Lower-left (58% - 82% vh)
    ];
    const rightTops = [
      0.20 + Math.random() * 0.22, // Upper-right (20% - 42% vh)
      0.56 + Math.random() * 0.26, // Lower-right (56% - 82% vh)
    ];

    const objects: SpawnedObject[] = [];
    let idx = 0;

    // Middle column is max-w-3xl (768px -> 384px from center).
    // Placing shapes at 440px–505px from center puts them right alongside the middle column!
    for (const topRatio of leftTops) {
      objects.push({
        id: idx,
        side: "left",
        topRatio,
        distFromCenterPx: Math.floor(440 + Math.random() * 65),
        scale: 52 + Math.random() * 16,
        rotSpeedX: (Math.random() * 0.55 + 0.35) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeedY: (Math.random() * 0.75 + 0.45) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeedZ: (Math.random() * 0.4 + 0.2) * (Math.random() > 0.5 ? 1 : -1),
        initAx: Math.random() * Math.PI * 2,
        initAy: Math.random() * Math.PI * 2,
        initAz: Math.random() * Math.PI * 2,
        geometry: shuffled[idx % shuffled.length](),
      });
      idx++;
    }

    for (const topRatio of rightTops) {
      objects.push({
        id: idx,
        side: "right",
        topRatio,
        distFromCenterPx: Math.floor(440 + Math.random() * 65),
        scale: 52 + Math.random() * 16,
        rotSpeedX: (Math.random() * 0.55 + 0.35) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeedY: (Math.random() * 0.75 + 0.45) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeedZ: (Math.random() * 0.4 + 0.2) * (Math.random() > 0.5 ? 1 : -1),
        initAx: Math.random() * Math.PI * 2,
        initAy: Math.random() * Math.PI * 2,
        initAz: Math.random() * Math.PI * 2,
        geometry: shuffled[idx % shuffled.length](),
      });
      idx++;
    }

    let animId = 0;
    let time = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let scrollOffset = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.1;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 1.1;
    };

    const handleScroll = () => {
      scrollOffset = window.scrollY * 0.0025;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    const animate = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const vw = window.innerWidth;
          const vh = window.innerHeight;

          if (canvas.width !== vw * dpr || canvas.height !== vh * dpr) {
            canvas.width = vw * dpr;
            canvas.height = vh * dpr;
          }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, vw, vh);

          time += 0.008;
          smoothMouseX += (targetMouseX - smoothMouseX) * 0.06;
          smoothMouseY += (targetMouseY - smoothMouseY) * 0.06;

          const centerX = vw / 2;

          for (const obj of objects) {
            // Position right next to the middle column, clamped safely inside the viewport
            const rawOffset = Math.min(obj.distFromCenterPx, centerX - 95);
            const cx =
              obj.side === "left"
                ? centerX - rawOffset
                : centerX + rawOffset;
            const cy = vh * obj.topRatio;

            const ax =
              obj.initAx + time * obj.rotSpeedX + smoothMouseY + scrollOffset;
            const ay =
              obj.initAy +
              time * obj.rotSpeedY +
              smoothMouseX +
              scrollOffset * 0.7;
            const az = obj.initAz + time * obj.rotSpeedZ;

            const projected = obj.geometry.vertices.map((v, i) => {
              const isAccent = i < (obj.geometry.accentVertices || 0);
              const r = rotate3D(v, ax, ay, az);
              return { ...projectAt(r, cx, cy, obj.scale), isAccent };
            });

            const sortedEdges = obj.geometry.edges
              .map(([i, j]) => ({
                i,
                j,
                zAvg: (projected[i].z + projected[j].z) / 2,
                isAccentEdge:
                  projected[i].isAccent && projected[j].isAccent,
              }))
              .sort((a, b) => a.zAvg - b.zAvg);

            for (const edge of sortedEdges) {
              const p1 = projected[edge.i];
              const p2 = projected[edge.j];
              const depthAlpha = Math.max(
                0.18,
                Math.min(0.88, (edge.zAvg + 1.1) / 2.1)
              );

              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);

              if (edge.isAccentEdge) {
                ctx.strokeStyle = `rgba(154, 107, 16, ${depthAlpha * 0.9})`;
                ctx.lineWidth = 1.3;
              } else {
                ctx.strokeStyle = `rgba(24, 24, 22, ${depthAlpha * 0.8})`;
                ctx.lineWidth = depthAlpha > 0.5 ? 1.15 : 0.75;
              }
              ctx.stroke();
            }

            for (const pt of projected) {
              const depthAlpha = Math.max(
                0.25,
                Math.min(0.95, (pt.z + 1.1) / 2.1)
              );
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, pt.isAccent ? 2.1 : 1.5, 0, Math.PI * 2);
              ctx.fillStyle = pt.isAccent
                ? `rgba(154, 107, 16, ${depthAlpha})`
                : `rgba(24, 24, 22, ${depthAlpha})`;
              ctx.fill();
            }
          }
        }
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
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hidden lg:block fixed inset-0 w-screen h-screen pointer-events-none select-none z-0"
    />
  );
}
