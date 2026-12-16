import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { bounds, edgeOf, housePlacement, insideWithMargin, pointInPolygon, STREET } from "./plusGeometry";

// „Skaičiuoklė plus“ 3D vaizdas (Three.js): sklypas su gatve, namas, medžiai ir tvora kiekvienoje kraštinėje.
// Kraunamas tik šiame puslapyje (dinaminis import). Viskas piešiama programiškai – be 3D failų, kad greitai
// veiktų ir telefone; pasikartojančios dalys (stulpai, lamelės) – InstancedMesh. Piešiama tik pasikeitus vaizdui.
// Matmenys metrais; x – išilgai gatvės, z – gylis (gatvė +z pusėje), y – aukštis.

export type SceneFenceKind = "horizontal" | "louvre" | "vertical" | "boards" | "segment";

export interface SceneFence {
  kind: SceneFenceKind;
  // tvoros spalva (hex)
  color: string;
  // tvoros (užpildo) aukštis be pamatėlio, m
  height: number;
  plinth: boolean;
  // MTSoft modelio pavadinimas – lamelės profilio formai
  model: string;
  // horizontalioms lamelėms: žingsnis ir lamelės aukštis, m
  step?: number;
  face?: number;
  // vertikalioms lamelėms: tarpas (dalis lamelės pločio)
  gap?: number;
  twoSided?: boolean;
  // horizontalioms lamelėms: apkaustai – stulpų apdaila iš abiejų pusių su platesne kepure
  bindings?: boolean;
}

// Anga kraštinėje (metrais nuo kraštinės pradžios): vartai, varteliai ar pašto konsolė
export interface SceneOpening {
  kind: "sliding" | "swing" | "wicket" | "console";
  start: number;
  width: number;
  // stumdomi: į kurią pusę atsitraukia (žiūrint iš gatvės; kairė – link kraštinės pradžios)
  direction: "left" | "right";
  automatics: boolean;
}

export interface SceneData {
  corners: [number, number][];
  sides: { fence: SceneFence | null; mark: string | null; openings: SceneOpening[] }[];
  house: boolean;
}

export interface SceneLabel {
  index: number;
  x: number;
  y: number;
  visible: boolean;
}

// Kameros taikinys: kraštinės vieta `at` metrų nuo jos pradžios, matomas plotis `span` m, tvoros aukštis m
export interface CameraFocus {
  side: number;
  at: number;
  span: number;
  height: number;
}

export interface PlusScene {
  update(data: SceneData): void;
  // null – pradinis vaizdas (visas sklypas)
  focus(target: CameraFocus | null): void;
  resize(): void;
  rotate(degrees: number): void;
  zoom(factor: number): void;
  reset(): void;
  dispose(): void;
}

const POST_SPACING = 2.5;
const POST = 0.06;
// Apkaustas (MTSoft brėžinys, vaizdas iš viršaus): lygi 116 mm juosta per stulpą (4 cm stulpas + po 3,5 cm U profilių
// ir laisvumas), kraštai 10 mm užlenkti link tvoros ir dar 10 mm į vidų; prieš lameles iš gatvės ir iš kiemo pusės
const TRIM_WIDTH = 0.116;
const TRIM_RETURN = 0.01;
const TRIM_SHEET = 0.002;
// atstumas nuo tvoros vidurio iki apkausto užlenkimų (lamelės ir stulpas – iki 3 cm)
const TRIM_BACK = 0.031;
// Kepurė su apkaustais (MTSoft brėžinys „Kepurė 60mm, 60x40 stulpui“): 118 mm išilgai tvoros, 20 mm aukščio,
// viršus lygus su tvoros viršumi
const CAP_LENGTH = 0.118;
const CAP_HEIGHT = 0.02;
const PLINTH_HEIGHT = 0.2;
const PLINTH_THICKNESS = 0.05;
const GROUND_GAP = 0.05;
const UP = new THREE.Vector3(0, 1, 0);

type Point = [number, number];

// ---------- profiliai pagal MTSoft brėžinius (Nustatymai → Brėžiniai)

// Skerspjūvis milimetrais: [gylis, aukštis]. Gylis 0 – gatvės (išorinė) pusė, didėja į sklypą:
// MTSoft brėžiniuose kairė pusė – išorė, dešinė – vidus (visoms tvoroms).
// Horizontalioms lamelėms „aukštis“ – tikras aukštis; vertikalioms ir tvoralentėms – plotis išilgai tvoros.
// Užlenkimai (10 mm kraštai) nepiešiami – iš toli jų nesimato.
interface Profile {
  points: Point[];
  closed: boolean;
}

// Daimond: lygiagretainis – du statūs šonai ir nuožulnūs (30°) viršus/apačia
const daimond = (face: number, slant: number): Profile => {
  const depth = slant * Math.cos(Math.PI / 6);
  const rise = slant / 2;
  return { points: [[0, 0], [0, face], [depth, face + rise], [depth, rise]], closed: true };
};

const PROFILES: { match: RegExp; profile: Profile }[] = [
  { match: /daimond 60\/90/i, profile: daimond(89, 62) },
  { match: /daimond 40\/105/i, profile: daimond(106, 44.5) },
  { match: /daimond 60\/140/i, profile: daimond(141, 62) },
  // vertikali: 40 mm gylio, 105 ir 130 mm šonai
  { match: /daimond vertical/i, profile: { points: [[0, 0], [0, 105], [40, 130], [40, 25]], closed: true } },
  { match: /plank/i, profile: { points: [[0, 0], [0, 100], [40, 100], [40, 0]], closed: true } },
  { match: /eglė plus|egle plus/i, profile: { points: [[0, 0], [0, 73], [27.5, 105], [55, 73], [55, 0], [27.5, 32]], closed: true } },
  { match: /eglė|egle/i, profile: { points: [[0, 0], [0, 35], [27.5, 110], [55, 35], [55, 0]], closed: false } },
  // žaliuzi: 35 mm kojelė gatvės pusėje, 75 mm nuožulni aukštyn į sklypą, 65 mm stati plokštuma ir užlenkimas viduje
  { match: /žaliuz|zaliuz/i, profile: { points: [[0, 0], [0, 35], [55, 86], [55, 21], [48, 14]], closed: false } },
  // tvoralentė Dilė: 75 mm priekis, 20 mm gylis, 15 mm lentynėlės (Alba brėžinio nėra – kaip Dilė)
  { match: /.*/, profile: { points: [[20, 0], [20, 15], [0, 15], [0, 90], [20, 90], [20, 105]], closed: false } },
];

const profileOf = (model: string) => PROFILES.find(({ match }) => match.test(model))!.profile;

// profilio aukštis (ar plotis) metrais
const profileSize = (model: string) => Math.max(...profileOf(model).points.map(([, y]) => y)) / 1000;

// Linija paslinkta per `offset` į kairę (kryptis – taškų eilės tvarka); kampuose – nuožulnos sandūra
const offsetLine = (points: Point[], offset: number, closed: boolean): Point[] => {
  const count = points.length;
  const normalOf = (from: Point, to: Point): Point => {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
    return [-(to[1] - from[1]) / length, (to[0] - from[0]) / length];
  };
  return points.map((point, index) => {
    const prev = closed || index > 0 ? points[(index - 1 + count) % count]! : null;
    const next = closed || index < count - 1 ? points[(index + 1) % count]! : null;
    const n1 = prev ? normalOf(prev, point) : null;
    const n2 = next ? normalOf(point, next) : null;
    if (!n1 || !n2) {
      const n = (n1 ?? n2)!;
      return [point[0] + n[0] * offset, point[1] + n[1] * offset];
    }
    const mx = n1[0] + n2[0];
    const my = n1[1] + n2[1];
    const length = Math.hypot(mx, my) || 1;
    const cos = Math.max(0.25, (mx / length) * n1[0] + (my / length) * n1[1]);
    return [point[0] + (mx / length) * (offset / cos), point[1] + (my / length) * (offset / cos)];
  });
};

// Skardos skerspjūvis kaip THREE.Shape (metrais, gylis centruotas tvoros linijoje).
// `vertical` – formos x išilgai tvoros, y – gylis (vertikalioms lamelėms ir tvoralentėms);
// `mirror` – profilis apverstas gyliu (dvipusės tvoros vidinė eilė žiūri į sklypą).
const sheetShape = (model: string, vertical = false, mirror = false, thickness = 0.0018) => {
  const profile = profileOf(model);
  const depths = profile.points.map(([d]) => d);
  const middle = (Math.min(...depths) + Math.max(...depths)) / 2;
  let points = profile.points.map(([d, y]): Point => {
    const depth = ((d - middle) * (mirror ? -1 : 1)) / 1000;
    return vertical ? [y / 1000, depth] : [depth, y / 1000];
  });
  if (profile.closed) {
    // uždaras vamzdis: išorė prieš laikrodžio rodyklę, skylė – per storį į vidų
    const area = points.reduce((sum, [x, y], index) => {
      const [nx, ny] = points[(index + 1) % points.length]!;
      return sum + x * ny - nx * y;
    }, 0);
    if (area < 0) points = [...points].reverse();
    const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
    shape.holes.push(new THREE.Path(offsetLine(points, thickness, true).map(([x, y]) => new THREE.Vector2(x, y))));
    return shape;
  }
  const inner = offsetLine(points, thickness, false);
  const outline = [...points, ...inner.reverse()];
  return new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
};

// ---------- tekstūros (piešiamos drobėje)

const canvasTexture = (width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d")!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
};

// Segmento tinklas: 0,1 m pločio × 0,2 m aukščio langelis – du vertikalūs vielos strypai ir vienas horizontalus
const meshTexture = () =>
  canvasTexture(64, 128, (ctx) => {
    ctx.clearRect(0, 0, 64, 128);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(12, 0, 8, 128);
    ctx.fillRect(44, 0, 8, 128);
    ctx.fillRect(0, 60, 64, 8);
  });

// Trinkelės šaligatviui: 0,5 × 0,5 m plytelė
const pavingTexture = () =>
  canvasTexture(128, 128, (ctx) => {
    ctx.fillStyle = "#d9d9d6";
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = "#c2c2be";
    ctx.fillRect(0, 0, 128, 3);
    ctx.fillRect(0, 0, 3, 128);
    ctx.fillRect(0, 64, 128, 2);
    ctx.fillRect(64, 64, 2, 64);
  });

export function createPlusScene(canvas: HTMLCanvasElement, onLabels: (labels: SceneLabel[]) => void): PlusScene {
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#eef0f1");
  scene.fog = new THREE.Fog("#eef0f1", 120, 320);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 1000);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.09;
  controls.maxPolarAngle = Math.PI * 0.47;
  controls.minDistance = 3;
  controls.screenSpacePanning = false;
  // ratuku ar pirštais artinama ten, kur rodoma (pvz. prie tvoros), ne tik į sklypo vidurį
  controls.zoomToCursor = true;

  // ---------- šviesa
  scene.add(new THREE.HemisphereLight("#ffffff", "#b9bdb4", 1.6));
  const sun = new THREE.DirectionalLight("#fffaf0", 2.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);

  // ---------- žemė (pastovi)
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(1200, 1200),
    new THREE.MeshStandardMaterial({ color: "#e7e8e3", roughness: 1 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // ---------- medžiagos (kešuojamos)
  const materials = new Map<string, THREE.Material>();
  const textures: THREE.Texture[] = [];
  const material = (key: string, make: () => THREE.Material) => {
    let found = materials.get(key);
    if (!found) {
      found = make();
      materials.set(key, found);
    }
    return found;
  };
  const metal = (hex: string) =>
    material(`metal:${hex}`, () => new THREE.MeshStandardMaterial({ color: hex, metalness: 0.35, roughness: 0.5 }));
  const plain = (hex: string, roughness = 0.9) =>
    material(`plain:${hex}:${roughness}`, () => new THREE.MeshStandardMaterial({ color: hex, roughness }));
  const wire = (hex: string) =>
    material(`wire:${hex}`, () => {
      const texture = meshTexture();
      textures.push(texture);
      return new THREE.MeshStandardMaterial({
        color: hex,
        map: texture,
        // be alphaTest: iš toli (mažesnės mipmap'os) vielos lieka permatomu tinklu, o ne išnyksta
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        metalness: 0.3,
        roughness: 0.55,
      });
    });

  // ---------- geometrijos (kešuojamos; vienetinis ilgis – mastelis per instance)
  const geometries = new Map<string, THREE.BufferGeometry>();
  const geometry = (key: string, make: () => THREE.BufferGeometry) => {
    let found = geometries.get(key);
    if (!found) {
      found = make();
      geometries.set(key, found);
    }
    return found;
  };
  // vienetinė dėžė: x 0..1, y 0..1, z centruota
  const unitBox = () => geometry("box", () => new THREE.BoxGeometry(1, 1, 1).translate(0.5, 0.5, 0));
  // horizontali lamelė: ilgis x 0..1, profilis y–z (išorė +z)
  const horizontalLamel = (model: string) =>
    geometry(`h:${model}`, () =>
      new THREE.ExtrudeGeometry(sheetShape(model), { depth: 1, bevelEnabled: false, curveSegments: 1 }).rotateY(Math.PI / 2),
    );
  // vertikali lamelė ar tvoralentė: aukštis y 0..1, plotis x 0..profilio plotis (išorė +z)
  const verticalLamel = (model: string, mirror = false) =>
    geometry(`v:${model}:${mirror}`, () =>
      new THREE.ExtrudeGeometry(sheetShape(model, true, mirror), { depth: 1, bevelEnabled: false, curveSegments: 1 }).rotateX(-Math.PI / 2),
    );

  // ---------- kintama dalis (perpiešiama pasikeitus duomenims)
  let world = new THREE.Group();
  scene.add(world);

  const dispose = (object: THREE.Object3D) => {
    object.traverse((child) => {
      // kešuotos geometrijos ir medžiagos lieka; vienkartinės (be rakto) – atlaisvinamos
      const mesh = child as THREE.Mesh;
      if (mesh.geometry && !mesh.geometry.userData.cached) mesh.geometry.dispose();
    });
  };

  const matrix = new THREE.Matrix4();
  const rotation = new THREE.Quaternion();
  const position = new THREE.Vector3();
  const scale = new THREE.Vector3();

  interface Placement {
    x: number;
    y: number;
    z: number;
    angle: number;
    sx: number;
    sy: number;
    sz: number;
  }

  const instanced = (geo: THREE.BufferGeometry, mat: THREE.Material, list: Placement[], cast = true) => {
    if (!list.length) return;
    geo.userData.cached = true;
    const mesh = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((item, index) => {
      rotation.setFromAxisAngle(UP, item.angle);
      matrix.compose(position.set(item.x, item.y, item.z), rotation, scale.set(item.sx, item.sy, item.sz));
      mesh.setMatrixAt(index, matrix);
    });
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    world.add(mesh);
  };

  // ---------- aplinka: veja, šaligatvis ir gatvė prie A kraštinės, namas, medžiai

  // kraštinės kryptis ir išorinė normalė (plusGeometry.edgeOf – tinka ir įgaubtam sklypui)
  const sideFrame = (corners: Point[], index: number) => {
    const edge = edgeOf(corners, index);
    // kampas, kuriuo x ašis pasukama į kraštinės kryptį
    const angle = Math.atan2(-edge.dir[1], edge.dir[0]);
    return { ...edge, angle };
  };

  // juosta išilgai kraštinės: nuo `from` iki `to` metrų į išorę, pratęsta `extend` į abi puses
  const strip = (corners: Point[], from: number, to: number, extend: number, y: number, mat: THREE.Material, uvScale = 0) => {
    const { a, length, dir, normal, angle } = sideFrame(corners, 0);
    const width = to - from;
    const plane = new THREE.PlaneGeometry(length + extend * 2, width);
    if (uvScale) {
      const uv = plane.attributes.uv!;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * ((length + extend * 2) / uvScale), uv.getY(i) * (width / uvScale));
    }
    const mesh = new THREE.Mesh(plane, mat);
    mesh.rotation.order = "YXZ";
    mesh.rotation.set(-Math.PI / 2, angle, 0);
    const along = length / 2;
    const out = (from + to) / 2;
    mesh.position.set(a[0] + dir[0] * along + normal[0] * out, y, a[1] + dir[1] * along + normal[1] * out);
    mesh.receiveShadow = true;
    world.add(mesh);
  };

  const buildEnvironment = (data: SceneData) => {
    const corners = data.corners;

    // veja sklype
    const lawn = new THREE.Shape();
    corners.forEach(([x, z], index) => (index ? lawn.lineTo(x, -z) : lawn.moveTo(x, -z)));
    lawn.closePath();
    const lawnMesh = new THREE.Mesh(new THREE.ShapeGeometry(lawn).rotateX(-Math.PI / 2), plain("#d3ddc6", 1));
    lawnMesh.position.y = 0.004;
    lawnMesh.receiveShadow = true;
    world.add(lawnMesh);

    // šaligatvis, bortas ir gatvė prie A kraštinės
    const paving = material("paving", () => {
      const texture = pavingTexture();
      textures.push(texture);
      return new THREE.MeshStandardMaterial({ map: texture, roughness: 0.95 });
    });
    strip(corners, STREET.sidewalkFrom, STREET.sidewalkTo, 40, 0.012, paving, 0.5);
    strip(corners, STREET.sidewalkTo, STREET.curbTo, 40, 0.06, plain("#c9c9c5"));
    strip(corners, STREET.curbTo, STREET.roadTo, 40, 0.006, plain("#a3a6aa", 0.95));
    strip(corners, 6.3, 6.5, 40, 0.009, plain("#f2f2ee"));

    const { minX, maxX, minZ, maxZ } = bounds(corners);

    // namas (paprastas, tik vaizdui)
    const house = data.house ? housePlacement(corners) : null;
    if (house) buildHouse(house.cx, house.cz, house.width, house.depth);
    const clearOfHouse = ([x, z]: Point) =>
      !house || Math.abs(x - house.cx) > house.width / 2 + 2 || Math.abs(z - house.cz) > house.depth / 2 + 2;

    // medžiai: sklype – prie galinių kampų (jei telpa), už sklypo – keli toliau (ne ant gatvės)
    const street = sideFrame(corners, 0);
    const onStreet = ([x, z]: Point) => (x - street.a[0]) * street.normal[0] + (z - street.a[1]) * street.normal[1] > -1;
    const inner: Point[] = [
      [maxX - 2.2, minZ + 2.2],
      [minX + 2.4, minZ + 2.6],
      [maxX - 2, maxZ - 3],
    ].filter((point) => insideWithMargin(point as Point, corners, 1.6) && clearOfHouse(point as Point)) as Point[];
    const outer: Point[] = [
      [minX - 6, minZ - 5],
      [maxX + 7, minZ - 3],
      [maxX + 9, maxZ - 4],
    ].filter((point) => !pointInPolygon(point as Point, corners) && !onStreet(point as Point)) as Point[];
    [...inner, ...outer].forEach(([x, z], index) => buildTree(x, z, 0.85 + ((index * 37) % 5) * 0.08));
  };

  const buildHouse = (cx: number, cz: number, width: number, depth: number) => {
    const wall = plain("#f6f5f1", 0.85);
    const roof = plain("#5d6268", 0.7);
    const glass = material("glass", () => new THREE.MeshStandardMaterial({ color: "#3b4552", roughness: 0.25, metalness: 0.2 }));
    const gableWall = material("gable", () => new THREE.MeshStandardMaterial({ color: "#f6f5f1", roughness: 0.85, side: THREE.DoubleSide }));
    const wallHeight = 3;

    const body = new THREE.Mesh(new THREE.BoxGeometry(width, wallHeight, depth), wall);
    body.position.set(cx, wallHeight / 2, cz);
    body.castShadow = body.receiveShadow = true;
    world.add(body);

    // dvišlaitis stogas: kraigas išilgai x
    const overhang = 0.4;
    const rise = Math.min(2.4, depth * 0.38);
    const half = depth / 2 + overhang;
    const shape = new THREE.Shape();
    shape.moveTo(-half, 0);
    shape.lineTo(0, rise);
    shape.lineTo(half, 0);
    shape.lineTo(half, -0.18);
    shape.lineTo(0, rise - 0.18);
    shape.lineTo(-half, -0.18);
    shape.closePath();
    const roofMesh = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shape, { depth: width + overhang * 2, bevelEnabled: false }).rotateY(Math.PI / 2),
      roof,
    );
    roofMesh.position.set(cx - width / 2 - overhang, wallHeight, cz);
    roofMesh.castShadow = roofMesh.receiveShadow = true;
    world.add(roofMesh);

    // frontonai (trikampės sienos po stogu)
    const gable = new THREE.Shape();
    gable.moveTo(-depth / 2, 0);
    gable.lineTo(0, rise - 0.2);
    gable.lineTo(depth / 2, 0);
    gable.closePath();
    [-1, 1].forEach((side) => {
      const mesh = new THREE.Mesh(new THREE.ShapeGeometry(gable).rotateY(Math.PI / 2), gableWall);
      mesh.position.set(cx + (side * width) / 2, wallHeight, cz);
      mesh.castShadow = true;
      world.add(mesh);
    });

    // langai ir durys priekyje (gatvės pusėje) ir gale
    const front = cz + depth / 2 + 0.02;
    const back = cz - depth / 2 - 0.02;
    const count = Math.max(2, Math.min(4, Math.floor(width / 2.6)));
    for (let i = 0; i < count; i++) {
      const x = cx - width / 2 + ((i + 0.5) * width) / count;
      const isDoor = i === Math.floor(count / 2);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(isDoor ? 1.1 : 1.4, isDoor ? 2.15 : 1.3, 0.05), isDoor ? plain("#4a4f57", 0.6) : glass);
      pane.position.set(x, isDoor ? 1.075 : 1.55, front);
      world.add(pane);
      const rear = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.3, 0.05), glass);
      rear.position.set(x, 1.55, back);
      world.add(rear);
    }

    // kaminas
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.4, 0.5), plain("#8a8d91", 0.8));
    chimney.position.set(cx + width * 0.22, wallHeight + rise * 0.6, cz - depth * 0.12);
    chimney.castShadow = true;
    world.add(chimney);
  };

  const buildTree = (x: number, z: number, size: number) => {
    const trunk = new THREE.Mesh(
      geometry("trunk", () => new THREE.CylinderGeometry(0.1, 0.15, 1.8, 7).translate(0, 0.9, 0)),
      plain("#9a9088", 0.9),
    );
    trunk.geometry.userData.cached = true;
    trunk.position.set(x, 0, z);
    trunk.scale.setScalar(size);
    trunk.castShadow = true;
    world.add(trunk);

    const crown = new THREE.Mesh(
      geometry("crown", () => new THREE.IcosahedronGeometry(1.5, 1)),
      material("crown", () => new THREE.MeshStandardMaterial({ color: "#c7d3bf", roughness: 0.9, flatShading: true })),
    );
    crown.geometry.userData.cached = true;
    crown.position.set(x, 2.9 * size, z);
    crown.scale.set(size, size * 1.15, size);
    crown.castShadow = true;
    world.add(crown);
  };

  // ---------- tvora

  // Linija tarp dviejų taškų (įstrižainė, pvz. stumdomų vartų uodegos atrama)
  const beam = (from: THREE.Vector3, to: THREE.Vector3, size: number, mat: THREE.Material) => {
    const length = from.distanceTo(to);
    const mesh = new THREE.Mesh(geometry("beam", () => new THREE.BoxGeometry(1, 1, 1)), mat);
    mesh.geometry.userData.cached = true;
    mesh.position.copy(from).add(to).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), to.clone().sub(from).normalize());
    mesh.scale.set(length, size, size);
    mesh.castShadow = true;
    world.add(mesh);
  };

  // Namo numeris pašto konsolėje (tik vaizdui)
  const plateMaterial = () =>
    material("plate", () => {
      const texture = canvasTexture(128, 96, (ctx) => {
        ctx.fillStyle = "#f4f4f2";
        ctx.fillRect(0, 0, 128, 96);
        ctx.fillStyle = "#1f2328";
        ctx.font = "bold 64px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("12", 64, 52);
      });
      textures.push(texture);
      return new THREE.MeshStandardMaterial({ map: texture, roughness: 0.6 });
    });

  const buildFences = (data: SceneData) => {
    const corners = data.corners;
    const count = corners.length;

    const posts = new Map<string, { list: Placement[]; geo: THREE.BufferGeometry; mat: THREE.Material }>();
    const addPost = (key: string, mat: THREE.Material, item: Placement) => {
      const entry = posts.get(key) ?? { list: [], geo: unitBox(), mat };
      entry.list.push(item);
      posts.set(key, entry);
    };

    data.sides.forEach((side, index) => {
      const fence = side.fence;
      if (!fence) return;
      const { a, length, dir, normal, angle } = sideFrame(corners, index);
      const color = metal(fence.color);
      const dark = plain("#2b2f35", 0.5);
      const bottom = fence.plinth ? PLINTH_HEIGHT + 0.02 : GROUND_GAP;
      const top = bottom + fence.height;
      const segment = fence.kind === "segment";
      const postDepth = segment ? 0.04 : POST;

      const at = (t: number, offset = 0) => ({
        x: a[0] + dir[0] * t + normal[0] * offset,
        z: a[1] + dir[1] * t + normal[1] * offset,
      });
      const point = (t: number, y: number, offset = 0) => {
        const p = at(t, offset);
        return new THREE.Vector3(p.x, y, p.z);
      };

      // Stulpas, centruotas taške t (vartų stulpai – storesni)
      const post = (t: number, size: number) => {
        const shift = at(t - size / 2, 0);
        const depth = size === POST ? postDepth : size;
        const bound = fence.bindings && size === POST;
        addPost(`post:${fence.color}:${size}:${depth}`, color, {
          x: shift.x,
          y: 0,
          z: shift.z,
          angle,
          sx: size,
          // su apkaustais stulpas baigiasi po kepure, lygiai su tvoros viršumi
          sy: bound ? top - CAP_HEIGHT : top + (segment ? 0.03 : 0.02),
          sz: depth,
        });
        // apkaustai: nuo žemės (per visą pamatėlį) iki kepurės iš abiejų pusių (lygi juosta su užlenktais
        // kraštais); kepurė (118 × 78, 20 mm) uždengia stulpą su apkaustais, jos viršus lygus su tvora
        if (bound) {
          const height = top - CAP_HEIGHT;
          const left = t - TRIM_WIDTH / 2;
          const right = t + TRIM_WIDTH / 2;
          const sheet = (from: number, width: number, offset: number, depth: number) => {
            const p = at(from, offset);
            addPost(`trim:${fence.color}:${width}:${depth}`, color, { x: p.x, y: 0, z: p.z, angle, sx: width, sy: height, sz: depth });
          };
          [1, -1].forEach((sign) => {
            // priekis
            sheet(left, TRIM_WIDTH, sign * (TRIM_BACK + TRIM_RETURN - TRIM_SHEET / 2), TRIM_SHEET);
            // kraštai link tvoros
            sheet(left, TRIM_SHEET, sign * (TRIM_BACK + TRIM_RETURN / 2), TRIM_RETURN);
            sheet(right - TRIM_SHEET, TRIM_SHEET, sign * (TRIM_BACK + TRIM_RETURN / 2), TRIM_RETURN);
            // užlenkimai į vidų
            sheet(left, TRIM_RETURN, sign * (TRIM_BACK + TRIM_SHEET / 2), TRIM_SHEET);
            sheet(right - TRIM_RETURN, TRIM_RETURN, sign * (TRIM_BACK + TRIM_SHEET / 2), TRIM_SHEET);
          });
          const cap = at(t - CAP_LENGTH / 2, 0);
          addPost(`bindingCap:${fence.color}`, color, {
            x: cap.x,
            y: top - CAP_HEIGHT,
            z: cap.z,
            angle,
            sx: CAP_LENGTH,
            sy: CAP_HEIGHT,
            sz: 2 * (TRIM_BACK + TRIM_RETURN) + 0.002,
          });
          return;
        }
        // kepurė ant stulpo (skarda šiek tiek platesnė už stulpą)
        if (!segment) {
          const cap = at(t - size / 2 - 0.006, 0);
          addPost(`cap:${fence.color}:${size}`, color, {
            x: cap.x,
            y: top + 0.02,
            z: cap.z,
            angle,
            sx: size + 0.012,
            sy: 0.02,
            sz: depth + 0.012,
          });
        }
      };

      const plinths: Placement[] = [];
      const lamels: Placement[] = [];
      const frames: Placement[] = [];
      const back: Placement[] = [];
      let lamelGeo: THREE.BufferGeometry | null = null;
      let backGeo: THREE.BufferGeometry | null = null;
      const quads: number[] = [];
      const uvs: number[] = [];

      // Plokštuma, kurioje piešiamas užpildas: kraštinė arba pravertų vartų varčia (pasukta apie vyrį)
      type Frame = { at: (t: number, offset?: number) => { x: number; z: number }; angle: number };
      const base: Frame = { at, angle };
      const turned = (origin: { x: number; z: number }, u: Point, n: Point): Frame => ({
        at: (t: number, offset = 0) => ({ x: origin.x + u[0] * t + n[0] * offset, z: origin.z + u[1] * t + n[1] * offset }),
        angle: Math.atan2(-u[1], u[0]),
      });

      // Užpildas nuo `start` per `span` metrų, aukštyje y0…y0+height (tvoros tarpas ar vartų varčia)
      const fill = (start: number, span: number, y0: number, height: number, F: Frame = base) => {
        if (span <= 0.02 || height <= 0.05) return;
        const p = F.at(start);
        const y1 = y0 + height;

        if (fence.kind === "horizontal" || fence.kind === "louvre") {
          // lamelės kas `step` (MTSoft žingsnis pagal pramatomumą); lamelės aukštis – iš brėžinio
          const step = fence.step ?? 0.12;
          const size = profileSize(fence.model);
          const rows = Math.max(1, Math.floor((height - size) / step + 1e-6) + 1);
          const usable = (rows - 1) * step + size;
          for (let j = 0; j < rows; j++) {
            lamels.push({ x: p.x, y: y0 + (height - usable) / 2 + j * step, z: p.z, angle: F.angle, sx: span, sy: 1, sz: 1 });
          }
          lamelGeo = horizontalLamel(fence.model);
          // viršuje ir apačioje profilių nėra: lamelės galais įstatytos į U profilius prie stulpų
        } else if (fence.kind === "vertical") {
          const width = profileSize(fence.model);
          const gap = width * (fence.gap ?? 0.1);
          const columns = Math.max(1, Math.round((span + gap) / (width + gap)));
          const pitch = span / columns;
          const fit = Math.min(1, (pitch - 0.004) / width);
          for (let j = 0; j < columns; j++) {
            const q = F.at(start + j * pitch + (pitch - width * fit) / 2);
            lamels.push({ x: q.x, y: y0, z: q.z, angle: F.angle, sx: fit, sy: height, sz: 1 });
          }
          lamelGeo = verticalLamel(fence.model);
          frames.push({ x: p.x, y: y0 - 0.01, z: p.z, angle: F.angle, sx: span, sy: 0.035, sz: 0.05 });
          frames.push({ x: p.x, y: y1 - 0.025, z: p.z, angle: F.angle, sx: span, sy: 0.035, sz: 0.05 });
        } else if (fence.kind === "boards") {
          // tvoralentės ant dviejų skersinių; dvipusės – antra eilė kitoje pusėje per pusę žingsnio, veidu į sklypą
          const width = profileSize(fence.model);
          const twoSided = !!fence.twoSided;
          const pitch = twoSided ? width * 2 - 0.03 : width + 0.06;
          const columns = Math.max(1, Math.floor(span / pitch));
          const offset = (span - columns * pitch) / 2;
          for (let j = 0; j < columns; j++) {
            const q = F.at(start + offset + j * pitch, 0.025);
            lamels.push({ x: q.x, y: y0, z: q.z, angle: F.angle, sx: 1, sy: height, sz: 1 });
            if (twoSided && j < columns - 1) {
              const r = F.at(start + offset + j * pitch + pitch / 2, -0.025);
              back.push({ x: r.x, y: y0, z: r.z, angle: F.angle, sx: 1, sy: height, sz: 1 });
            }
          }
          lamelGeo = verticalLamel(fence.model);
          backGeo = verticalLamel(fence.model, true);
          [Math.min(0.25, height * 0.2), Math.max(height - 0.3, height * 0.75)].forEach((h) =>
            frames.push({ x: p.x, y: y0 + h, z: p.z, angle: F.angle, sx: span, sy: 0.05, sz: 0.025 }),
          );
        } else if (segment) {
          // tinklas – keturkampis su tekstūra (u – kas 0,1 m, v – kas 0,2 m), lenkimai – atskiros juostelės
          const q0 = F.at(start);
          const q1 = F.at(start + span);
          quads.push(
            q0.x, y0, q0.z, q1.x, y0, q1.z, q1.x, y1, q1.z,
            q0.x, y0, q0.z, q1.x, y1, q1.z, q0.x, y1, q0.z,
          );
          const u = span / 0.1;
          const v = height / 0.2;
          uvs.push(0, 0, u, 0, u, v, 0, 0, u, v, 0, v);
          const folds = height < 1.3 ? 2 : height < 1.9 ? 3 : 4;
          // lenkimas („V“): dvi vielos šiek tiek išlenktos į išorę
          const bent = F.at(start, 0.02);
          for (let j = 1; j <= folds; j++) {
            const y = y0 + (height * j) / (folds + 1) - 0.05;
            frames.push({ x: bent.x, y, z: bent.z, angle: F.angle, sx: span, sy: 0.008, sz: 0.008 });
            frames.push({ x: bent.x, y: y + 0.09, z: bent.z, angle: F.angle, sx: span, sy: 0.008, sz: 0.008 });
          }
        }
      };

      // Vartų varčia: rėmas iš 4 cm vamzdžio, viduje – tvoros užpildas
      const TUBE = 0.04;
      const leaf = (from: number, to: number, y0: number, y1: number, F: Frame = base) => {
        const width = to - from;
        if (width <= TUBE * 2) return;
        const p = F.at(from);
        const q = F.at(to - TUBE);
        frames.push({ x: p.x, y: y0, z: p.z, angle: F.angle, sx: width, sy: TUBE, sz: TUBE });
        frames.push({ x: p.x, y: y1 - TUBE, z: p.z, angle: F.angle, sx: width, sy: TUBE, sz: TUBE });
        frames.push({ x: p.x, y: y0, z: p.z, angle: F.angle, sx: TUBE, sy: y1 - y0, sz: TUBE });
        frames.push({ x: q.x, y: y0, z: q.z, angle: F.angle, sx: TUBE, sy: y1 - y0, sz: TUBE });
        fill(from + TUBE, width - TUBE * 2, y0 + TUBE, y1 - y0 - TUBE * 2, F);
      };

      // ---------- angos (vartai, varteliai, konsolė) ir tvoros atkarpos tarp jų
      const openings = [...(side.openings ?? [])].sort((p, q) => p.start - q.start);
      const runs: [number, number][] = [];
      let cursor = 0;
      openings.forEach((opening) => {
        if (opening.start - cursor > 0.05) runs.push([cursor, opening.start]);
        cursor = Math.max(cursor, opening.start + opening.width);
      });
      if (length - cursor > 0.05) runs.push([cursor, length]);

      // stulpų vietos: kampo stulpas bendras su ankstesne kraštine (jei ten tvora yra); vartų – storesni
      const postAt = new Map<number, number>();
      const putPost = (t: number, size: number) => {
        const key = Math.round(t * 50);
        postAt.set(key, Math.max(postAt.get(key) ?? 0, size));
      };
      const previous = data.sides[(index - 1 + count) % count]?.fence;

      runs.forEach(([from, to]) => {
        const spans = Math.max(1, Math.ceil((to - from) / POST_SPACING - 1e-6));
        const spacing = (to - from) / spans;
        for (let k = 0; k <= spans; k++) {
          const t = from + k * spacing;
          if (t < 0.01 && previous) continue;
          putPost(t, POST);
        }
        for (let k = 0; k < spans; k++) {
          const start = from + k * spacing + POST / 2;
          const span = spacing - POST;
          const p = at(start);
          if (fence.plinth) plinths.push({ x: p.x, y: 0, z: p.z, angle, sx: span, sy: PLINTH_HEIGHT, sz: PLINTH_THICKNESS });
          fill(start, span, bottom, fence.height);
        }
      });

      const GATE_POST = 0.08;
      openings.forEach((opening) => {
        const from = opening.start;
        const to = opening.start + opening.width;

        if (opening.kind === "console") {
          // pašto konsolė: 50 cm stulpas tvoros linijoje su pašto dėžute, domofonu ir numeriu gatvės pusėje
          if (!(from < 0.01 && previous)) putPost(from, POST);
          putPost(to, POST);
          const depth = 0.2;
          const height = top + 0.05;
          const p = at(from + POST / 2, 0);
          const width = to - from - POST;
          addPost(`console:${fence.color}`, color, { x: p.x, y: 0, z: p.z, angle, sx: width, sy: height, sz: depth });
          const face = depth / 2 + 0.004;
          const detail = (offsetX: number, w: number, y: number, h: number, mat: THREE.Material) => {
            const q = at(from + POST / 2 + offsetX, face);
            const mesh = new THREE.Mesh(geometry("detail", () => new THREE.BoxGeometry(1, 1, 1).translate(0.5, 0.5, 0)), mat);
            mesh.geometry.userData.cached = true;
            mesh.position.set(q.x, y, q.z);
            mesh.rotation.y = angle;
            mesh.scale.set(w, h, 0.008);
            world.add(mesh);
          };
          const middle = (width - 0.3) / 2;
          detail(middle, 0.3, height * 0.5, 0.035, dark);
          detail((width - 0.12) / 2, 0.12, height * 0.66, 0.18, dark);
          detail((width - 0.16) / 2, 0.16, height * 0.84, 0.11, plateMaterial());
          return;
        }

        putPost(from, GATE_POST);
        putPost(to, GATE_POST);
        // vartai stovi ant žemės (įvažiavime pamatėlio nėra), viršus – kaip tvoros
        const y0 = GROUND_GAP + 0.03;
        const y1 = top;
        const inner = from + GATE_POST / 2 + 0.015;
        const outer = to - GATE_POST / 2 - 0.015;

        // Varčios pravertos į kiemą – kad vaizde iš karto matytųsi, kur vartai (užpildas – kaip tvoros).
        // Kairioji sukasi apie vyrį `hinge` (varčia eina kraštinės kryptimi), dešinioji – apie vyrį savo gale.
        const AJAR = 0.4;
        const [cos, sin] = [Math.cos(AJAR), Math.sin(AJAR)];
        const leftLeaf = (hinge: number, width: number) => {
          const u: Point = [dir[0] * cos - normal[0] * sin, dir[1] * cos - normal[1] * sin];
          const n: Point = [normal[0] * cos + dir[0] * sin, normal[1] * cos + dir[1] * sin];
          const frame = turned(at(hinge), u, n);
          leaf(0, width, y0, y1, frame);
          return frame;
        };
        const rightLeaf = (hinge: number, width: number) => {
          const u: Point = [dir[0] * cos + normal[0] * sin, dir[1] * cos + normal[1] * sin];
          const n: Point = [normal[0] * cos - dir[0] * sin, normal[1] * cos - dir[1] * sin];
          const h = at(hinge);
          // varčios pradžia – laisvasis galas, nuo jo iki vyrio
          const frame = turned({ x: h.x - u[0] * width, z: h.z - u[1] * width }, u, n);
          leaf(0, width, y0, y1, frame);
          return frame;
        };

        if (opening.kind === "wicket") {
          const frame = leftLeaf(inner, outer - inner);
          // rankena gatvės pusėje prie laisvojo galo
          const h = frame.at(outer - inner - 0.09, 0.035);
          addPost(`handle`, dark, { x: h.x, y: 1.0, z: h.z, angle: frame.angle, sx: 0.12, sy: 0.025, sz: 0.025 });
        } else if (opening.kind === "swing") {
          const half = (outer - inner) / 2 - 0.01;
          const left = leftLeaf(inner, half);
          const right = rightLeaf(outer, half);
          if (opening.automatics) {
            // linijinės pavaros kiemo pusėje: nuo laikiklio ant stulpo (už vyrio) iki pravertos varčios –
            // sukasi kartu su varčia, todėl niekur nekyšo
            const y = 0.75;
            const reach = Math.min(0.6, half * 0.5);
            // laikiklis – trumpas strypas nuo stulpo kiemo pusės iki pavaros galo
            const drive = (t: number, onLeaf: { x: number; z: number }) => {
              const mount = point(t, y, -0.16);
              beam(point(t, y, -0.04), mount, 0.05, dark);
              beam(mount, new THREE.Vector3(onLeaf.x, y, onLeaf.z), 0.07, dark);
            };
            drive(from + 0.02, left.at(reach, -0.06));
            drive(to - 0.02, right.at(half - reach, -0.06));
          }
        } else {
          // stumdomi: varčia angoje, uodega (atsvara) – už angos atitraukimo pusėje, kiemo pusėje
          leaf(inner, outer, y0, y1);
          const width = opening.width;
          const tail = Math.max(1.2, width * 0.4);
          const right = opening.direction === "right";
          const tailFrom = right ? to : from - tail;
          const tailTo = right ? to + tail : from;
          const offset = -0.07;
          const b = at(tailFrom, offset);
          frames.push({ x: b.x, y: y0, z: b.z, angle, sx: tailTo - tailFrom, sy: 0.1, sz: 0.06 });
          // įstrižainė nuo varčios viršaus iki uodegos galo
          const edge = right ? to : from;
          const end = right ? tailTo : tailFrom;
          beam(point(edge, y1 - 0.06, offset), point(end, y0 + 0.1, offset), 0.04, color);
          // pamatas (banketė) po uodega
          const f = at(Math.min(tailFrom, tailTo) - 0.1, offset);
          plinths.push({ x: f.x, y: 0, z: f.z, angle, sx: tail + 0.2, sy: 0.03, sz: 0.3 });
          if (opening.automatics) {
            const m = at(right ? to + 0.25 : from - 0.55, -0.22);
            addPost(`motor`, dark, { x: m.x, y: 0, z: m.z, angle, sx: 0.3, sy: 0.32, sz: 0.2 });
          }
        }
      });

      postAt.forEach((size, key) => post(key / 50, size));

      instanced(unitBox(), plain("#c4c2bb", 0.95), plinths);
      if (lamelGeo) instanced(lamelGeo, color, lamels);
      if (backGeo) instanced(backGeo, color, back);
      instanced(unitBox(), color, frames, !segment);

      if (quads.length) {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.Float32BufferAttribute(quads, 3));
        geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
        geo.computeVertexNormals();
        const mesh = new THREE.Mesh(geo, wire(fence.color));
        world.add(mesh);
      }
    });

    posts.forEach((entry) => instanced(entry.geo, entry.mat, entry.list));
  };

  // ---------- kamera

  const home = { target: new THREE.Vector3(), position: new THREE.Vector3() };
  let sizeKey = "";
  let anchors: THREE.Vector3[] = [];
  let dirty = true;

  const fit = (corners: Point[]) => {
    const xs = corners.map(([x]) => x);
    const zs = corners.map(([, z]) => z);
    const L = Math.max(...xs) - Math.min(...xs);
    const W = Math.max(...zs) - Math.min(...zs);
    const radius = Math.hypot(L, W) / 2 + 2;
    // siauras vaizdas (telefonas) – toliau, kad tilptų plotis
    const fitWidth = camera.aspect < 1.05 ? 1.05 / camera.aspect : 1;
    const distance = (radius / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * 0.78 * fitWidth;
    const { cx, cz } = bounds(corners);
    home.target.set(cx, 0.4, cz + W * 0.08);
    home.position.copy(home.target).add(new THREE.Vector3(-0.42, 0.5, 0.9).normalize().multiplyScalar(distance));
    controls.maxDistance = distance * 3;

    // šešėlių kamera apima sklypą
    const shadow = sun.shadow.camera;
    const reach = radius + 12;
    shadow.left = -reach;
    shadow.right = reach;
    shadow.top = reach;
    shadow.bottom = -reach;
    shadow.near = 1;
    shadow.far = 200;
    shadow.updateProjectionMatrix();
    sun.position.set(cx - 30, 45, cz + 25);
    sun.target.position.set(cx, 0, cz);
    sun.target.updateMatrixWorld();
  };

  // ---------- sklandūs kameros judesiai (mygtukai)

  let tween: {
    from: THREE.Spherical;
    to: THREE.Spherical;
    fromTarget: THREE.Vector3;
    toTarget: THREE.Vector3;
    start: number;
    ms: number;
  } | null = null;
  const TWEEN_MS = 380;
  // perėjimas tarp žingsnių – lėčiau, kad būtų aišku, kur „nuskrido“
  const FOCUS_MS = 650;
  let corners: Point[] = [];

  const sphericalOf = (pos: THREE.Vector3, target: THREE.Vector3) => new THREE.Spherical().setFromVector3(pos.clone().sub(target));

  const animate = (to: THREE.Spherical, toTarget: THREE.Vector3, ms = TWEEN_MS) => {
    const from = sphericalOf(camera.position, controls.target);
    // trumpesnis kelias aplink
    let delta = to.theta - from.theta;
    delta = Math.atan2(Math.sin(delta), Math.cos(delta));
    to.theta = from.theta + delta;
    tween = { from, to, fromTarget: controls.target.clone(), toTarget, start: performance.now(), ms };
  };

  const stepTween = (now: number) => {
    if (!tween) return false;
    const t = Math.min(1, (now - tween.start) / tween.ms);
    const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
    const s = new THREE.Spherical(
      THREE.MathUtils.lerp(tween.from.radius, tween.to.radius, e),
      THREE.MathUtils.lerp(tween.from.phi, tween.to.phi, e),
      THREE.MathUtils.lerp(tween.from.theta, tween.to.theta, e),
    );
    controls.target.lerpVectors(tween.fromTarget, tween.toTarget, e);
    camera.position.setFromSpherical(s).add(controls.target);
    camera.lookAt(controls.target);
    if (t >= 1) tween = null;
    return true;
  };

  // ---------- piešimas

  const size = new THREE.Vector2();
  const projected = new THREE.Vector3();

  const emitLabels = () => {
    renderer.getSize(size);
    onLabels(
      anchors.map((anchor, index) => {
        projected.copy(anchor).project(camera);
        const x = ((projected.x + 1) / 2) * size.x;
        const y = ((1 - projected.y) / 2) * size.y;
        const visible = projected.z < 1 && x > -20 && x < size.x + 20 && y > -20 && y < size.y + 20;
        // prie krašto – etiketė prispaudžiama, kad nebūtų nukirpta
        return { index, x: Math.min(size.x - 48, Math.max(48, x)), y: Math.min(size.y - 20, Math.max(20, y)), visible };
      }),
    );
  };

  let frame = 0;
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    const moving = stepTween(now);
    const changed = controls.update();
    if (moving || changed || dirty) {
      dirty = false;
      renderer.render(scene, camera);
      emitLabels();
    }
  };
  frame = requestAnimationFrame(loop);

  controls.addEventListener("start", () => (tween = null));
  // ratukas ir pirštai kamerą atnaujina patys (controls.update viduje) – tada perpiešiama čia
  controls.addEventListener("change", () => (dirty = true));

  return {
    update(data) {
      scene.remove(world);
      dispose(world);
      world = new THREE.Group();
      scene.add(world);
      buildEnvironment(data);
      buildFences(data);
      corners = data.corners;

      // etiketės – už tvoros prie žemės, ilgiausios atkarpos be vartų viduryje (kad neuždengtų vartų)
      anchors = data.corners.map((_corner, index) => {
        const { a, dir, length, normal } = sideFrame(data.corners, index);
        const openings = [...(data.sides[index]?.openings ?? [])].sort((p, q) => p.start - q.start);
        const free: [number, number][] = [];
        let cursor = 0;
        openings.forEach((opening) => {
          free.push([cursor, opening.start]);
          cursor = Math.max(cursor, opening.start + opening.width);
        });
        free.push([cursor, length]);
        const best = free.reduce((x, y) => (y[1] - y[0] > x[1] - x[0] ? y : x));
        const t = (best[0] + best[1]) / 2;
        const out = index === 0 ? 1.4 : 1.6;
        return new THREE.Vector3(a[0] + dir[0] * t + normal[0] * out, 0.3, a[1] + dir[1] * t + normal[1] * out);
      });

      const key = data.corners.map(([x, z]) => `${x.toFixed(2)},${z.toFixed(2)}`).join(";");
      if (key !== sizeKey) {
        const first = !sizeKey;
        sizeKey = key;
        fit(data.corners);
        if (first) {
          controls.target.copy(home.target);
          camera.position.copy(home.position);
          camera.lookAt(home.target);
        } else animate(sphericalOf(home.position, home.target), home.target.clone());
      }
      dirty = true;
    },

    resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (sizeKey) {
        // kitas proporcijas – kitas atstumas (telefone vaizdas siauras)
        const corners = sizeKey.split(";").map((pair) => pair.split(",").map(Number) as Point);
        fit(corners);
      }
      dirty = true;
    },

    rotate(degrees) {
      const to = sphericalOf(camera.position, controls.target);
      to.theta += THREE.MathUtils.degToRad(degrees);
      animate(to, controls.target.clone());
    },

    zoom(factor) {
      const to = sphericalOf(camera.position, controls.target);
      to.radius = THREE.MathUtils.clamp(to.radius * factor, controls.minDistance, controls.maxDistance);
      animate(to, controls.target.clone());
    },

    reset() {
      animate(sphericalOf(home.position, home.target), home.target.clone());
    },

    focus(target) {
      if (!target || !corners[target.side]) {
        animate(sphericalOf(home.position, home.target), home.target.clone(), FOCUS_MS);
        return;
      }
      const { a, dir, normal } = sideFrame(corners, target.side);
      const point = new THREE.Vector3(a[0] + dir[0] * target.at, Math.min(target.height * 0.62, 1.3), a[1] + dir[1] * target.at);
      // iš lauko (gatvės) pusės, ~25° įstrižai ir šiek tiek iš viršaus
      const turn = THREE.MathUtils.degToRad(25);
      const horizontal = new THREE.Vector3(
        normal[0] * Math.cos(turn) + dir[0] * Math.sin(turn),
        0,
        normal[1] * Math.cos(turn) + dir[1] * Math.sin(turn),
      );
      // atstumas: kad tilptų `span` metrų pločio (siaurame ekrane – ir pagal plotį), su atsarga
      const vertical = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const half = Math.max(target.span / 2, target.height * 0.9) * 1.25;
      const distance = THREE.MathUtils.clamp(half / (vertical * Math.min(camera.aspect, 1.6)), controls.minDistance, controls.maxDistance);
      const phi = THREE.MathUtils.degToRad(72);
      const to = new THREE.Spherical(distance, phi, Math.atan2(horizontal.x, horizontal.z));
      animate(to, point, FOCUS_MS);
    },

    dispose() {
      cancelAnimationFrame(frame);
      controls.dispose();
      dispose(world);
      geometries.forEach((geo) => geo.dispose());
      materials.forEach((mat) => mat.dispose());
      textures.forEach((texture) => texture.dispose());
      ground.geometry.dispose();
      (ground.material as THREE.Material).dispose();
      renderer.dispose();
    },
  };
}
