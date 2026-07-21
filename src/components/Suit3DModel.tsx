import React, { useRef, useState, useEffect } from "react";
import { Suit } from "../types";
import { Zap, Shield, ShieldAlert, Crosshair, HelpCircle, Eye } from "lucide-react";

interface Suit3DModelProps {
  selectedSuit: Suit;
  weaponsDeployed: boolean;
  flightMode: boolean;
  reactorPower: number; // 0-100
  skin: "default" | "wireframe" | "blueprint" | "hologram";
  onPartsClick: (partName: string, detail: string) => void;
}

// 3D Point representation
interface Point3D {
  x: number;
  y: number;
  z: number;
  group: string; // e.g. "helmet", "faceplate", "eyes", "chest", "reactor", "shoulders", "wings"
}

// 3D Line representing connected indices
interface Line3D {
  a: number;
  b: number;
  group: string;
}

export const Suit3DModel: React.FC<Suit3DModelProps> = ({
  selectedSuit,
  weaponsDeployed,
  flightMode,
  reactorPower,
  skin,
  onPartsClick,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Interaction State
  const rotationRef = useRef({ x: -0.2, y: 0.5 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);
  const [pulse, setPulse] = useState(0);

  // Generate 3D Vertices for a high-tech abstract Iron Man suit
  const getVertices = (): Point3D[] => {
    const pts: Point3D[] = [];

    // HELMET OUTER (Group: "helmet")
    pts.push({ x: -0.6, y: 2.2, z: 0.0, group: "helmet" }); // 0: Top left head
    pts.push({ x: 0.0, y: 2.4, z: 0.1, group: "helmet" });  // 1: Top center head
    pts.push({ x: 0.6, y: 2.2, z: 0.0, group: "helmet" });  // 2: Top right head
    pts.push({ x: -0.7, y: 1.6, z: 0.4, group: "helmet" }); // 3: Left cheek
    pts.push({ x: 0.7, y: 1.6, z: 0.4, group: "helmet" });  // 4: Right cheek
    pts.push({ x: -0.4, y: 1.1, z: 0.5, group: "helmet" }); // 5: Left chin
    pts.push({ x: 0.0, y: 0.9, z: 0.6, group: "helmet" });  // 6: Center chin
    pts.push({ x: 0.4, y: 1.1, z: 0.5, group: "helmet" });  // 7: Right chin

    // FACEPLATE INNER (Group: "faceplate")
    pts.push({ x: -0.4, y: 1.9, z: 0.5, group: "faceplate" }); // 8: Brow left
    pts.push({ x: 0.0, y: 2.0, z: 0.6, group: "faceplate" });  // 9: Brow center
    pts.push({ x: 0.4, y: 1.9, z: 0.5, group: "faceplate" });  // 10: Brow right
    pts.push({ x: -0.45, y: 1.4, z: 0.55, group: "faceplate" }); // 11: Mid-cheek left
    pts.push({ x: 0.45, y: 1.4, z: 0.55, group: "faceplate" });  // 12: Mid-cheek right
    pts.push({ x: -0.2, y: 1.1, z: 0.58, group: "faceplate" }); // 13: Mouth left
    pts.push({ x: 0.2, y: 1.1, z: 0.58, group: "faceplate" });  // 14: Mouth right

    // EYES (Group: "eyes")
    pts.push({ x: -0.35, y: 1.7, z: 0.53, group: "eyes" }); // 15: Eye left in
    pts.push({ x: -0.1, y: 1.7, z: 0.55, group: "eyes" });  // 16: Eye left out
    pts.push({ x: 0.1, y: 1.7, z: 0.55, group: "eyes" });   // 17: Eye right in
    pts.push({ x: 0.35, y: 1.7, z: 0.53, group: "eyes" });  // 18: Eye right out

    // CHESTPLATE & TORSO (Group: "chest")
    pts.push({ x: -1.1, y: 0.7, z: 0.1, group: "chest" });  // 19: Left shoulder
    pts.push({ x: 1.1, y: 0.7, z: 0.1, group: "chest" });   // 20: Right shoulder
    pts.push({ x: -0.9, y: -0.5, z: 0.2, group: "chest" }); // 21: Left ribcage
    pts.push({ x: 0.9, y: -0.5, z: 0.2, group: "chest" });  // 22: Right ribcage
    pts.push({ x: -0.6, y: -1.3, z: 0.1, group: "chest" }); // 23: Left hip
    pts.push({ x: 0.6, y: -1.3, z: 0.1, group: "chest" });  // 24: Right hip
    pts.push({ x: 0.0, y: -1.5, z: 0.2, group: "chest" });  // 25: Waist center

    // ARC REACTOR (Group: "reactor")
    if (selectedSuit.id === "mark-50" || selectedSuit.id === "mark-85") {
      // Nanotech suits have a triangular/trapezoid shaped reactor
      pts.push({ x: 0.0, y: 0.3, z: 0.45, group: "reactor" });   // 26: Top apex
      pts.push({ x: -0.25, y: -0.1, z: 0.42, group: "reactor" }); // 27: Bottom left
      pts.push({ x: 0.25, y: -0.1, z: 0.42, group: "reactor" });  // 28: Bottom right
    } else {
      // Classic suits have circular/hexagonal reactors
      pts.push({ x: -0.18, y: 0.15, z: 0.45, group: "reactor" }); // 26: Circular top left
      pts.push({ x: 0.18, y: 0.15, z: 0.45, group: "reactor" });  // 27: Circular top right
      pts.push({ x: 0.18, y: -0.15, z: 0.45, group: "reactor" }); // 28: Circular bot right
      pts.push({ x: -0.18, y: -0.15, z: 0.45, group: "reactor" });// 29: Circular bot left
    }

    // SHOULDER WEAPON PODS / PADS (Group: "shoulders")
    pts.push({ x: -1.3, y: 0.9, z: -0.1, group: "shoulders" }); // left pad
    pts.push({ x: 1.3, y: 0.9, z: -0.1, group: "shoulders" });  // right pad

    // NANOTECH BACK WINGS / FLIGHT STABILIZERS (Group: "wings") - Morph based on selected suit!
    if (selectedSuit.id === "mark-85") {
      // Six-pointed Lightning Refocuser / wings
      pts.push({ x: -1.8, y: 1.5, z: -0.6, group: "wings" });  // Left upper wing
      pts.push({ x: 1.8, y: 1.5, z: -0.6, group: "wings" });   // Right upper wing
      pts.push({ x: -2.2, y: 0.2, z: -0.5, group: "wings" });  // Left mid wing
      pts.push({ x: 2.2, y: 0.2, z: -0.5, group: "wings" });   // Right mid wing
      pts.push({ x: -1.5, y: -1.0, z: -0.4, group: "wings" }); // Left lower wing
      pts.push({ x: 1.5, y: -1.0, z: -0.4, group: "wings" });  // Right lower wing
    } else if (selectedSuit.id === "mark-50") {
      // Aerodynamic Nano Thrusters
      pts.push({ x: -1.4, y: 1.2, z: -0.5, group: "wings" });
      pts.push({ x: 1.4, y: 1.2, z: -0.5, group: "wings" });
      pts.push({ x: -1.6, y: -0.2, z: -0.4, group: "wings" });
      pts.push({ x: 1.6, y: -0.2, z: -0.4, group: "wings" });
    } else if (selectedSuit.id === "mark-1") {
      // Heavy exhaust fuel tank on the back
      pts.push({ x: -0.4, y: 0.4, z: -0.6, group: "wings" });
      pts.push({ x: 0.4, y: 0.4, z: -0.6, group: "wings" });
      pts.push({ x: -0.4, y: -0.6, z: -0.6, group: "wings" });
      pts.push({ x: 0.4, y: -0.6, z: -0.6, group: "wings" });
    }

    // Add Bulkiest adjustments for Mark I
    if (selectedSuit.id === "mark-1") {
      return pts.map(p => {
        if (p.group === "chest" || p.group === "shoulders") {
          return { ...p, x: p.x * 1.3, y: p.y * 0.95, z: p.z * 1.2 };
        }
        if (p.group === "helmet") {
          return { ...p, x: p.x * 1.15, y: p.y * 1.05 };
        }
        return p;
      });
    }

    // Add sleek aerodynamic stretch for Nanotech/Advanced suits
    if (selectedSuit.id === "mark-50" || selectedSuit.id === "mark-85") {
      return pts.map(p => {
        if (p.group === "helmet" || p.group === "faceplate") {
          return { ...p, x: p.x * 0.9, y: p.y * 1.05, z: p.z * 1.1 };
        }
        if (p.group === "chest") {
          return { ...p, x: p.x * 0.95, y: p.y * 1.05, z: p.z * 0.9 };
        }
        return p;
      });
    }

    return pts;
  };

  // Connect Vertices with Lines
  const getLines = (pts: Point3D[]): Line3D[] => {
    const lines: Line3D[] = [];

    const findIdxByGroupAndRelativeIndex = (group: string, relIdx: number): number => {
      let count = 0;
      for (let i = 0; i < pts.length; i++) {
        if (pts[i].group === group) {
          if (count === relIdx) return i;
          count++;
        }
      }
      return -1;
    };

    // Helper to push index-based lines safely
    const addLine = (g1: string, r1: number, g2: string, r2: number) => {
      const idx1 = findIdxByGroupAndRelativeIndex(g1, r1);
      const idx2 = findIdxByGroupAndRelativeIndex(g2, r2);
      if (idx1 !== -1 && idx2 !== -1) {
        lines.push({ a: idx1, b: idx2, group: g1 });
      }
    };

    // HELMET LINES
    addLine("helmet", 0, "helmet", 1); // top left to top ctr
    addLine("helmet", 1, "helmet", 2); // top ctr to top rt
    addLine("helmet", 0, "helmet", 3); // top left to left cheek
    addLine("helmet", 2, "helmet", 4); // top right to right cheek
    addLine("helmet", 3, "helmet", 5); // left cheek to left chin
    addLine("helmet", 4, "helmet", 7); // right cheek to right chin
    addLine("helmet", 5, "helmet", 6); // left chin to center chin
    addLine("helmet", 7, "helmet", 6); // right chin to center chin

    // FACEPLATE LINES
    addLine("faceplate", 0, "faceplate", 1); // brow left to brow ctr
    addLine("faceplate", 1, "faceplate", 2); // brow ctr to brow rt
    addLine("faceplate", 0, "faceplate", 3); // brow left to mid-cheek left
    addLine("faceplate", 2, "faceplate", 4); // brow right to mid-cheek right
    addLine("faceplate", 3, "faceplate", 5); // mid-cheek left to mouth left
    addLine("faceplate", 4, "faceplate", 6); // mid-cheek right to mouth right
    addLine("faceplate", 5, "faceplate", 6); // mouth center join

    // Connections between helmet and faceplate for mechanical look
    addLine("helmet", 1, "faceplate", 1);
    addLine("helmet", 3, "faceplate", 3);
    addLine("helmet", 4, "faceplate", 4);
    addLine("helmet", 6, "faceplate", 5);
    addLine("helmet", 6, "faceplate", 6);

    // EYES
    addLine("eyes", 0, "eyes", 1);
    addLine("eyes", 2, "eyes", 3);

    // TORSO / CHEST LINES
    addLine("chest", 0, "chest", 1); // shoulder left to shoulder right
    addLine("chest", 0, "chest", 2); // shoulder left to ribs left
    addLine("chest", 1, "chest", 3); // shoulder right to ribs right
    addLine("chest", 2, "chest", 4); // ribs left to hip left
    addLine("chest", 3, "chest", 5); // ribs right to hip right
    addLine("chest", 4, "chest", 6); // hip left to waist center
    addLine("chest", 5, "chest", 6); // hip right to waist center

    // Collar connection (Torso to Helmet)
    addLine("chest", 0, "helmet", 5);
    addLine("chest", 1, "helmet", 7);
    addLine("chest", 6, "chest", 2); // vertical ribs left
    addLine("chest", 6, "chest", 3); // vertical ribs right

    // REACTOR OUTER SHAPE LINES
    const isNano = selectedSuit.id === "mark-50" || selectedSuit.id === "mark-85";
    if (isNano) {
      addLine("reactor", 0, "reactor", 1);
      addLine("reactor", 1, "reactor", 2);
      addLine("reactor", 2, "reactor", 0);
    } else {
      addLine("reactor", 0, "reactor", 1);
      addLine("reactor", 1, "reactor", 2);
      addLine("reactor", 2, "reactor", 3);
      addLine("reactor", 3, "reactor", 0);
    }

    // Connect Reactor to Chest
    const rIdx = findIdxByGroupAndRelativeIndex("reactor", 0);
    const cIdx = findIdxByGroupAndRelativeIndex("chest", 6); // center waist
    if (rIdx !== -1 && cIdx !== -1) {
      lines.push({ a: rIdx, b: cIdx, group: "chest-reactor" });
    }

    // SHOULDERS
    addLine("chest", 0, "shoulders", 0); // left shoulder pad
    addLine("chest", 1, "shoulders", 1); // right shoulder pad

    // WINGS/THRUSTERS IF MOUNTED
    if (selectedSuit.id === "mark-85") {
      addLine("wings", 0, "chest", 0); // left upper wing to shoulder
      addLine("wings", 1, "chest", 1); // right upper wing to shoulder
      addLine("wings", 0, "wings", 2); // upper to mid left
      addLine("wings", 1, "wings", 3); // upper to mid right
      addLine("wings", 2, "wings", 4); // mid to lower left
      addLine("wings", 3, "wings", 5); // mid to lower right
      addLine("wings", 4, "chest", 4); // lower left to hip
      addLine("wings", 5, "chest", 5); // lower right to hip
    } else if (selectedSuit.id === "mark-50") {
      addLine("wings", 0, "chest", 0);
      addLine("wings", 1, "chest", 1);
      addLine("wings", 0, "wings", 2);
      addLine("wings", 1, "wings", 3);
      addLine("wings", 2, "chest", 4);
      addLine("wings", 3, "chest", 5);
    } else if (selectedSuit.id === "mark-1") {
      addLine("wings", 0, "wings", 1);
      addLine("wings", 0, "wings", 2);
      addLine("wings", 1, "wings", 3);
      addLine("wings", 2, "wings", 3);
      addLine("wings", 2, "chest", 4);
      addLine("wings", 3, "chest", 5);
    }

    return lines;
  };

  // Core Render loop on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const render = () => {
      // Clear with alpha background or pure deep gray based on skin
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2 - 20; // slightly raise center for better posture

      // Scaling factors
      const sizeMultiplier = Math.min(width, height) / 4.8;
      const distance = 4.5;

      // Base rotation matrix calculations
      const cosX = Math.cos(rotationRef.current.x);
      const sinX = Math.sin(rotationRef.current.x);
      const cosY = Math.cos(rotationRef.current.y);
      const sinY = Math.sin(rotationRef.current.y);

      // Generate nodes and project
      const rawVertices = getVertices();
      const rawLines = getLines(rawVertices);

      const projectedVertices = rawVertices.map((p) => {
        // Rotate Y (Left-Right)
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.x * sinY + p.z * cosY;

        // Rotate X (Up-Down)
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = p.y * sinX + z1 * cosX;

        // Apply automatic hover offset floating for flight mode
        if (flightMode) {
          const hoverOffset = Math.sin(Date.now() / 250) * 0.12;
          y2 += hoverOffset;
        }

        // Perspective Projection
        const scale = sizeMultiplier * 1.9;
        const projX = centerX + (x1 * scale) / (z2 + distance);
        const projY = centerY - (y2 * scale) / (z2 + distance);

        return {
          px: projX,
          py: projY,
          depth: z2,
          group: p.group,
        };
      });

      // RENDER SKIN STYLES: BACKGROUND & EXTRA HUD EFFECTS
      if (skin === "blueprint") {
        // Blueprint background grid
        ctx.strokeStyle = "rgba(14, 116, 144, 0.08)"; // cyan grid
        ctx.lineWidth = 1;
        const gridStep = 40;
        for (let x = 0; x < width; x += gridStep) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += gridStep) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }

        // Blueprint technical circular accents
        ctx.strokeStyle = "rgba(14, 116, 144, 0.15)";
        ctx.beginPath();
        ctx.arc(centerX, centerY + 50, sizeMultiplier * 1.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(centerX, centerY + 50, sizeMultiplier * 0.4, 0, Math.PI * 2);
        ctx.stroke();
      } else if (skin === "hologram") {
        // Holographic static lines
        if (Math.random() > 0.96) {
          ctx.fillStyle = "rgba(34, 211, 238, 0.04)";
          ctx.fillRect(0, 0, width, height);
        }
      }

      // Draw Connection Lines
      rawLines.forEach((line) => {
        const p1 = projectedVertices[line.a];
        const p2 = projectedVertices[line.b];

        if (!p1 || !p2) return;

        // Setup colors based on suit specs & selected styles
        let strokeColor = selectedSuit.colorTheme.primary;
        let lineWidth = 1.8;

        if (skin === "wireframe") {
          strokeColor = "rgba(244, 63, 94, 0.4)"; // soft pink/red
          lineWidth = 1.0;
        } else if (skin === "blueprint") {
          strokeColor = "#0891b2"; // cyan-600
          lineWidth = 1.2;
        } else if (skin === "hologram") {
          strokeColor = `rgba(34, 211, 238, ${0.4 + Math.sin(Date.now() / 150) * 0.15})`; // glowing cyan
          lineWidth = 1.5;
        } else {
          // Default color schema matching specific suit details
          if (line.group === "faceplate") {
            strokeColor = selectedSuit.colorTheme.secondary;
          } else if (line.group === "eyes") {
            strokeColor = "#ffffff";
            lineWidth = 2.5;
          } else if (line.group === "reactor") {
            strokeColor = "#e0f2fe";
            lineWidth = 2.5;
          } else if (line.group === "wings") {
            strokeColor = selectedSuit.colorTheme.accent;
          }
        }

        // Highlight line if group is hovered
        if (hoveredPart && (line.group === hoveredPart || (hoveredPart === "helmet" && line.group === "faceplate"))) {
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = lineWidth * 2.2;
          ctx.shadowBlur = 12;
          ctx.shadowColor = selectedSuit.colorTheme.accent;
        } else {
          ctx.strokeStyle = strokeColor;
          ctx.lineWidth = lineWidth;
          ctx.shadowBlur = skin === "hologram" ? 8 : 2;
          ctx.shadowColor = strokeColor;
        }

        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.stroke();

        // Reset shadows
        ctx.shadowBlur = 0;
      });

      // DRAW EYELIGHTS SPECIAL GLOW (Draw on top of lines)
      const eyeIndices = [15, 16, 17, 18].map(idx => {
        let actualIdx = -1;
        let count = 0;
        for (let i = 0; i < rawVertices.length; i++) {
          if (rawVertices[i].group === "eyes") {
            if (count === idx - 15) actualIdx = i;
            count++;
          }
        }
        return actualIdx;
      });

      if (eyeIndices.every(idx => idx !== -1) && skin !== "wireframe") {
        const ep0 = projectedVertices[eyeIndices[0]];
        const ep1 = projectedVertices[eyeIndices[1]];
        const ep2 = projectedVertices[eyeIndices[2]];
        const ep3 = projectedVertices[eyeIndices[3]];

        if (ep0 && ep1 && ep2 && ep3) {
          ctx.save();
          ctx.fillStyle = "#ffffff";
          ctx.shadowColor = selectedSuit.colorTheme.glow;
          ctx.shadowBlur = 15;

          // Left Eye polygon
          ctx.beginPath();
          ctx.moveTo(ep0.px, ep0.py);
          ctx.lineTo(ep1.px, ep1.py);
          ctx.lineTo(ep1.px + 2, ep1.py + 1);
          ctx.closePath();
          ctx.fill();

          // Right Eye polygon
          ctx.beginPath();
          ctx.moveTo(ep2.px, ep2.py);
          ctx.lineTo(ep3.px, ep3.py);
          ctx.lineTo(ep3.px - 2, ep3.py + 1);
          ctx.closePath();
          ctx.fill();

          ctx.restore();
        }
      }

      // DRAW ARC REACTOR SPECIAL GLOW
      const reactorIndices: number[] = [];
      rawVertices.forEach((v, i) => {
        if (v.group === "reactor") reactorIndices.push(i);
      });

      if (reactorIndices.length >= 3 && skin !== "wireframe") {
        ctx.save();
        // Glow intensity tied to reactor power!
        const alpha = 0.4 + (reactorPower / 100) * 0.6;
        ctx.fillStyle = `rgba(224, 242, 254, ${alpha})`;
        ctx.shadowColor = selectedSuit.colorTheme.glow;
        ctx.shadowBlur = 10 + (reactorPower / 100) * 20;

        ctx.beginPath();
        const firstP = projectedVertices[reactorIndices[0]];
        if (firstP) {
          ctx.moveTo(firstP.px, firstP.py);
          for (let k = 1; k < reactorIndices.length; k++) {
            const nextP = projectedVertices[reactorIndices[k]];
            if (nextP) ctx.lineTo(nextP.px, nextP.py);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // WEAPONS DEPLOYED STATE: Firing visual effects!
      if (weaponsDeployed && skin !== "wireframe") {
        ctx.save();
        ctx.strokeStyle = "rgba(239, 68, 68, 0.85)"; // glowing weapon red laser
        ctx.lineWidth = 2 + Math.sin(Date.now() / 50) * 1.5;
        ctx.shadowColor = "#ef4444";
        ctx.shadowBlur = 20;

        // Render laser beams projecting out of both palms (located roughly around ribs positions but extended)
        const leftArmIdx = rawVertices.findIndex((v) => v.group === "chest" && v.x < -0.8 && v.y < 0);
        const rightArmIdx = rawVertices.findIndex((v) => v.group === "chest" && v.x > 0.8 && v.y < 0);

        if (leftArmIdx !== -1 && rightArmIdx !== -1) {
          const lProj = projectedVertices[leftArmIdx];
          const rProj = projectedVertices[rightArmIdx];

          if (lProj && rProj) {
            // Left palm repulsor beam outwards
            ctx.beginPath();
            ctx.moveTo(lProj.px, lProj.py);
            ctx.lineTo(lProj.px - 150, lProj.py + 40);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(lProj.px, lProj.py, 8, 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.fill();

            // Right palm repulsor beam outwards
            ctx.beginPath();
            ctx.moveTo(rProj.px, rProj.py);
            ctx.lineTo(rProj.px + 150, rProj.py + 40);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(rProj.px, rProj.py, 8, 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // FLIGHT THRUSTERS PROPULSION GLOW
      if (flightMode && skin !== "wireframe") {
        ctx.save();
        ctx.shadowColor = "#f97316"; // deep orange
        ctx.shadowBlur = 25;

        // Thruster sparks shooting down from hips positions
        const hipLeftIdx = rawVertices.findIndex((v) => v.group === "chest" && v.x < -0.4 && v.y < -1.1);
        const hipRightIdx = rawVertices.findIndex((v) => v.group === "chest" && v.x > 0.4 && v.y < -1.1);

        if (hipLeftIdx !== -1 && hipRightIdx !== -1) {
          const hl = projectedVertices[hipLeftIdx];
          const hr = projectedVertices[hipRightIdx];

          if (hl && hr) {
            const flickerHeight = 45 + Math.random() * 25;

            // Gradient for thrust tail left
            const gradL = ctx.createLinearGradient(hl.px, hl.py, hl.px, hl.py + flickerHeight);
            gradL.addColorStop(0, "#ffffff");
            gradL.addColorStop(0.3, "#f97316");
            gradL.addColorStop(1, "rgba(249, 115, 22, 0)");

            ctx.fillStyle = gradL;
            ctx.beginPath();
            ctx.moveTo(hl.px - 6, hl.py);
            ctx.lineTo(hl.px + 6, hl.py);
            ctx.lineTo(hl.px, hl.py + flickerHeight);
            ctx.closePath();
            ctx.fill();

            // Right thrust
            const gradR = ctx.createLinearGradient(hr.px, hr.py, hr.px, hr.py + flickerHeight);
            gradR.addColorStop(0, "#ffffff");
            gradR.addColorStop(0.3, "#f97316");
            gradR.addColorStop(1, "rgba(249, 115, 22, 0)");

            ctx.fillStyle = gradR;
            ctx.beginPath();
            ctx.moveTo(hr.px - 6, hr.py);
            ctx.lineTo(hr.px + 6, hr.py);
            ctx.lineTo(hr.px, hr.py + flickerHeight);
            ctx.closePath();
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // HUD DIAGNOSTICS TEXTS ON MOUSE HOVER OR CRITICALS
      ctx.save();
      ctx.font = "10px monospace";
      ctx.fillStyle = "rgba(34, 211, 238, 0.7)";

      // Core system state details
      ctx.fillText(`ROT_X: ${rotationRef.current.x.toFixed(2)} | ROT_Y: ${rotationRef.current.y.toFixed(2)}`, 15, height - 15);
      ctx.fillText(`MODEL_SERIES: ${selectedSuit.mark}`, 15, 25);
      ctx.fillText(`THREAT_LEVEL: ZERO_DETECTION`, width - 160, 25);
      ctx.fillText(`STABILITY: ${(99.2 + Math.random() * 0.7).toFixed(1)}%`, width - 160, 40);

      if (hoveredPart) {
        ctx.fillStyle = "#ffffff";
        ctx.fillText(`HOVER: ${hoveredPart.toUpperCase()}_SYSTEM`, 15, 45);
      }
      ctx.restore();

      // Slowly increment automatic horizontal rotation if user is NOT dragging
      if (!isDragging) {
        rotationRef.current.y += 0.003;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [selectedSuit, isDragging, hoveredPart, weaponsDeployed, flightMode, reactorPower, skin]);

  // Adjust canvas size to parent container flawlessly using ResizeObserver
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
    };

    handleResize();
    const observer = new ResizeObserver(handleResize);
    if (containerRef.current) observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  // Drag interaction handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (isDragging) {
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      rotationRef.current = {
        x: Math.max(-0.8, Math.min(0.8, rotationRef.current.x + dy * 0.007)),
        y: rotationRef.current.y + dx * 0.007,
      };
      dragStart.current = { x: e.clientX, y: e.clientY };
    } else {
      // Mouse move detection for hovering different parts of the suit!
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2 - 20;

      // Simple region-based hover collision checks for UI feedback
      const dy = my - cy;
      const dx = mx - cx;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dy < -60 && Math.abs(dx) < 40) {
        setHoveredPart("helmet");
      } else if (dist < 30) {
        setHoveredPart("reactor");
      } else if (dy >= -45 && dy < 30 && Math.abs(dx) < 65) {
        setHoveredPart("chest");
      } else if (Math.abs(dx) >= 65 && my < cy + 80) {
        setHoveredPart("shoulders");
      } else if (dy >= 40 && Math.abs(dx) < 50) {
        setHoveredPart("wings");
      } else {
        setHoveredPart(null);
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Click on parts triggers callback info overlay
  const handleCanvasClick = (e: React.MouseEvent) => {
    if (hoveredPart) {
      let detail = "";
      switch (hoveredPart) {
        case "helmet":
          detail = `Bộ chỉ huy mũ giáp đầu não tích hợp hiển thị HUD thông số võng mạc, liên kết trực tiếp với ${selectedSuit.id === "mark-85" ? "F.R.I.D.A.Y." : "J.A.R.V.I.S."}. Sử dụng màng kính lọc phân cực bảo vệ võng mạc của Tony Stark chống bức xạ cực độ.`;
          break;
        case "reactor":
          detail = `Lò phản ứng ARC ngực cung cấp nguồn điện năng khổng lồ cho toàn bộ giáp. Với mẫu giáp hiện tại: ${selectedSuit.powerSource}. Đạt năng lượng kích nổ tối đa và cung cấp tia Unibeam phá hủy mục tiêu tức thì.`;
          break;
        case "chest":
          detail = `Giáp tấm chắn ngực bằng hợp kim cao cấp giúp triệt tiêu phản lực từ động cơ vũ trụ. Lớp giáp dẻo dai bọc màng khí động học cho phép di chuyển vượt rào cản vật lý âm thanh.`;
          break;
        case "shoulders":
          detail = `Bệ vũ khí mini tích hợp bệ khóa điểm phóng nhanh thông minh. Có khả năng tự động truy quét tối đa 24 mục tiêu độc lập đồng thời bằng cảm biến nhiệt.`;
          break;
        case "wings":
          detail = `Đôi cánh điều lướt năng lượng phản lực hoặc bình chứa nguyên liệu thô tùy thế hệ. Cho phép bẻ góc bay 185 độ trong không gian hẹp và gia tốc siêu thanh tức thời.`;
          break;
        default:
          detail = "Hệ thống vỏ bọc giáp đa chức năng tối tân Stark Industries.";
      }
      onPartsClick(hoveredPart, detail);
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between" id="armor-canvas-root">
      {/* HUD Top panel status */}
      <div className="flex justify-between items-center px-4 py-2 bg-slate-900/80 border-b border-cyan-500/30 backdrop-blur-md">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-[11px] font-mono tracking-widest text-cyan-400 font-semibold uppercase">
            HOLOGRAPHIC SYSTEM: ONLINE
          </span>
        </div>
        <div className="flex space-x-2 text-[10px] font-mono text-cyan-500/80">
          <span className="bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/20">
            SKIN: {skin.toUpperCase()}
          </span>
          <span className="bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/20">
            ZOOM: 1.0X
          </span>
        </div>
      </div>

      {/* Actual 3D Canvas drawing window */}
      <div
        ref={containerRef}
        className="relative flex-grow w-full bg-radial from-slate-950 via-slate-950 to-slate-900 cursor-grab active:cursor-grabbing overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={handleCanvasClick}
      >
        <canvas ref={canvasRef} className="block w-full h-full" />

        {/* Hover info overlay floating popup inside Canvas */}
        {hoveredPart && (
          <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-slate-950/90 border-2 border-cyan-500/50 p-3 rounded-lg backdrop-blur-md text-xs font-mono text-cyan-200 shadow-lg shadow-cyan-950/50 animate-fade-in">
            <div className="flex items-center justify-between border-b border-cyan-500/30 pb-1 mb-2">
              <span className="font-bold flex items-center gap-1.5 uppercase tracking-wide">
                <Crosshair className="w-4 h-4 text-cyan-400 animate-spin-slow" />
                {hoveredPart === "reactor" ? "LÒ PHẢN ỨNG ARC CORE" : hoveredPart === "helmet" ? "MŨ GIÁP COMMAND" : `${hoveredPart.toUpperCase()} SYSTEM`}
              </span>
              <span className="text-[9px] text-cyan-500 font-bold bg-cyan-950 px-1 py-0.5 rounded uppercase">
                Nhấp để quét sâu
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-cyan-300">
              {hoveredPart === "helmet" && "Bộ phận điều khiển bay, HUD hiển thị võng mạc tầm nhìn J.A.R.V.I.S."}
              {hoveredPart === "reactor" && "Trung tâm cung cấp nguồn điện hạt nhân siêu cấp cho toàn hệ thống vũ khí giáp."}
              {hoveredPart === "chest" && "Bộ bảo vệ khung xương sinh học tích hợp hợp kim titan chịu tải áp lực nổ siêu thanh."}
              {hoveredPart === "shoulders" && "Hộp vũ khí phụ trợ tầm nhiệt tự định vị, bẫy tản hồng ngoại và mìn laser."}
              {hoveredPart === "wings" && "Ổ đẩy thăng bằng mặt lưng và vây định hình khí động học nâng gia tốc khí quyển."}
            </p>
          </div>
        )}

        {/* Floating guidance hint */}
        <div className="absolute top-4 left-4 bg-slate-950/60 backdrop-blur border border-cyan-500/20 px-2.5 py-1 rounded-md text-[10px] font-mono text-cyan-400 flex items-center space-x-1.5 pointer-events-none">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Kéo chuột để xoay 360° | Rà chuột vào linh kiện</span>
        </div>
      </div>

      {/* Diagnostics Quick Stats Bars */}
      <div className="p-4 bg-slate-950/95 border-t border-cyan-500/30 grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-slate-900/60 p-2 rounded border border-cyan-500/10">
          <div className="flex justify-between items-center text-[10px] font-mono text-cyan-400 mb-1">
            <span className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> NĂNG LƯỢNG LÕI
            </span>
            <span>{selectedSuit.specs.power}%</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded overflow-hidden">
            <div
              className="bg-cyan-400 h-full rounded transition-all duration-700"
              style={{ width: `${selectedSuit.specs.power}%` }}
            />
          </div>
        </div>

        <div className="bg-slate-900/60 p-2 rounded border border-cyan-500/10">
          <div className="flex justify-between items-center text-[10px] font-mono text-cyan-400 mb-1">
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" /> LỚP BỌC GIÁP
            </span>
            <span>{selectedSuit.specs.armor}%</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded overflow-hidden">
            <div
              className="bg-rose-500 h-full rounded transition-all duration-700"
              style={{ width: `${selectedSuit.specs.armor}%` }}
            />
          </div>
        </div>

        <div className="bg-slate-900/60 p-2 rounded border border-cyan-500/10">
          <div className="flex justify-between items-center text-[10px] font-mono text-cyan-400 mb-1">
            <span className="flex items-center gap-1">
              <Crosshair className="w-3.5 h-3.5" /> HỆ VŨ KHÍ
            </span>
            <span>{selectedSuit.specs.weapons}%</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded overflow-hidden">
            <div
              className="bg-amber-500 h-full rounded transition-all duration-700"
              style={{ width: `${selectedSuit.specs.weapons}%` }}
            />
          </div>
        </div>

        <div className="bg-slate-900/60 p-2 rounded border border-cyan-500/10">
          <div className="flex justify-between items-center text-[10px] font-mono text-cyan-400 mb-1">
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" /> TỐC ĐỘ DI CHUYỂN
            </span>
            <span>{selectedSuit.specs.speed}%</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded overflow-hidden">
            <div
              className="bg-emerald-500 h-full rounded transition-all duration-700"
              style={{ width: `${selectedSuit.specs.speed}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
