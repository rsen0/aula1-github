import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export const FILM_DURATION = 19;

type Handle = {
  replay: () => void;
  resize: () => void;
  dispose: () => void;
};

type FilmEvents = {
  onReveal: () => void;
  onHideLogo: () => void;
};

type NodeSeed = {
  origin: THREE.Vector3;
  appear: number;
  layer: number;
  radius: number;
};

const Y_AXIS = new THREE.Vector3(0, 1, 0);

function clamp(value: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}

function smooth(value: number) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

function span(time: number, start: number, end: number) {
  return smooth((time - start) / (end - start));
}

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function buildNodes() {
  const nodes: NodeSeed[] = [];
  const layers = [
    { z: 0.4, radius: 3.8, count: 16, appear: 0.2, size: 0.11 },
    { z: -2.8, radius: 4.8, count: 20, appear: 0.75, size: 0.09 },
    { z: -6.2, radius: 5.8, count: 18, appear: 1.3, size: 0.075 },
  ];

  layers.forEach((layer, layerIndex) => {
    for (let index = 0; index < layer.count; index += 1) {
      const angle = (index / layer.count) * Math.PI * 2 + layerIndex * 0.42;
      const radius = layer.radius * (0.4 + ((index * 13) % 9) / 14);
      nodes.push({
        origin: new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle * 1.12) * radius * 0.52 + ((index % 5) - 2) * 0.14,
          layer.z + ((index % 4) - 1.5) * 0.18,
        ),
        appear: layer.appear + index * 0.05,
        layer: layerIndex,
        radius: layer.size * (0.86 + (index % 4) * 0.08),
      });
    }
  });

  return nodes;
}

function nearestEdges(nodes: NodeSeed[]) {
  const edges: Array<[number, number]> = [];
  nodes.forEach((node, index) => {
    const distances = nodes
      .map((other, otherIndex) => ({
        otherIndex,
        distance: node.origin.distanceTo(other.origin),
        sameLayer: other.layer === node.layer,
      }))
      .filter((item) => item.otherIndex !== index)
      .sort((a, b) => a.distance - b.distance);

    distances.slice(0, 2).forEach((item) => {
      const a = Math.min(index, item.otherIndex);
      const b = Math.max(index, item.otherIndex);
      if (!edges.some((edge) => edge[0] === a && edge[1] === b)) edges.push([a, b]);
    });

    const bridge = distances.find((item) => !item.sameLayer && item.distance < 4.8);
    if (bridge) {
      const a = Math.min(index, bridge.otherIndex);
      const b = Math.max(index, bridge.otherIndex);
      if (!edges.some((edge) => edge[0] === a && edge[1] === b)) edges.push([a, b]);
    }
  });
  return edges;
}

function cameraAt(time: number) {
  const keys = [
    { t: 0, pos: new THREE.Vector3(0.35, 0.7, 15.8), look: new THREE.Vector3(0, 0, -2.2) },
    { t: 3, pos: new THREE.Vector3(-0.7, 0.42, 10.8), look: new THREE.Vector3(0.1, 0, -2.8) },
    { t: 6, pos: new THREE.Vector3(2.1, 0.85, 6.1), look: new THREE.Vector3(-0.2, 0.05, -2.6) },
    { t: 10, pos: new THREE.Vector3(-1.4, 1.15, 4.8), look: new THREE.Vector3(0.1, 0, -1.1) },
    { t: 13.2, pos: new THREE.Vector3(0.08, 0.12, 7.6), look: new THREE.Vector3(0, 0, 0) },
    { t: 16, pos: new THREE.Vector3(0, 0.04, 6.9), look: new THREE.Vector3(0, 0, 0) },
    { t: 19, pos: new THREE.Vector3(0, 0.02, 6.7), look: new THREE.Vector3(0, 0, 0) },
  ];

  let index = 0;
  while (index < keys.length - 2 && time > keys[index + 1].t) index += 1;
  const from = keys[index];
  const to = keys[index + 1];
  const local = smooth((time - from.t) / (to.t - from.t));
  return {
    pos: from.pos.clone().lerp(to.pos, local),
    look: from.look.clone().lerp(to.look, local),
  };
}

function placeCylinder(
  dummy: THREE.Object3D,
  start: THREE.Vector3,
  end: THREE.Vector3,
  thickness: number,
) {
  const direction = new THREE.Vector3().subVectors(end, start);
  const length = Math.max(direction.length(), 0.0001);
  dummy.position.copy(start).add(end).multiplyScalar(0.5);
  dummy.scale.set(thickness, length, thickness);
  dummy.quaternion.setFromUnitVectors(Y_AXIS, direction.normalize());
  dummy.updateMatrix();
}

export function createBrandFilm(canvas: HTMLCanvasElement, events: FilmEvents): Handle {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setClearColor("#071018", 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2("#071018", 0.038);

  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 60);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;

  scene.add(new THREE.AmbientLight("#9bb0c0", 0.18));
  const key = new THREE.DirectionalLight("#e7f1f7", 1.55);
  key.position.set(3.4, 4.8, 6.2);
  scene.add(key);
  const fill = new THREE.PointLight("#7eb4d0", 16, 26, 2);
  fill.position.set(2.4, 1.6, 5.2);
  scene.add(fill);
  const rim = new THREE.PointLight("#6d63c9", 11, 22, 2);
  rim.position.set(-3.4, -1.2, 1.6);
  scene.add(rim);

  const nodes = buildNodes();
  const edges = nearestEdges(nodes);
  const nodePositions = nodes.map((node) => node.origin.clone());
  const dummy = new THREE.Object3D();

  const sphereGeometry = new THREE.SphereGeometry(1, 24, 18);
  const sphereMaterial = new THREE.MeshPhysicalMaterial({
    color: "#7eb4d0",
    metalness: 0.86,
    roughness: 0.18,
    clearcoat: 0.55,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.05,
    emissive: "#1a4a62",
    emissiveIntensity: 0.32,
    transparent: true,
    opacity: 0,
  });
  const spheres = new THREE.InstancedMesh(sphereGeometry, sphereMaterial, nodes.length);
  spheres.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(spheres);

  const cylinderGeometry = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true);
  const cylinderMaterial = new THREE.MeshPhysicalMaterial({
    color: "#5f97b3",
    metalness: 0.7,
    roughness: 0.24,
    clearcoat: 0.35,
    envMapIntensity: 0.85,
    emissive: "#16384a",
    emissiveIntensity: 0.2,
    transparent: true,
    opacity: 0,
  });
  const cylinders = new THREE.InstancedMesh(cylinderGeometry, cylinderMaterial, edges.length);
  cylinders.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(cylinders);

  const pulseGeometry = new THREE.SphereGeometry(0.045, 12, 10);
  const pulses = Array.from({ length: 14 }, (_, index) => {
    const material = new THREE.MeshPhysicalMaterial({
      color: index % 4 === 0 ? "#d7c09a" : "#e7f4fb",
      metalness: 0.2,
      roughness: 0.12,
      emissive: index % 4 === 0 ? "#8a7044" : "#7eb4d0",
      emissiveIntensity: 0.85,
      transparent: true,
      opacity: 0,
    });
    const mesh = new THREE.Mesh(pulseGeometry, material);
    scene.add(mesh);
    return { mesh, edge: index % Math.max(edges.length, 1), offset: index / 14 };
  });

  const scan = new THREE.PointLight("#9ec9de", 0, 8, 2);
  scene.add(scan);

  let frame = 0;
  let start = 0;
  let pausedAt = 0;
  let running = true;
  let hidden = document.hidden;
  let logoVisible = false;

  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(Math.max(1, width), Math.max(1, height), false);
    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
  };
  resize();

  const update = (time: number) => {
    const formed = span(time, 2.4, 5.8);
    const architecture = span(time, 6, 9.2);
    const converge = span(time, 10.2, 13.4);
    const reveal = span(time, 13.1, 15.2);
    const clear = span(time, 13.6, 16.1);
    const sceneFade = 1 - clear;

    nodes.forEach((node, index) => {
      const appear = span(time, node.appear, node.appear + 1.15);
      const drift = new THREE.Vector3(
        Math.sin(time * 0.22 + index) * 0.04,
        Math.cos(time * 0.18 + index * 0.7) * 0.03,
        0,
      );
      nodePositions[index].copy(node.origin).add(drift).lerp(new THREE.Vector3(0, 0, 0), converge);
      const scale = node.radius * mix(0.15, 1, appear) * (1 - reveal * 0.92);
      dummy.position.copy(nodePositions[index]);
      dummy.scale.setScalar(Math.max(scale, 0.0001));
      dummy.quaternion.identity();
      dummy.updateMatrix();
      spheres.setMatrixAt(index, dummy.matrix);
    });
    spheres.instanceMatrix.needsUpdate = true;
    sphereMaterial.opacity = sceneFade;

    edges.forEach((edge, index) => {
      placeCylinder(dummy, nodePositions[edge[0]], nodePositions[edge[1]], 0.018 + formed * 0.01);
      cylinders.setMatrixAt(index, dummy.matrix);
    });
    cylinders.instanceMatrix.needsUpdate = true;
    cylinderMaterial.opacity = formed * sceneFade * 0.92;

    pulses.forEach((pulse) => {
      const edge = edges[pulse.edge];
      if (!edge) return;
      const local = (time * 0.16 + pulse.offset) % 1;
      pulse.mesh.position.lerpVectors(nodePositions[edge[0]], nodePositions[edge[1]], local);
      (pulse.mesh.material as THREE.MeshPhysicalMaterial).opacity = formed * sceneFade;
    });

    const scanTravel = span(time, 6.1, 9.6);
    scan.position.set(mix(-2.4, 2.4, scanTravel), mix(1.4, -1.2, scanTravel), mix(1.2, -4.8, scanTravel));
    scan.intensity = architecture * sceneFade * 10;

    fill.intensity = mix(16, 5, reveal);
    rim.intensity = mix(11, 3, reveal);

    if (reveal > 0.08 && !logoVisible) {
      logoVisible = true;
      events.onReveal();
    }

    const view = cameraAt(time);
    camera.position.copy(view.pos);
    camera.lookAt(view.look);
  };

  const restartCycle = () => {
    start = 0;
    pausedAt = 0;
    if (logoVisible) {
      logoVisible = false;
      events.onHideLogo();
    }
  };

  const tick = (now: number) => {
    if (!running) return;
    if (hidden) return;
    if (!start) start = now;
    let time = (now - start) / 1000;
    if (time >= FILM_DURATION) {
      restartCycle();
      start = now;
      time = 0;
    }
    update(time);
    renderer.render(scene, camera);
    frame = requestAnimationFrame(tick);
  };

  const onVisibility = () => {
    hidden = document.hidden;
    if (hidden) {
      pausedAt = performance.now();
      cancelAnimationFrame(frame);
      return;
    }
    if (start && pausedAt) start += performance.now() - pausedAt;
    pausedAt = 0;
    frame = requestAnimationFrame(tick);
  };
  document.addEventListener("visibilitychange", onVisibility);

  const replay = () => {
    cancelAnimationFrame(frame);
    restartCycle();
    frame = requestAnimationFrame(tick);
  };

  frame = requestAnimationFrame(tick);

  return {
    replay,
    resize,
    dispose: () => {
      running = false;
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibility);
      sphereGeometry.dispose();
      sphereMaterial.dispose();
      cylinderGeometry.dispose();
      cylinderMaterial.dispose();
      pulseGeometry.dispose();
      pulses.forEach((pulse) => (pulse.mesh.material as THREE.Material).dispose());
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
