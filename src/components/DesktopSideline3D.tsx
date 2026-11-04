"use client";

import React, { useEffect, useRef, useState } from "react";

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
  topVh: number;
  sideOffsetPx: number;
  scale: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  initAx: number;
  initAy: number;
  initAz: number;
  geometry: GeometryData;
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

function project(
  p: Vec3,
  width: number,
  height: number,
  scale: number,
  fov = 4.2
) {
  const [x, y, z] = p;
  const distance = fov - z;
  const factor = (scale * fov) / Math.max(distance, 1.2);
  return {
    x: width / 2 + x * factor,
    y: height / 2 + y * factor,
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
  return { vertices, edges, accentVertices: 4 };
}

// 2. 4D Tesseract (Nested Hypercube)
function createTesseract(): GeometryData {
  const inner = 0.45;
  const outer = 0.92;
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

  return { vertices, edges, accentVertices: 8 };
}

// 3. Merkaba (Star Tetrahedron — Two Interlocking Tetrahedra)
function createMerkaba(): GeometryData {
  const s = 0.72;
  // Tetrahedron A
  const tetA: Vec3[] = [
    [s, s, s],
    [s, -s, -s],
    [-s, s, -s],
    [-s, -s, s],
  ];
  // Tetrahedron B (Inverted)
  const tetB: Vec3[] = [
    [-s, -s, -s],
    [-s, s, s],
    [s, -s, s],
    [s, s, -s],
  ];

  const vertices: Vec3[] = [...tetA, ...tetB];
  const edges: Edge[] = [
    // Tet A
    [0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3],
    // Tet B
    [4, 5], [4, 6], [4, 7], [5, 6], [5, 7], [6, 7],
  ];
  return { vertices, edges, accentVertices: 4 };
}

// 4. Nested Dual Octahedron
function createDualOctahedron(): GeometryData {
  const r1 = 1.05;
  const r2 = 0.52;
  const vertices: Vec3[] = [
    // Inner
    [r2, 0, 0], [-r2, 0, 0], [0, r2, 0], [0, -r2, 0], [0, 0, r2], [0, 0, -r2],
    // Outer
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
  return { vertices, edges, accentVertices: 6 };
}

// 5. Hexagonal Bipyramid Monolith
function createHexBipyramid(): GeometryData {
  const vertices: Vec3[] = [
    [0, 1.15, 0],  // Top apex
    [0, -1.15, 0], // Bottom apex
  ];
  const ringCount = 6;
  const radius = 0.82;
  for (let i = 0; i < ringCount; i++) {
    const angle = (i / ringCount) * Math.PI * 2;
    vertices.push([Math.cos(angle) * radius, 0, Math.sin(angle) * radius]);
  }
  const edges: Edge[] = [[0, 1]]; // Central spine
  for (let i = 0; i < ringCount; i++) {
    const curr = 2 + i;
    const next = 2 + ((i + 1) % ringCount);
    edges.push([curr, next]); // Equator ring
    edges.push([0, curr]);    // Top apex struts
    edges.push([1, curr]);    // Bottom apex struts
  }
  return { vertices, edges, accentVertices: 2 };
}

// 6. 3D Torus / Spatial Ring Lattice
function createTorusLattice(): GeometryData {
  const vertices: Vec3[] = [];
  const edges: Edge[] = [];
  const majorSegs = 10;
  const minorSegs = 6;
  const R = 0.72;
  const r = 0.32;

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

  return { vertices, edges, accentVertices: 12 };
}

export default function DesktopSideline3D() {
  const [objects, setObjects] = useState<SpawnedObject[]>([]);
  const canvasRefs = useRef<Record<number, HTMLCanvasElement | null>>({});

  // On mount (every page refresh), randomize shapes, positions, scales, and spin vectors
  useEffect(() => {
    const generators = [
      createIcosahedron,
      createTesseract,
      createMerkaba,
      createDualOctahedron,
      createHexBipyramid,
      createTorusLattice,
    ];

    // Shuffle geometry generators using Fisher-Yates
    const shuffled = [...generators];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Generate 2 random vertical slots per side so they never overlap but change on every refresh
    const leftSlots = [
      10 + Math.random() * 26, // Upper-left zone (10% - 36% vh)
      52 + Math.random() * 28, // Lower-left zone (52% - 80% vh)
    ];
    const rightSlots = [
      12 + Math.random() * 26, // Upper-right zone (12% - 38% vh)
      50 + Math.random() * 30, // Lower-right zone (50% - 80% vh)
    ];

    const spawned: SpawnedObject[] = [];
    let idx = 0;

    for (const topVh of leftSlots) {
      spawned.push({
        id: idx,
        side: "left",
        topVh,
        sideOffsetPx: Math.floor(12 + Math.random() * 68),
        scale: 52 + Math.random() * 22,
        rotSpeedX: (Math.random() * 0.6 + 0.35) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeedY: (Math.random() * 0.8 + 0.45) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeedZ: (Math.random() * 0.4 + 0.2) * (Math.random() > 0.5 ? 1 : -1),
        initAx: Math.random() * Math.PI * 2,
        initAy: Math.random() * Math.PI * 2,
        initAz: Math.random() * Math.PI * 2,
        geometry: shuffled[idx % shuffled.length](),
      });
      idx++;
    }

    for (const topVh of rightSlots) {
      spawned.push({
        id: idx,
        side: "right",
        topVh,
        sideOffsetPx: Math.floor(12 + Math.random() * 68),
        scale: 52 + Math.random() * 22,
        rotSpeedX: (Math.random() * 0.6 + 0.35) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeedY: (Math.random() * 0.8 + 0.45) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeedZ: (Math.random() * 0.4 + 0.2) * (Math.random() > 0.5 ? 1 : -1),
        initAx: Math.random() * Math.PI * 2,
        initAy: Math.random() * Math.PI * 2,
        initAz: Math.random() * Math.PI * 2,
        geometry: shuffled[idx % shuffled.length](),
      });
      idx++;
    }

    setObjects(spawned);
  }, []);

  useEffect(() => {
    if (objects.length === 0) return;

    let animId = 0;
    let time = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let scrollOffset = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 1.2;
    };

    const handleScroll = () => {
      scrollOffset = window.scrollY * 0.0025;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    const drawObject = (obj: SpawnedObject) => {
      const canvas = canvasRefs.current[obj.id];
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = 210;

      if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
        ctx.scale(dpr, dpr);
      } else {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      ctx.clearRect(0, 0, size, size);

      const ax =
        obj.initAx + time * obj.rotSpeedX + smoothMouseY + scrollOffset;
      const ay =
        obj.initAy + time * obj.rotSpeedY + smoothMouseX + scrollOffset * 0.7;
      const az = obj.initAz + time * obj.rotSpeedZ;

      const projected = obj.geometry.vertices.map((v, i) => {
        const isAccent = i < (obj.geometry.accentVertices || 0);
        const r = rotate3D(v, ax, ay, az);
        return { ...project(r, size, size, obj.scale), isAccent };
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
          0.16,
          Math.min(0.88, (edge.zAvg + 1.2) / 2.2)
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
        const depthAlpha = Math.max(0.25, Math.min(0.95, (pt.z + 1.2) / 2.2));
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.isAccent ? 2.1 : 1.5, 0, Math.PI * 2);
        ctx.fillStyle = pt.isAccent
          ? `rgba(154, 107, 16, ${depthAlpha})`
          : `rgba(24, 24, 22, ${depthAlpha})`;
        ctx.fill();
      }
    };

    const animate = () => {
      time += 0.008;
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.06;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.06;

      for (const obj of objects) {
        drawObject(obj);
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [objects]);

  return (
    <div
      aria-hidden="true"
      className="hidden lg:block fixed inset-0 pointer-events-none select-none z-0 overflow-hidden"
    >
      {objects.map((obj) => (
        <div
          key={obj.id}
          style={{
            top: `${obj.topVh}vh`,
            ...(obj.side === "left"
              ? { left: `${obj.sideOffsetPx}px` }
              : { right: `${obj.sideOffsetPx}px` }),
          }}
          className="absolute transition-opacity duration-500"
        >
          <canvas
            ref={(el) => {
              canvasRefs.current[obj.id] = el;
            }}
            width={210}
            height={210}
            className="w-[155px] h-[155px] xl:w-[195px] xl:h-[195px] 2xl:w-[210px] 2xl:h-[210px]"
          />
        </div>
      ))}
    </div>
  );
}
