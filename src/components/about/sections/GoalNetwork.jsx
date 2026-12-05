import { useEffect, useRef } from "react";

/**
 * Живой фон блока «Наша цель»: сеть устройств безопасности.
 * Узлы медленно плывут, между близкими узлами — связи, по связям бегут «пакеты данных»,
 * узлы-хабы (камеры/контроллеры) пульсируют, к курсору тянутся линии.
 * Анимация ставится на паузу, когда блок вне экрана; при «уменьшить движение» — статичный кадр.
 */
const GREEN = "47, 208, 127";
const BLUE = "110, 160, 255";
const LINK = 160; // максимальная длина связи, px
const POINTER_LINK = 170;

const GoalNetwork = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.closest(".ac-goal");
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let w = 0;
    let h = 0;
    let nodes = [];
    let packets = [];
    let raf = 0;
    let last = 0;
    let running = false;
    const pointer = { x: -9999, y: -9999, active: false };
    const rand = (a, b) => a + Math.random() * (b - a);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(170, Math.max(55, Math.round((w * h) / 9000)));
      nodes = Array.from({ length: count }, () => ({
        x: rand(0, w),
        y: rand(0, h),
        vx: rand(-0.22, 0.22),
        vy: rand(-0.22, 0.22),
        r: rand(1.4, 2.8),
        hub: Math.random() < 0.14,
        phase: rand(0, Math.PI * 2),
      }));
      packets = [];
    };

    const spawnPacket = () => {
      for (let tries = 0; tries < 6; tries++) {
        const a = (Math.random() * nodes.length) | 0;
        const b = (Math.random() * nodes.length) | 0;
        if (a === b) continue;
        const dx = nodes[a].x - nodes[b].x;
        const dy = nodes[a].y - nodes[b].y;
        if (dx * dx + dy * dy < LINK * LINK) {
          packets.push({ a, b, p: 0, speed: rand(0.0006, 0.0013) });
          return;
        }
      }
    };

    const draw = (t) => {
      const dt = Math.min(t - last || 16, 50);
      last = t;
      ctx.clearRect(0, 0, w, h);

      // движение узлов
      if (!reduced) {
        for (const n of nodes) {
          n.x += n.vx * dt * 0.06;
          n.y += n.vy * dt * 0.06;
          if (n.x < -20) n.x = w + 20;
          else if (n.x > w + 20) n.x = -20;
          if (n.y < -20) n.y = h + 20;
          else if (n.y > h + 20) n.y = -20;
        }
      }

      // связи: раскладываем по 4 уровням яркости × 2 цвета и рисуем пачками
      ctx.lineWidth = 1;
      const buckets = [[], [], [], [], [], [], [], []];
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK * LINK) continue;
          const level = Math.min(3, Math.floor((1 - Math.sqrt(d2) / LINK) * 4));
          buckets[(a.hub || b.hub ? 4 : 0) + level].push(a, b);
        }
      }
      buckets.forEach((list, k) => {
        if (!list.length) return;
        const alpha = (((k % 4) + 0.6) / 4) * 0.6;
        ctx.strokeStyle = `rgba(${k >= 4 ? GREEN : BLUE}, ${alpha})`;
        ctx.beginPath();
        for (let q = 0; q < list.length; q += 2) {
          ctx.moveTo(list[q].x, list[q].y);
          ctx.lineTo(list[q + 1].x, list[q + 1].y);
        }
        ctx.stroke();
      });

      // линии к курсору
      if (pointer.active) {
        for (const n of nodes) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d > POINTER_LINK) continue;
          ctx.strokeStyle = `rgba(${GREEN}, ${(1 - d / POINTER_LINK) * 0.55})`;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(n.x, n.y);
          ctx.stroke();
        }
      }

      // «пакеты данных»
      if (!reduced) {
        if (Math.random() < dt * 0.012 && packets.length < 45) spawnPacket();
        packets = packets.filter((pk) => {
          const a = nodes[pk.a];
          const b = nodes[pk.b];
          pk.p += pk.speed * dt;
          if (pk.p >= 1 || Math.hypot(a.x - b.x, a.y - b.y) > LINK * 1.15)
            return false;
          const x = a.x + (b.x - a.x) * pk.p;
          const y = a.y + (b.y - a.y) * pk.p;
          ctx.fillStyle = `rgba(${GREEN}, .22)`;
          ctx.beginPath();
          ctx.arc(x, y, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(${GREEN}, 1)`;
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();
          return true;
        });
      }

      // узлы
      for (const n of nodes) {
        if (n.hub) {
          // пульсирующее кольцо вокруг «камеры»
          const k = (((t * 0.0006 + n.phase) % 1) + 1) % 1;
          ctx.strokeStyle = `rgba(${GREEN}, ${0.75 * (1 - k)})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 4 + k * 22, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = `rgba(${GREEN}, .25)`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#d9ffe9";
          ctx.beginPath();
          ctx.arc(n.x, n.y, 2.6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${BLUE}, .95)`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (running) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      // canvas может быть масштабирован параллаксом — пересчитываем в его координаты
      pointer.x = ((e.clientX - r.left) / r.width) * w;
      pointer.y = ((e.clientY - r.top) / r.height) * h;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    if (reduced) draw(0);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? start() : stop()),
      { rootMargin: "100px" },
    );
    io.observe(section);

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="ac-goal-canvas" aria-hidden="true" />
  );
};

export default GoalNetwork;
