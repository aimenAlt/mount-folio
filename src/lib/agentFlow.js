/**
 * The agents animation. Dots drift side by side to a gate, are checked one at a
 * time, and then ship in one line. Every fourth one is sent back.
 */
const HEIGHT = 190;
const GATE = 0.6; // share of the width; the "Checks" caption sits at the same spot

const ease = (k) => k * k * (3 - 2 * k);

export function createAgentFlow(canvas, readPalette) {
  const ctx = canvas.getContext('2d');
  let width;
  let gate;
  let time;
  let gateFreeAt;
  let checked;
  let dots;

  function start(dot, x) {
    const y = 16 + Math.random() * (HEIGHT - 32);
    return Object.assign(dot, {
      x,
      y,
      home: y,
      phase: Math.random() * 6.283,
      speed: 0.75 + Math.random() * 0.5,
      state: 'work',
      alpha: 0
    });
  }

  function move(dt) {
    time += dt;
    const s = dt / 1000;
    const pace = Math.max(8, width / 75);

    for (const dot of dots) {
      dot.alpha = Math.min(1, dot.alpha + s / 1.5);

      if (dot.state === 'work') {
        dot.x += pace * dot.speed * s;
        dot.y = dot.home + Math.sin(time / 4200 + dot.phase) * 14;
        if (dot.x >= gate - 12) {
          dot.x = gate - 12;
          if (time >= gateFreeAt) {
            dot.state = 'check';
            dot.until = time + 1100;
            gateFreeAt = time + 2100;
          }
        }
      } else if (dot.state === 'check') {
        if (time >= dot.until) {
          checked += 1;
          if (checked % 4 === 0) {
            Object.assign(dot, {
              state: 'back',
              from: dot.x,
              to: gate * (0.25 + Math.random() * 0.3),
              k: 0
            });
          } else {
            Object.assign(dot, { state: 'ship', shipY: dot.y });
          }
        }
      } else if (dot.state === 'back') {
        dot.k = Math.min(1, dot.k + s / 5);
        dot.x = dot.from + (dot.to - dot.from) * ease(dot.k);
        if (dot.k === 1) Object.assign(dot, { state: 'work', home: dot.y, phase: -time / 4200 });
      } else {
        dot.x += pace * 1.9 * s;
        const k = Math.min(1, Math.max(0, (dot.x - gate) / (width * 0.12)));
        dot.y = dot.shipY + (HEIGHT / 2 - dot.shipY) * ease(k);
        if (dot.x > width + 8) start(dot, 6);
      }
    }
  }

  function paint() {
    const { work, ship, gate: gateColor, edge } = readPalette();
    const reach = Math.min(150, width * 0.3);
    ctx.clearRect(0, 0, width, HEIGHT);

    ctx.lineWidth = 1.25;
    dots.forEach((a, i) => {
      for (const b of dots.slice(i + 1)) {
        if (a.state === 'ship' || b.state === 'ship') continue;
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance > reach) continue;
        const alpha = (1 - distance / reach) * edge * 2 * Math.min(a.alpha, b.alpha);
        ctx.strokeStyle = `rgba(${work},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    });

    ctx.fillStyle = `rgb(${gateColor})`;
    ctx.fillRect(gate - 1.5, 0, 3, HEIGHT);

    for (const dot of dots) {
      const fade = Math.max(0, Math.min(1, (width - 6 - dot.x) / 40));
      ctx.fillStyle = `rgba(${dot.state === 'ship' ? ship : work},${(dot.alpha * fade).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, 5, 0, 6.283);
      ctx.fill();
      if (dot.state === 'check') {
        ctx.strokeStyle = `rgb(${ship})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, 9, 0, 6.283);
        ctx.stroke();
      }
    }
  }

  function build() {
    if (canvas.clientWidth === width) return;
    width = canvas.clientWidth;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(HEIGHT * density);
    ctx.setTransform(density, 0, 0, density, 0, 0);
    gate = width * GATE;
    time = 0;
    gateFreeAt = 0;
    checked = 0;
    const count = Math.max(9, Math.round(width / 48));
    dots = Array.from({ length: count }, (_, i) => start({}, (i / count) * gate));
    // Run two minutes ahead, so the first frame already shows every stage.
    for (let i = 0; i < 2400; i += 1) move(50);
    paint();
  }

  /** Starts the loop. Returns a function that stops it. */
  function run() {
    let frame;
    let last = performance.now();
    const step = (now) => {
      if (now - last >= 30) {
        move(Math.min(now - last, 60));
        paint();
        last = now;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }

  build();
  return { build, paint, run };
}
