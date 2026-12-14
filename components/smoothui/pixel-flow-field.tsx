"use client";

import { useEffect, useRef, type ReactNode } from "react";

type PixelShape = "square" | "circle" | "cross";
type PixelPalette = readonly [string, string, string];

type PixelFlowFieldProps = {
  text: string;
  children?: ReactNode;
  className?: string;
  cellSize?: number;
  gap?: number;
  scatter?: number;
  shape?: PixelShape;
  weight?: number;
  colors?: PixelPalette;
  paused?: boolean;
};

type Cell = {
  x: number;
  y: number;
  coverage: number;
  seed: number;
  scatterX: number;
  scatterY: number;
};

type Wake = { x: number; y: number; vx: number; vy: number; time: number };

type Scene = {
  cells: Cell[];
  width: number;
  height: number;
  step: number;
  cellSize: number;
  palette: PixelPalette;
  scatterAt: number;
  revealed: boolean;
  scatter: number;
};

const MAX_CELLS = 8_000;
const WAKE_LIFETIME = 760;
const OPACITY = [0.1, 0.14, 0.19, 0.24, 0.29, 0.22, 0.27];
const DEFAULT_COLORS: PixelPalette = ["var(--dim)", "var(--lime)", "var(--ink)"];
const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const easeOut = (value: number) => 1 - Math.pow(1 - clamp(value), 3);
const random = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

function resolveColor(value: string, style: CSSStyleDeclaration) {
  const variable = value.match(/^var\(\s*(--[\w-]+)/);
  return variable ? style.getPropertyValue(variable[1]).trim() || "#c8ff00" : value;
}

function createPalette(wrapper: HTMLElement, colors: PixelPalette) {
  const style = getComputedStyle(wrapper);
  return colors.map((color) => resolveColor(color, style)) as unknown as PixelPalette;
}

function scatterCells(scene: Scene, seed: number) {
  scene.cells.forEach((cell) => {
    cell.scatterX = cell.x + (random(cell.seed + seed * 19.1) - 0.5) * scene.width * 0.46;
    cell.scatterY = cell.y + (random(cell.seed + seed * 31.7 + 9) - 0.5) * scene.height * 0.42;
  });
}

export default function PixelFlowField({
  text,
  children,
  className = "",
  cellSize = 7,
  gap = 3,
  scatter = 0,
  shape = "square",
  weight = 800,
  colors = DEFAULT_COLORS,
  paused = false,
}: PixelFlowFieldProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<Scene | null>(null);
  const requestRef = useRef<() => void>(() => undefined);
  const pausedRef = useRef(paused);
  const reducedRef = useRef(false);
  const fallbackRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef({ text, cellSize, gap, scatter, shape, weight, colors });
  settingsRef.current = { text, cellSize, gap, scatter, shape, weight, colors };
  pausedRef.current = paused;

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!wrapper || !canvas || !context) {
      if (fallbackRef.current) fallbackRef.current.hidden = false;
      return;
    }
    if (fallbackRef.current) fallbackRef.current.hidden = true;

    let disposed = false;
    let frame = 0;
    let lastDrawAt = 0;
    let inView = false;
    let tabVisible = !document.hidden;
    let pointerAttached = false;
    let previousPointer: { x: number; y: number } | null = null;
    const wakes: Wake[] = [];
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedRef.current = motionPreference.matches;

    const readPalette = () => createPalette(wrapper, settingsRef.current.colors);

    const scatterScene = (scene: Scene, seed: number) => {
      scene.scatter = seed;
      scene.scatterAt = performance.now();
      scatterCells(scene, seed);
    };

    const draw = (now: number, staticFrame = false) => {
      const scene = sceneRef.current;
      if (!scene || disposed || !context) return;
      const width = scene.width;
      const height = scene.height;
      context.clearRect(0, 0, width, height);
      const buckets = Array.from({ length: 7 }, () => new Path2D());
      const seconds = staticFrame ? 0 : now * 0.001;

      for (const cell of scene.cells) {
        const stagger = (cell.x / width) * 280 + (cell.y / height) * 180;
        const progress = staticFrame ? 1 : easeOut((now - scene.scatterAt - stagger) / 920);
        const flowX = staticFrame ? 0 : Math.sin(cell.y * 0.011 + seconds * 0.62 + cell.seed) * 6.5;
        const flowY = staticFrame ? 0 : Math.cos(cell.x * 0.009 - seconds * 0.48 + cell.seed * 0.7) * 5.2;
        const flowMagnitude = staticFrame ? 0 : (Math.abs(flowX) + Math.abs(flowY)) / 12;
        const openSpace = 1 - cell.coverage * 0.88;
        let wakeX = 0;
        let wakeY = 0;

        if (!staticFrame && openSpace > 0.05) {
          for (const wake of wakes) {
            const age = now - wake.time;
            if (age < 0 || age > WAKE_LIFETIME) continue;
            const dx = cell.x - wake.x;
            const dy = cell.y - wake.y;
            const distance = Math.hypot(dx, dy);
            if (distance > 96 || distance < 0.5) continue;
            const strength = Math.exp(-age / 310) * (1 - distance / 96) * 11 * openSpace;
            wakeX += (dx / distance + wake.vx * 0.65) * strength;
            wakeY += (dy / distance + wake.vy * 0.65) * strength;
          }
        }

        const targetX = cell.x + (flowX + wakeX) * openSpace;
        const targetY = cell.y + (flowY + wakeY) * openSpace;
        const x = cell.scatterX + (targetX - cell.scatterX) * progress;
        const y = cell.scatterY + (targetY - cell.scatterY) * progress;
        const luminance = clamp(cell.coverage * 0.82 + flowMagnitude * 0.35);
        const tier = Math.min(6, Math.floor(luminance * 7));
        const size = Math.max(1, scene.cellSize * (0.23 + cell.coverage * 0.48 + flowMagnitude * 0.11));
        const path = buckets[tier];

        if (shape === "circle") {
          path.moveTo(x + size / 2, y);
          path.arc(x, y, size / 2, 0, Math.PI * 2);
        } else if (shape === "cross") {
          const arm = size * 0.42;
          path.moveTo(x - arm, y);
          path.lineTo(x + arm, y);
          path.moveTo(x, y - arm);
          path.lineTo(x, y + arm);
        } else {
          path.rect(x - size / 2, y - size / 2, size, size);
        }
      }

      context.lineWidth = Math.max(1, scene.cellSize * 0.17);
      for (let tier = 0; tier < buckets.length; tier += 1) {
        context.globalAlpha = OPACITY[tier];
        context.fillStyle = tier < 3 ? scene.palette[0] : tier < 5 ? scene.palette[1] : scene.palette[2];
        if (shape === "cross") context.stroke(buckets[tier]);
        else context.fill(buckets[tier]);
      }
      context.globalAlpha = 1;
    };

    const shouldAnimate = () => !disposed && !pausedRef.current && !reducedRef.current && inView && tabVisible;
    const animate = (now: number) => {
      frame = 0;
      if (!shouldAnimate()) return;
      if (now - lastDrawAt >= 1000 / 30) {
        const scene = sceneRef.current;
        if (scene && !scene.revealed) {
          scene.revealed = true;
          scene.scatterAt = now;
        }
        draw(now);
        lastDrawAt = now;
      }
      if (shouldAnimate()) frame = requestAnimationFrame(animate);
    };
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };
    const sync = () => {
      if (shouldAnimate()) {
        if (!frame) frame = requestAnimationFrame(animate);
        return;
      }
      stop();
      if (sceneRef.current && reducedRef.current) {
        sceneRef.current.revealed = true;
        draw(performance.now(), true);
      } else if (sceneRef.current && pausedRef.current && !sceneRef.current.revealed) {
        sceneRef.current.revealed = true;
        draw(performance.now(), true);
      }
    };
    requestRef.current = sync;

    const rebuild = () => {
      if (disposed) return;
      const width = wrapper.clientWidth;
      const height = wrapper.clientHeight;
      if (width < 2 || height < 2) return;

      const settings = settingsRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      let step = Math.max(4, settings.cellSize + settings.gap);
      let columns = Math.ceil(width / step);
      let rows = Math.ceil(height / step);
      const count = columns * rows;
      if (count > MAX_CELLS) {
        step *= Math.sqrt(count / MAX_CELLS);
        columns = Math.ceil(width / step);
        rows = Math.ceil(height / step);
      }

      const sample = document.createElement("canvas");
      sample.width = columns;
      sample.height = rows;
      const sampleContext = sample.getContext("2d", { willReadFrequently: true });
      if (!sampleContext) return;
      sampleContext.clearRect(0, 0, columns, rows);
      const fontFamily = getComputedStyle(wrapper).fontFamily || "sans-serif";
      const sampleFontSize = Math.max(2, Math.min(rows * 0.66, (columns * 0.78) / Math.max(settings.text.length * 0.62, 1)));
      sampleContext.font = `${settings.weight} ${sampleFontSize}px ${fontFamily}`;
      sampleContext.textAlign = "center";
      sampleContext.textBaseline = "middle";
      sampleContext.fillStyle = "#fff";
      sampleContext.fillText(settings.text, columns / 2, rows / 2, columns * 0.9);
      const pixels = sampleContext.getImageData(0, 0, columns, rows).data;
      const cells: Cell[] = [];
      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const index = (row * columns + column) * 4;
          const coverage = (pixels[index + 3] / 255) * (pixels[index] / 255);
          const x = column * step + step * 0.5;
          const y = row * step + step * 0.5;
          cells.push({ x, y, coverage, seed: row * columns + column + 1, scatterX: x, scatterY: y });
        }
      }

      const scene: Scene = {
        cells,
        width,
        height,
        step,
        cellSize: Math.min(settings.cellSize, step - Math.max(1, settings.gap * 0.35)),
        palette: readPalette(),
        scatterAt: performance.now(),
        revealed: false,
        scatter: settings.scatter,
      };
      sceneRef.current = scene;
      scatterCells(scene, settings.scatter);
      sync();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reducedRef.current || pausedRef.current) return;
      const rect = wrapper.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (previousPointer) {
        const dx = x - previousPointer.x;
        const dy = y - previousPointer.y;
        const distance = Math.hypot(dx, dy);
        const samples = Math.min(8, Math.max(1, Math.floor(distance / 18)));
        const time = performance.now();
        for (let index = 1; index <= samples; index += 1) {
          const progress = index / samples;
          wakes.push({ x: previousPointer.x + dx * progress, y: previousPointer.y + dy * progress, vx: dx / Math.max(distance, 1), vy: dy / Math.max(distance, 1), time });
        }
        if (wakes.length > 9) wakes.splice(0, wakes.length - 9);
      }
      previousPointer = { x, y };
      sync();
    };
    const setPointerTracking = (enabled: boolean) => {
      if (enabled && !pointerAttached) {
        wrapper.addEventListener("pointermove", onPointerMove, { passive: true });
        pointerAttached = true;
      } else if (!enabled && pointerAttached) {
        wrapper.removeEventListener("pointermove", onPointerMove);
        pointerAttached = false;
        previousPointer = null;
        wakes.length = 0;
      }
    };
    const onMotionChange = () => {
      reducedRef.current = motionPreference.matches;
      setPointerTracking(!reducedRef.current);
      sync();
    };
    const onVisibilityChange = () => {
      tabVisible = !document.hidden;
      sync();
    };

    const intersection = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { rootMargin: "120px" });
    intersection?.observe(wrapper);
    if (!intersection) inView = true;
    setPointerTracking(!reducedRef.current);
    motionPreference.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);

    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(rebuild);
    resize?.observe(wrapper);
    if (!resize) window.addEventListener("resize", rebuild, { passive: true });
    rebuild();
    document.fonts?.ready.then(() => { if (!disposed) rebuild(); });

    return () => {
      disposed = true;
      stop();
      intersection?.disconnect();
      resize?.disconnect();
      if (!resize) window.removeEventListener("resize", rebuild);
      wrapper.removeEventListener("pointermove", onPointerMove);
      motionPreference.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      sceneRef.current = null;
      requestRef.current = () => undefined;
      canvas.width = 0;
      canvas.height = 0;
    };
  }, [text, cellSize, gap, shape, weight, colors]);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || scene.scatter === scatter) return;
    scene.scatter = scatter;
    scene.scatterAt = performance.now();
    scatterCells(scene, scatter);
    requestRef.current();
  }, [scatter]);

  useEffect(() => {
    pausedRef.current = paused;
    requestRef.current();
  }, [paused]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const themeObserver = new MutationObserver(() => {
      const scene = sceneRef.current;
      if (!scene) return;
      scene.palette = createPalette(wrapper, settingsRef.current.colors);
      requestRef.current();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => themeObserver.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className={`pixel-flow-field ${className}`.trim()}>
      <canvas ref={canvasRef} className="pixel-flow-field__canvas" aria-hidden="true" />
      <div ref={fallbackRef} className="pixel-flow-field__fallback" aria-hidden="true" hidden />
      <div className="pixel-flow-field__content">{children}</div>
    </div>
  );
}
