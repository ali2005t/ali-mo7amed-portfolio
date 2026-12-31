"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SandGrain {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  phase: number;
  delay: number;
}

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const textCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Textured Sand Wall + Wind-Rippling Dust "AM" Assembly
  useEffect(() => {
    if (!visible) return;
    const canvas = textCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const off = document.createElement("canvas");
    const boxW = Math.min(920, w * 0.94);
    const boxH = Math.min(420, h * 0.65);
    off.width = boxW;
    off.height = boxH;
    const octx = off.getContext("2d");
    if (!octx) return;

    const fontSize = Math.min(310, Math.floor(boxW * 0.44));
    octx.font = `900 ${fontSize}px Orbitron, Arial Black, sans-serif`;
    octx.textAlign = "center";
    octx.textBaseline = "middle";

    const aWidth = octx.measureText("A").width;
    const mWidth = octx.measureText("M").width;
    const gap = 16;
    const totalW = aWidth + gap + mWidth;
    const aX = boxW / 2 - totalW / 2 + aWidth / 2;
    const mX = boxW / 2 + totalW / 2 - mWidth / 2;

    octx.fillStyle = "#38BDF8";
    octx.fillText("A", aX, boxH / 2);
    octx.fillStyle = "#EF4444";
    octx.fillText("M", mX, boxH / 2);

    const imgData = octx.getImageData(0, 0, boxW, boxH).data;
    const step = w < 640 ? 6 : 5;
    const offsetX = (w - boxW) / 2;
    const offsetY = (h - boxH) / 2 - 10;

    const grains: SandGrain[] = [];
    for (let y = 0; y < boxH; y += step) {
      for (let x = 0; x < boxW; x += step) {
        const idx = (y * boxW + x) * 4;
        const alpha = imgData[idx + 3];
        if (alpha > 128) {
          const r = imgData[idx];
          const isRed = r > 180;
          const angle = Math.random() * Math.PI * 2;
          const radius = Math.max(w, h) * (0.28 + Math.random() * 0.45);
          grains.push({
            x: w / 2 + Math.cos(angle) * radius,
            y: h / 2 + Math.sin(angle) * radius,
            tx: offsetX + x,
            ty: offsetY + y,
            vx: 0,
            vy: 0,
            size: Math.random() * 2.1 + 1.3,
            color: isRed ? "#FF4D4D" : "#38BDF8",
            phase: (x + y) * 0.025,
            delay: Math.random() * 14,
          });
        }
      }
    }

    let frame = 0;
    let animId = 0;

    const render = () => {
      frame++;
      const waveT = frame * 0.08;
      ctx.clearRect(0, 0, w, h);

      for (const g of grains) {
        if (frame < g.delay) {
          ctx.fillStyle = g.color;
          ctx.fillRect(g.x, g.y, g.size, g.size);
          continue;
        }
        // Subtle sand/dust ripple wave on the target letter coordinates
        const rippleX = Math.sin(waveT + g.phase) * 3.5;
        const rippleY = Math.cos(waveT * 0.9 + g.phase) * 2.5;
        const dx = g.tx + rippleX - g.x;
        const dy = g.ty + rippleY - g.y;
        g.vx = g.vx * 0.74 + dx * 0.11;
        g.vy = g.vy * 0.74 + dy * 0.11;
        g.x += g.vx;
        g.y += g.vy;

        ctx.fillStyle = g.color;
        ctx.fillRect(g.x, g.y, g.size, g.size);
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(12px)", scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-end pb-16 overflow-hidden select-none"
          style={{
            background:
              "radial-gradient(circle at 22% 28%, rgba(14, 165, 233, 0.42), transparent 50%), radial-gradient(circle at 78% 32%, rgba(239, 68, 68, 0.38), transparent 52%), linear-gradient(135deg, #1b2845 0%, #243352 45%, #3b1c2a 100%)",
            perspective: "1200px",
          }}
        >
          {/* Fine Textured Sand Wall Grain Overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-45 mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255, 235, 200, 0.55) 1px, transparent 0), radial-gradient(rgba(56, 189, 248, 0.35) 1px, transparent 0), radial-gradient(rgba(239, 68, 68, 0.3) 1px, transparent 0)",
              backgroundSize: "11px 11px, 17px 17px, 23px 23px",
              backgroundPosition: "0 0, 5px 6px, 9px 3px",
            }}
          />

          {/* Huge Tilted Wall-Painted Sand/Dust "AM" Letters */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              transform: "rotateY(-16deg) rotateX(8deg) skewY(-3deg)",
              transformStyle: "preserve-3d",
            }}
          >
            <canvas
              ref={textCanvasRef}
              className="w-full h-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]"
            />
          </div>

          {/* Subtitle & Progress Bar */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="font-display text-xs sm:text-sm tracking-[0.42em] text-white/95 uppercase drop-shadow">
              ALI MOHAMED ALI
            </div>
            <div className="mt-3 w-52 h-1 rounded-full bg-white/15 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.7, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-sky-400 via-amber-200 to-red-500 shadow-[0_0_14px_#38bdf8]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
