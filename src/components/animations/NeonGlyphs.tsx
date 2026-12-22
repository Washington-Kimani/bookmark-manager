"use client";

import { useEffect, useRef, type FC } from "react";

export interface NeonGlyphsProps {
  colors?: string[];
  cellSize?: number;
  depth?: number;
  tilt?: number;
  turn?: number;
  perspective?: number;
  sway?: number;
  density?: number;
  speed?: number;
  trails?: number;
  glow?: number;
  scramble?: number;
  fade?: number;
  aberration?: number;
  mouseInteraction?: boolean;
  burstOnClick?: boolean;
  className?: string;
}

type Glyph = {
  column: number;
  row: number;
  character: string;
  phase: number;
  color: number;
};

type Burst = {
  x: number;
  y: number;
  startedAt: number;
};

const glyphs = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[]";

const NeonGlyphs: FC<NeonGlyphsProps> = ({
  colors = ["#a6f3fa", "#ea6fe0", "#6fd6f7", "#d351b6", "#5aaef0"],
  cellSize = 16,
  depth = 12,
  tilt = 25,
  turn = 0,
  perspective = 60,
  sway = 0.5,
  density = 0.1,
  speed = 0.15,
  trails = 0.25,
  glow = 0.75,
  scramble = 0.5,
  fade = 0.75,
  aberration = 0.5,
  mouseInteraction = true,
  burstOnClick = true,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = container?.querySelector("canvas");
    const context = canvas?.getContext("2d");
    if (!container || !canvas || !context) return;

    const palette = colors.length > 0 ? colors : ["#a6f3fa", "#ea6fe0", "#6fd6f7", "#d351b6", "#5aaef0"];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId = 0;
    let lastFrame = 0;
    let elapsed = 0;
    let visible = true;
    let pageVisible = !document.hidden;
    let pointer: { x: number; y: number } | null = null;
    let bursts: Burst[] = [];
    let cells: Glyph[] = [];
    let columns = 0;
    let rows = 0;
    let width = 0;
    let height = 0;
    const cell = Math.max(8, cellSize);
    const maxDepth = Math.max(0, Math.min(depth, 30));
    const densityValue = Math.max(0, Math.min(density, 1));
    const perspectiveValue = Math.max(10, perspective);
    const swayValue = Math.max(0, sway);
    const rotation = (turn * Math.PI) / 180;
    const tiltScale = Math.cos((tilt * Math.PI) / 180);

    const rebuildCells = () => {
      columns = Math.ceil(width / (cell * 1.5)) + 2;
      rows = Math.ceil(height / (cell * 1.5)) + 2;
      cells = [];

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          if (Math.random() > densityValue) continue;
          cells.push({
            column,
            row,
            character: glyphs[Math.floor(Math.random() * glyphs.length)],
            phase: Math.random() * Math.PI * 2,
            color: Math.floor(Math.random() * palette.length),
          });
        }
      }
    };

    const resize = () => {
      const bounds = container.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      rebuildCells();
      draw(performance.now());
    };

    const draw = (now: number) => {
      context.fillStyle = `rgba(7, 10, 20, ${Math.max(0.025, 0.34 - trails * 0.29)})`;
      context.fillRect(0, 0, width, height);

      const centerColumn = (columns - 1) / 2;
      const centerRow = (rows - 1) / 2;
      const time = elapsed * Math.max(0, speed);

      bursts = bursts.filter((burst) => now - burst.startedAt < 1200);
      for (const cellData of cells) {
        if (Math.random() < Math.max(0, scramble) * 0.012) {
          cellData.character = glyphs[Math.floor(Math.random() * glyphs.length)];
          cellData.color = Math.floor(Math.random() * palette.length);
        }

        const gridX = (cellData.column - centerColumn) * cell * 1.5;
        const gridY = (cellData.row - centerRow) * cell * 1.5;
        const rotatedX = gridX * Math.cos(rotation) - gridY * Math.sin(rotation);
        const rotatedY = (gridX * Math.sin(rotation) + gridY * Math.cos(rotation)) * tiltScale;
        const wave = Math.sin(cellData.column * 0.24 + time) *
          Math.cos(cellData.row * 0.2 - time * 0.7);
        const z = wave * maxDepth;
        const scale = perspectiveValue / Math.max(1, perspectiveValue - z);
        const x =
          width / 2 +
          rotatedX * scale +
          Math.sin(time + cellData.phase) * swayValue * cell;
        const y =
          height / 2 +
          rotatedY * scale +
          Math.cos(time * 0.8 + cellData.phase) * swayValue * cell;

        if (x < -cell || x > width + cell || y < -cell || y > height + cell) continue;

        const waveFade = 1 - Math.max(0, Math.min(fade, 1)) * (0.5 + 0.5 * Math.sin(time + cellData.phase));
        let intensity = 0.28 + waveFade * 0.65;
        if (mouseInteraction && pointer) {
          const distance = Math.hypot(x - pointer.x, y - pointer.y);
          intensity += Math.max(0, 1 - distance / 190) * 0.55;
        }

        for (const burst of bursts) {
          const radius = ((now - burst.startedAt) / 1200) * Math.max(width, height) * 0.75;
          const distance = Math.hypot(x - burst.x, y - burst.y);
          intensity += Math.max(0, 1 - Math.abs(distance - radius) / 48) * 0.9;
        }

        context.save();
        context.globalAlpha = Math.min(1, intensity);
        context.font = `${Math.max(10, cell * scale * 0.78)}px ui-monospace, SFMono-Regular, monospace`;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.shadowColor = palette[cellData.color % palette.length];
        context.shadowBlur = Math.max(0, glow) * 18;

        const color = palette[cellData.color % palette.length];
        const offset = Math.max(0, aberration) * 1.5;
        if (offset > 0) {
          context.fillStyle = "rgba(74, 199, 255, 0.3)";
          context.fillText(cellData.character, x - offset, y);
          context.fillStyle = "rgba(255, 86, 206, 0.3)";
          context.fillText(cellData.character, x + offset, y);
        }
        context.fillStyle = color;
        context.fillText(cellData.character, x, y);
        context.restore();
      }
    };

    const animate = (now: number) => {
      frameId = 0;
      if (!visible || !pageVisible) return;
      const delta = lastFrame === 0 ? 0 : Math.min((now - lastFrame) / 1000, 0.1);
      lastFrame = now;
      elapsed += delta;
      draw(now);

      if (!reducedMotion.matches) {
        frameId = requestAnimationFrame(animate);
      }
    };

    const start = () => {
      if (!visible || !pageVisible || frameId !== 0) return;
      lastFrame = 0;
      frameId = requestAnimationFrame(animate);
    };

    const handleVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) start();
      else {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const handleReducedMotion = () => {
      cancelAnimationFrame(frameId);
      frameId = 0;
      draw(performance.now());
      if (!reducedMotion.matches) start();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!mouseInteraction) return;
      const bounds = container.getBoundingClientRect();
      if (
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom
      ) {
        pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      } else {
        pointer = null;
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!burstOnClick) return;
      const bounds = container.getBoundingClientRect();
      if (
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom
      ) {
        bursts = [
          ...bursts.slice(-2),
          {
            x: event.clientX - bounds.left,
            y: event.clientY - bounds.top,
            startedAt: performance.now(),
          },
        ];
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    });

    resizeObserver.observe(container);
    intersectionObserver.observe(container);
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotion.addEventListener("change", handleReducedMotion);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    resize();
    start();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotion.removeEventListener("change", handleReducedMotion);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [
    aberration,
    cellSize,
    colors,
    density,
    depth,
    fade,
    glow,
    mouseInteraction,
    perspective,
    scramble,
    speed,
    sway,
    tilt,
    trails,
    turn,
    burstOnClick,
  ]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`.trim()}
      aria-hidden="true"
    >
      <canvas className="block h-full w-full" />
    </div>
  );
};

export default NeonGlyphs;
