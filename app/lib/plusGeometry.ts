// „Skaičiuoklė plus“: bendri matmenys ir sklypo (daugiakampio) skaičiavimai 3D vaizdui, planui ir skaičiuoklei
// (be Three.js – planas jo nekrauna). Taškai – [x, z] metrais; x – išilgai gatvės, z – gylis (gatvė +z pusėje).

export type PlotPoint = [number, number];

// Gatvė prie A kraštinės: šaligatvis ir važiuojamoji dalis, m nuo tvoros linijos į išorę
export const STREET = { sidewalkFrom: 0.15, sidewalkTo: 2.6, curbTo: 2.8, roadTo: 10 };

// Ženklinis plotas (pagal taškų eilę); stačiakampis A→B→C→D skaičiuoklėje – neigiamas
export const signedArea = (points: PlotPoint[]) =>
  points.reduce((sum, [x, z], index) => {
    const [nx, nz] = points[(index + 1) % points.length]!;
    return sum + x * nz - nx * z;
  }, 0) / 2;

export const polygonArea = (points: PlotPoint[]) => Math.abs(signedArea(points));

export const bounds = (points: PlotPoint[]) => {
  const xs = points.map(([x]) => x);
  const zs = points.map(([, z]) => z);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minZ = Math.min(...zs);
  const maxZ = Math.max(...zs);
  return { minX, maxX, minZ, maxZ, cx: (minX + maxX) / 2, cz: (minZ + maxZ) / 2, L: maxX - minX, W: maxZ - minZ };
};

// Kraštinė `index` (nuo taško index iki kito): ilgis, kryptis ir išorinė normalė (pagal apėjimo kryptį –
// tinka ir įgaubtam sklypui)
export const edgeOf = (points: PlotPoint[], index: number) => {
  const a = points[index]!;
  const b = points[(index + 1) % points.length]!;
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9;
  const dir: PlotPoint = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
  const normal: PlotPoint = signedArea(points) < 0 ? [-dir[1], dir[0]] : [dir[1], -dir[0]];
  const mid: PlotPoint = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return { a, b, length, dir, normal, mid };
};

export const pointInPolygon = ([x, z]: PlotPoint, points: PlotPoint[]) => {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, zi] = points[i]!;
    const [xj, zj] = points[j]!;
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
};

// Atstumas nuo taško iki artimiausios kraštinės
const distanceToEdges = ([x, z]: PlotPoint, points: PlotPoint[]) =>
  Math.min(
    ...points.map((a, index) => {
      const b = points[(index + 1) % points.length]!;
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1)));
      return Math.hypot(x - (a[0] + dx * t), z - (a[1] + dz * t));
    }),
  );

// Taškas sklype ir bent `margin` metrų nuo tvoros
export const insideWithMargin = (point: PlotPoint, points: PlotPoint[], margin: number) =>
  pointInPolygon(point, points) && distanceToEdges(point, points) >= margin;

// Ar kraštinės kertasi (netaisyklingas sklypas)
export const selfIntersects = (points: PlotPoint[]) => {
  const n = points.length;
  const cross = (o: PlotPoint, a: PlotPoint, b: PlotPoint) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const intersects = (p1: PlotPoint, p2: PlotPoint, q1: PlotPoint, q2: PlotPoint) =>
    cross(p1, p2, q1) * cross(p1, p2, q2) < 0 && cross(q1, q2, p1) * cross(q1, q2, p2) < 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      // gretimos kraštinės turi bendrą kampą
      if (j === i + 1 || (i === 0 && j === n - 1)) continue;
      if (intersects(points[i]!, points[(i + 1) % n]!, points[j]!, points[(j + 1) % n]!)) return true;
    }
  }
  return false;
};

// Namo vieta ir dydis (tik vaizdui), m: per vidurį, šiek tiek toliau nuo gatvės, bent 1,2 m nuo tvoros.
// Netelpa (sklypas per mažas ar keistos formos) – mažinamas; visai netelpa – null.
export const housePlacement = (points: PlotPoint[]) => {
  const box = bounds(points);
  const street = edgeOf(points, 0);
  for (const scale of [1, 0.8, 0.62, 0.48]) {
    const width = Math.min(12, Math.max(5, box.L * 0.38)) * scale;
    const depth = Math.min(9, Math.max(4.5, box.W * 0.32)) * scale;
    if (width < 3 || depth < 3) break;
    // centras – nuo gatvės šiek tiek į sklypo gilumą
    const cx = box.cx - street.normal[0] * box.W * 0.08;
    const cz = box.cz - street.normal[1] * box.W * 0.08;
    const corners: PlotPoint[] = [
      [cx - width / 2, cz - depth / 2],
      [cx + width / 2, cz - depth / 2],
      [cx + width / 2, cz + depth / 2],
      [cx - width / 2, cz + depth / 2],
    ];
    if (corners.every((corner) => insideWithMargin(corner, points, 1.2)) && pointInPolygon([cx, cz], points)) {
      // ir sklypo kraštinės per namą neina
      const crossesHouse = points.some(([x, z]) => x > cx - width / 2 && x < cx + width / 2 && z > cz - depth / 2 && z < cz + depth / 2);
      if (!crossesHouse) return { cx, cz, width, depth };
    }
  }
  return null;
};
