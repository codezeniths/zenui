/**
 * Seeded 3D gradient noise (Perlin improved noise), returning values roughly in [-1, 1].
 */
export function createNoise(
  seed: number,
): (x: number, y: number, z: number) => number {
  const p = Array.from({ length: 256 }, (_, i) => i);
  let state = seed >>> 0 || 1;
  const random = () => {
    state = (state * 1_664_525 + 1_013_904_223) >>> 0;
    return state / 4_294_967_296;
  };
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const tmp = p[i] ?? 0;
    p[i] = p[j] ?? 0;
    p[j] = tmp;
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) {
    perm[i] = p[i & 255] ?? 0;
  }
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const grad = (hash: number, x: number, y: number, z: number) => {
    const h = hash & 15;
    const u = h < 8 ? x : y;
    let v = z;
    if (h < 4) {
      v = y;
    } else if (h === 12 || h === 14) {
      v = x;
    }
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  };

  return (x: number, y: number, z: number) => {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const Z = Math.floor(z) & 255;
    const fx = x - Math.floor(x);
    const fy = y - Math.floor(y);
    const fz = z - Math.floor(z);
    const u = fade(fx);
    const v = fade(fy);
    const w = fade(fz);
    const A = (perm[X] ?? 0) + Y;
    const AA = (perm[A] ?? 0) + Z;
    const AB = (perm[A + 1] ?? 0) + Z;
    const B = (perm[X + 1] ?? 0) + Y;
    const BA = (perm[B] ?? 0) + Z;
    const BB = (perm[B + 1] ?? 0) + Z;
    return lerp(
      lerp(
        lerp(
          grad(perm[AA] ?? 0, fx, fy, fz),
          grad(perm[BA] ?? 0, fx - 1, fy, fz),
          u,
        ),
        lerp(
          grad(perm[AB] ?? 0, fx, fy - 1, fz),
          grad(perm[BB] ?? 0, fx - 1, fy - 1, fz),
          u,
        ),
        v,
      ),
      lerp(
        lerp(
          grad(perm[AA + 1] ?? 0, fx, fy, fz - 1),
          grad(perm[BA + 1] ?? 0, fx - 1, fy, fz - 1),
          u,
        ),
        lerp(
          grad(perm[AB + 1] ?? 0, fx, fy - 1, fz - 1),
          grad(perm[BB + 1] ?? 0, fx - 1, fy - 1, fz - 1),
          u,
        ),
        v,
      ),
      w,
    );
  };
}
