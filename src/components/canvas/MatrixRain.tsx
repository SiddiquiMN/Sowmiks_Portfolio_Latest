"use client";

import { useEffect, useRef } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface MatrixRainProps {
  className?: string;
}

export function MatrixRain({ className }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const binaryChars = ["0", "1"];
    const fontSize = 16;
    let columns = 0;
    let drops: number[] = [];
    let frameId = 0;
    let lastTick = 0;
    const stepMs = 42;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.ceil(canvas.width / fontSize);
      const maxRows = Math.ceil(canvas.height / fontSize);
      drops = Array.from({ length: columns }, () =>
        Math.floor(Math.random() * maxRows)
      );
    };

    const draw = (now: number) => {
      frameId = window.requestAnimationFrame(draw);
      if (now - lastTick < stepMs) return;
      lastTick = now;

      ctx.fillStyle = "rgba(5, 8, 11, 0.13)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const bit = binaryChars[Math.floor(Math.random() * 2)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        const roll = Math.random();
        if (roll > 0.88) {
          ctx.fillStyle = "rgba(226, 232, 240, 0.82)";
          ctx.shadowColor = "rgba(34, 211, 238, 0.55)";
          ctx.shadowBlur = 7;
        } else if (roll > 0.65) {
          ctx.fillStyle = "rgba(34, 211, 238, 0.58)";
          ctx.shadowColor = "rgba(34, 211, 238, 0.35)";
          ctx.shadowBlur = 4;
        } else {
          ctx.fillStyle = "rgba(16, 185, 129, 0.52)";
          ctx.shadowBlur = 0;
        }

        ctx.fillText(bit, x, y);
        ctx.shadowBlur = 0;

        if (y > canvas.height && Math.random() > 0.96) {
          drops[i] = 0;
        } else {
          drops[i] += 1;
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);
    frameId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={twMerge(
        clsx("pointer-events-none fixed inset-0 z-0 opacity-55", className)
      )}
    />
  );
}
