import {
  Box3,
  DirectionalLight,
  MathUtils,
  Mesh,
  type Material,
  Raycaster,
  Vector2,
  NeutralToneMapping,
  PCFShadowMap,
  OrthographicCamera,
  PMREMGenerator,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Match the homepage’s four-pixel newsprint screen on unfocused materials.
// The depth buffer still handles the cables and rails in front of a device.
function printed(material: Material, ink: { value: number }, spacing: { value: number }) {
  const copy = material.clone();
  copy.onBeforeCompile = (shader) => {
    shader.uniforms.ink = ink;
    shader.uniforms.spacing = spacing;
    shader.fragmentShader = 'uniform float ink, spacing;\n' + shader.fragmentShader.replace(
      '#include <colorspace_fragment>',
      `#include <colorspace_fragment>
      if (ink > 0.0) {
        vec2 cell = fract(gl_FragCoord.xy / spacing) - 0.5;
        float gray = dot(gl_FragColor.rgb, vec3(.213, .715, .072));
        float tone = clamp((gray + length(cell) * .78 - .105) * 2.15 - .68, 0.0, 1.0);
        gl_FragColor.rgb = vec3(.09, .085, .07) + tone * vec3(.88, .86, .81);
      }`,
    );
  };
  return copy;
}

export async function createRack(canvas: HTMLCanvasElement, parts: string[] = []) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const { scene: rack } = await loader.loadAsync('/models/homelab.glb');
  const scene = new Scene();
  const studio = new RoomEnvironment();
  const generator = new PMREMGenerator(renderer);
  scene.environment = generator.fromScene(studio, 0.04).texture;
  scene.environmentIntensity = 0.67;
  generator.dispose();
  studio.dispose();

  const key = new DirectionalLight(0xfffaf5, 2.45);
  key.position.set(-0.55, 0.91, 0.65);
  key.castShadow = true;
  key.target.position.set(0, 0.227, -0.118);
  key.shadow.mapSize.set(1536, 1536);
  Object.assign(key.shadow.camera, {
    left: -0.32,
    right: 0.32,
    bottom: -0.32,
    top: 0.32,
    near: 0.6,
    far: 1.65,
  });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias = 0.0006;
  key.shadow.radius = 3;
  const rim = new DirectionalLight(0xe5efff, 1.6);
  rim.position.set(4, 3, -3);
  scene.add(key, key.target, rim, rack);
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.01, 5);
  const center = new Vector3(0, 0.227, -0.118);
  const target = new Vector3();
  const spacing = { value: 4 };
  const ray = new Raycaster();
  const pointer = new Vector2();
  const surfaces: Mesh[] = [];
  const meshes = new Map<Mesh, string>();
  const materials = new Map<string, Material>();
  const inks = new Map<string, { value: number }>();
  const assemblies = rack.children.map(group => {
    // The aluminum frame and both smoked side panels form one enclosure.
    const id = parts.includes('01') && group.name.startsWith('02')
      ? '01' : parts.find(prefix => group.name.startsWith(prefix)) ?? '';
    const matches = (part: string) => id === part || group.name.startsWith(part);
    const ink = inks.get(id) ?? { value: 0 };
    inks.set(id, ink);
    group.traverse(object => {
      if (!(object instanceof Mesh)) return;
      object.castShadow = object.receiveShadow = !object.material.transparent;
      if (object.material.transparent) object.material.depthWrite = false;
      if (!parts.length) return;
      meshes.set(object, id);
      // Patch leads cross the faceplates. Let a pointer over a cable hit
      // the device underneath it, while solid frame panels still occlude it.
      if (!group.name.startsWith('11')) surfaces.push(object);
      // A shared material can occur on both the frame and a removable part.
      const key = id + ':' + object.material.uuid;
      const material = materials.get(key) ?? printed(object.material, ink, spacing);
      materials.set(key, material);
      object.material = material;
    });
    return { group, matches, home: group.position.clone(), bounds: new Box3().setFromObject(group) };
  });

  // Project the rear face of the splitter so its callout follows a hand turn.
  const splitter = assemblies.find(({ group }) => group.name.startsWith('16'));
  const rearPoint = new Vector3();
  if (splitter) {
    splitter.bounds.getCenter(rearPoint);
    rearPoint.z = splitter.bounds.min.z;
  }
  const projected = new Vector3();
  function rearPin() {
    return projected.copy(rearPoint).project(camera);
  }

  function pick(x: number, y: number) {
    ray.setFromCamera(pointer.set(x * 2 - 1, 1 - y * 2), camera);
    const hit = ray.intersectObjects(surfaces, false)[0];
    return hit ? meshes.get(hit.object as Mesh) ?? '' : '';
  }

  const focus = new Vector3();
  const bounds = new Box3();
  const offset = new Vector3();
  const retreat = new Vector3();
  const fullFrame = 0.632;
  let closeFrame = fullFrame;
  let selected = '';
  let shadowPose: string | undefined;

  function draw(part: string, yaw: number, pitch: number, progress = 1, hover = '') {
    const width = canvas.clientWidth;
    if (!width) return;
    const size = Math.min(Math.round(width * Math.min(Math.max(1.5, devicePixelRatio), 2)), 2048);
    if (canvas.width !== size) renderer.setSize(size, size, false);
    spacing.value = 4 * size / width;
    if (part !== selected) {
      selected = part;
      bounds.makeEmpty();
      for (const { matches, bounds: box } of assemblies) {
        if (matches(part)) bounds.union(box);
      }
      bounds.getCenter(focus);
      closeFrame = part === '01' ? fullFrame : bounds.getSize(offset).length() * 1.1;
    }

    const highlight = part || hover;
    for (const [id, ink] of inks) {
      ink.value = highlight && id !== highlight ? 1 : 0;
    }

    // The first movement clears the rails. The camera follows a shallow arc
    // as the rest of the rack retreats camera-right, outside the frame.
    const t = part ? progress : 0;
    const follow = MathUtils.smootherstep(t, 0.07, 0.93);
    const clear = MathUtils.smoothstep(t, 0.12, 0.69);
    // Keep the enclosure planted. The splitter exits through the rear.
    const travel = part === '01' ? 0 : part === '16' ? -0.21 : 0.21;
    const slide = travel * (1 - (1 - t) ** 4);
    offset.set(0, 0, slide * (1 - follow));
    retreat.set(Math.cos(yaw), 0, -Math.sin(yaw)).multiplyScalar(0.85 * clear);
    for (const { group, home, matches } of assemblies) {
      const moving = matches(part);
      group.visible = moving || clear < 1;
      group.position.copy(home).add(moving ? offset : retreat);
    }
    target.lerpVectors(center, focus, follow);
    if (part !== '01') target.y -= 0.018 * Math.sin(Math.PI * t);
    const frame = MathUtils.lerp(fullFrame, closeFrame, follow);
    camera.zoom = 2 / frame;
    camera.updateProjectionMatrix();
    camera.position.setFromSphericalCoords(2, Math.PI / 2 - pitch, yaw).add(target);
    camera.lookAt(target);

    // The two stationary poses each need one shadow pass, regardless of
    // how long the user spends orbiting or pointing at individual parts.
    const pose = t === 1 ? part : '';
    if (shadowPose !== pose) {
      renderer.shadowMap.needsUpdate = true;
      shadowPose = pose;
    }
    renderer.render(scene, camera);
  }

  return Object.assign(draw, { pick, rearPin });
}
