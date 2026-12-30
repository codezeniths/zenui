import { MDROP, MS, MSPK, NP } from "./_fluid-shader";

export interface FluidStrand {
  x: Float32Array;
  y: Float32Array;
  px: Float32Array;
  py: Float32Array;
  spread: number;
  s: number;
  slack: number;
  width: number;
  grip: [number, number];
  ex: number;
  ey: number;
  follow: number;
  seg: number;
  phase: number;
}

export interface FluidSpike {
  s: number;
  tilt: number;
  len: number;
  age: number;
  life: number;
}

export interface FluidDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  age: number;
}

export interface PillGeometry {
  x: number;
  y: number;
  w: number;
  h: number;
  r: number;
  ls: number;
  P: number;
}

export class FluidSimulation {
  strands: FluidStrand[] = [];
  spikes: FluidSpike[] = [];
  drops: FluidDrop[] = [];
  mode: "idle" | "seek" | "grow" | "hold" | "snap" = "idle";
  grow = 0;
  seekF = 0;
  stretch = 0;
  mound = 0;
  moundV = 0;
  moundS = 0;
  moundDir = { x: 0, y: 1 };
  lean = 0;
  time = 0;

  constructor() {
    this.initStrands();
  }

  initStrands() {
    this.strands = [];
    for (let k = 0; k < MS; k++) {
      const spread = (k / (MS - 1)) * 2 - 1;
      this.strands.push({
        x: new Float32Array(NP),
        y: new Float32Array(NP),
        px: new Float32Array(NP),
        py: new Float32Array(NP),
        spread,
        s: 0,
        slack: 1.05 + (k % 2 === 0 ? 0.08 : 0.16),
        width: 0.6 + (k % 3) * 0.16,
        grip: [0, 0],
        ex: 0,
        ey: 0,
        follow: 10 + (k % 4) * 3,
        seg: 1,
        phase: k * 1.3,
      });
    }
  }

  at(s: number, pill: PillGeometry) {
    const { x, y, w: W, h: H, r, ls, P } = pill;
    s = ((s % P) + P) % P;
    if (s < ls) return { x: x + r + s, y, nx: 0, ny: -1 };
    s -= ls;
    if (s < Math.PI * r) {
      const a = -Math.PI / 2 + s / r;
      return {
        x: x + W - r + Math.cos(a) * r,
        y: y + r + Math.sin(a) * r,
        nx: Math.cos(a),
        ny: Math.sin(a),
      };
    }
    s -= Math.PI * r;
    if (s < ls) return { x: x + W - r - s, y: y + H, nx: 0, ny: 1 };
    s -= ls;
    const a = Math.PI / 2 + s / r;
    return {
      x: x + r + Math.cos(a) * r,
      y: y + r + Math.sin(a) * r,
      nx: Math.cos(a),
      ny: Math.sin(a),
    };
  }

  nearest(qx: number, qy: number, pill: PillGeometry) {
    const { x, w: W, r, ls } = pill;
    const cy = pill.y + r;
    const cx = Math.max(x + r, Math.min(x + W - r, qx));
    const dist = Math.hypot(qx - cx, qy - cy) - r;
    let s: number;
    if (qx > x + W - r) {
      s = ls + (Math.atan2(qy - cy, qx - cx) + Math.PI / 2) * r;
    } else if (qx < x + r) {
      let a = Math.atan2(qy - cy, qx - cx);
      if (a < -Math.PI / 2) a += Math.PI * 2;
      s = 2 * ls + Math.PI * r + (a - Math.PI / 2) * r;
    } else {
      s = qy < cy ? qx - (x + r) : ls + Math.PI * r + (x + W - r - qx);
    }
    return { s, dist };
  }

  loopDiff(a: number, b: number, P: number) {
    let d = (b - a) % P;
    if (d > P / 2) d -= P;
    if (d < -P / 2) d += P;
    return d;
  }

  snap(forceful: boolean) {
    if (this.mode === "idle" || this.mode === "snap") return;
    this.mode = "snap";
    if (!forceful) return;
    this.moundV -= 85;

    for (const st of this.strands) {
      if (this.spikes.length < MSPK) {
        this.spikes.push({
          s: st.s,
          tilt: (Math.random() - 0.5) * 0.8,
          len: 7 + Math.random() * 8,
          age: 0,
          life: 1.2 + Math.random() * 0.5,
        });
      }
      if (this.drops.length < MDROP && Math.random() < 0.65) {
        const i = 4 + Math.floor(Math.random() * 4);
        const x = st.x[i] ?? 0;
        const y = st.y[i] ?? 0;
        this.drops.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 60,
          vy: -60 - Math.random() * 40,
          r: 1.0 + Math.random() * 1.1,
          age: 0,
        });
      }
    }
  }

  update(
    dt: number,
    pointer: { x: number; y: number; active: boolean },
    pill: PillGeometry,
    sensePx: number,
    reachPx: number,
  ) {
    this.time += dt;
    const near = this.nearest(pointer.x, pointer.y, pill);
    const D = Math.max(0, near.dist);
    const live = pointer.active;

    // Proximity state machine
    if (this.mode === "idle" && live && D < sensePx) {
      this.mode = "seek";
    } else if (this.mode === "seek" && (!live || D > sensePx + 30)) {
      this.snap(false);
    } else if (this.mode === "seek" && D < reachPx) {
      this.mode = "grow";
      this.grow = 0;
    } else if (
      (this.mode === "grow" || this.mode === "hold") &&
      (!live || D > sensePx)
    ) {
      this.snap(true);
    }

    const seeking = this.mode === "seek";
    const holding = this.mode === "hold" || this.mode === "grow";
    const fT = seeking
      ? Math.max(0, Math.min(1, (sensePx - D) / Math.max(1, sensePx - reachPx)))
      : holding
        ? 1
        : 0;
    this.seekF += (fT - this.seekF) * Math.min(1, dt * 5);
    this.stretch = holding ? Math.min(1, D / sensePx) : 0;

    if (this.mode === "grow") {
      this.grow = Math.min(1, this.grow + dt / 0.28);
      if (this.grow >= 1) this.mode = "hold";
    }

    // Verlet integration
    const spreadPx = Math.max(12, Math.min(pill.w * 0.35, D * 0.4 + 14));
    let aliveCount = 0;

    for (const st of this.strands) {
      const targetS = near.s + st.spread * spreadPx;
      st.s +=
        this.loopDiff(st.s, targetS, pill.P) *
        Math.min(1, dt * (this.mode === "snap" ? 1.6 : 6.0));
      const root = this.at(st.s, pill);
      const rx = root.x - root.nx * 2;
      const ry = root.y - root.ny * 2;
      let pinTip = false;

      if (seeking) {
        const vx = pointer.x - rx;
        const vy = pointer.y - ry;
        const vl = Math.hypot(vx, vy) || 1;
        const ease = this.seekF * this.seekF * (3 - 2 * this.seekF);
        const len = Math.max(4, vl * 0.7 * ease);
        const sway = Math.sin(this.time * 3 + st.phase) * (4 + 6 * ease);
        const tx = rx + (vx / vl) * len - (vy / vl) * sway;
        const ty = ry + (vy / vl) * len + (vx / vl) * sway;
        const k = 1 - Math.exp(-dt * 6);
        st.ex += (tx - st.ex) * k;
        st.ey += (ty - st.ey) * k;
        pinTip = true;
        st.seg =
          (Math.hypot(st.ex - rx, st.ey - ry) * (st.slack + 0.05)) / (NP - 1);
      } else if (holding) {
        const gx = pointer.x + Math.sin(st.phase) * 6;
        const gy = pointer.y + Math.cos(st.phase) * 6;
        const k = 1 - Math.exp(-dt * 18);
        st.ex += (gx - st.ex) * k;
        st.ey += (gy - st.ey) * k;
        pinTip = true;
        st.seg = (Math.hypot(st.ex - rx, st.ey - ry) * st.slack) / (NP - 1);
      } else {
        st.seg *= Math.exp(-dt * 5.2);
        if (st.seg * (NP - 1) > 1.5) aliveCount++;
      }

      const damp = this.mode === "snap" ? 0.86 : 0.92;
      for (let i = 1; i < NP; i++) {
        const curX = st.x[i] ?? 0;
        const curPx = st.px[i] ?? 0;
        const curY = st.y[i] ?? 0;
        const curPy = st.py[i] ?? 0;
        const vx = (curX - curPx) * damp;
        const vy = (curY - curPy) * damp;
        st.px[i] = curX;
        st.py[i] = curY;
        st.x[i] = curX + vx;
        st.y[i] = curY + vy + 180 * dt * dt;
      }

      st.x[0] = rx;
      st.px[0] = rx;
      st.y[0] = ry;
      st.py[0] = ry;
      if (pinTip) {
        st.x[NP - 1] = st.ex;
        st.y[NP - 1] = st.ey;
      }

      const len = Math.max(0.01, st.seg);
      for (let it = 0; it < 12; it++) {
        for (let i = 0; i < NP - 1; i++) {
          const xi = st.x[i] ?? 0;
          const xnext = st.x[i + 1] ?? 0;
          const yi = st.y[i] ?? 0;
          const ynext = st.y[i + 1] ?? 0;
          const dx = xnext - xi;
          const dy = ynext - yi;
          const d = Math.hypot(dx, dy) || 0.0001;
          const diff = (d - len) / d;
          const a = i === 0 ? 0 : 0.5;
          const b = pinTip && i + 1 === NP - 1 ? 0 : i === 0 ? 1 : 0.5;
          const m = a + b || 1;
          st.x[i] = xi + dx * diff * (a / m);
          st.y[i] = yi + dy * diff * (a / m);
          st.x[i + 1] = xnext - dx * diff * (b / m);
          st.y[i + 1] = ynext - dy * diff * (b / m);
        }
      }
    }

    if (this.mode === "snap" && aliveCount === 0) {
      this.mode = "idle";
    }

    // Update spikes
    for (let k = this.spikes.length - 1; k >= 0; k--) {
      const sp = this.spikes[k];
      if (!sp) continue;
      sp.age += dt;
      if (sp.age > sp.life) this.spikes.splice(k, 1);
    }

    // Update droplets
    for (let k = this.drops.length - 1; k >= 0; k--) {
      const d = this.drops[k];
      if (!d) continue;
      d.age += dt;
      d.vy += 480 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.r *= Math.exp(-dt * 1.5);
      if (d.age > 0.85) this.drops.splice(k, 1);
    }
  }
}
