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

      ctx.fillStyle = "rgba(1, 3, 2, 0.12)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const bit = binaryChars[Math.floor(Math.random() * 2)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Bright highlighted leading bit, vivid green/cyan binary trail
        const roll = Math.random();
        if (roll > 0.88) {
          ctx.fillStyle = "rgba(195, 255, 205, 0.95)";
          ctx.shadowColor = "rgba(0, 248, 21, 0.85)";
          ctx.shadowBlur = 8;
        } else if (roll > 0.72) {
          ctx.fillStyle = "rgba(3, 230, 242, 0.72)";
          ctx.shadowColor = "rgba(3, 230, 242, 0.45)";
          ctx.shadowBlur = 4;
        } else {
          ctx.fillStyle = "rgba(0, 248, 21, 0.65)";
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
        clsx("pointer-events-none fixed inset-0 z-0 opacity-60", className)
      )}
    />
  );
}
