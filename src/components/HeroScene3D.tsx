import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  createBrowserScreenTexture,
  createDashboardTexture,
  createMobileScreenTexture,
  createEmblemTexture,
} from '../lib/heroTextures';

// Pre-allocated math helpers (zero GC inside animation loop)
const _tempObj = new THREE.Object3D();
const _tempColor = new THREE.Color();

function createRoundedPlateGeometry(
  width: number,
  height: number,
  radius: number,
  depth: number
): THREE.ExtrudeGeometry {
  const x = -width / 2;
  const y = -height / 2;
  const shape = new THREE.Shape();
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 3,
    curveSegments: 12,
  });
  geo.center();
  return geo;
}

export const HeroScene3D = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Detect software WebGL strictly via GPU renderer string
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 360);
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const handleContextRestored = () => {
      setWebglFailed(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070f, 0.045);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.set(0, 0.2, 8.6);

    // Mandatory Studio Environment Reflections (IBL)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced warm/cool + electric blue/violet 3-point lighting rig
    const hemiLight = new THREE.HemisphereLight(0x8bb6ff, 0x0e1326, 1.0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e8, 2.2);
    keyLight.position.set(5, 6, 6);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      const d = 5;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
    }
    scene.add(keyLight);

    const blueAccentLight = new THREE.PointLight(0x609dfb, 14, 18, 1.8);
    blueAccentLight.position.set(-4.2, 2.2, 3.2);
    scene.add(blueAccentLight);

    const violetRimLight = new THREE.PointLight(0xa14cff, 16, 20, 1.7);
    violetRimLight.position.set(4.0, -1.6, 2.8);
    scene.add(violetRimLight);

    const backRimLight = new THREE.DirectionalLight(0x7c8dff, 1.4);
    backRimLight.position.set(-2, 3, -6);
    scene.add(backRimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Materials library (varied roughness/metalness between adjacent parts)
    const chassisMetalMat = new THREE.MeshStandardMaterial({
      color: 0x151e34,
      metalness: 0.85,
      roughness: 0.24,
    });
    const trimBlueMat = new THREE.MeshStandardMaterial({
      color: 0x609dfb,
      emissive: 0x3b7df0,
      emissiveIntensity: 1.0,
      metalness: 0.6,
      roughness: 0.22,
    });
    const trimVioletMat = new THREE.MeshStandardMaterial({
      color: 0xa14cff,
      emissive: 0x8233e0,
      emissiveIntensity: 1.05,
      metalness: 0.55,
      roughness: 0.24,
    });
    const glassPlateMat = new THREE.MeshPhysicalMaterial({
      color: 0x0d152c,
      metalness: 0.15,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.82,
    });

    // Root hero composition group
    const heroGroup = new THREE.Group();
    heroGroup.position.set(0.05, 0.0, 0);
    scene.add(heroGroup);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [
      chassisMetalMat,
      trimBlueMat,
      trimVioletMat,
      glassPlateMat,
    ];
    const textures: THREE.Texture[] = [];

    // 1. MAIN FLOATING WEBSITE BROWSER MOCKUP (multi-part composite)
    const browserGroup = new THREE.Group();
    browserGroup.position.set(0.0, 0.18, 0.0);
    browserGroup.rotation.set(-0.08, -0.24, 0.02);
    heroGroup.add(browserGroup);

    const browserFrameGeo = createRoundedPlateGeometry(4.05, 2.74, 0.18, 0.11);
    const browserFrame = new THREE.Mesh(browserFrameGeo, chassisMetalMat);
    browserFrame.castShadow = !isSoftwareGl;
    browserFrame.receiveShadow = !isSoftwareGl;
    browserGroup.add(browserFrame);
    geometries.push(browserFrameGeo);

    // Glowing hairline outer perimeter rail
    const browserRailGeo = new THREE.EdgesGeometry(browserFrameGeo, 25);
    const browserRailMat = new THREE.LineBasicMaterial({
      color: 0x609dfb,
      transparent: true,
      opacity: 0.55,
    });
    const browserRail = new THREE.LineSegments(browserRailGeo, browserRailMat);
    browserRail.scale.set(1.005, 1.005, 1.02);
    browserGroup.add(browserRail);
    geometries.push(browserRailGeo);
    materials.push(browserRailMat);

    // Crisp screen canvas texture
    const browserTex = createBrowserScreenTexture(maxAniso);
    const browserScreenGeo = new THREE.PlaneGeometry(3.86, 2.56);
    const browserScreenMat = new THREE.MeshStandardMaterial({
      map: browserTex,
      roughness: 0.28,
      metalness: 0.05,
      emissiveMap: browserTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.62,
    });
    const browserScreen = new THREE.Mesh(browserScreenGeo, browserScreenMat);
    browserScreen.position.z = 0.095;
    browserGroup.add(browserScreen);
    geometries.push(browserScreenGeo);
    materials.push(browserScreenMat);
    textures.push(browserTex);

    // Thin back shadow accent bar behind browser
    const backPlateGeo = createRoundedPlateGeometry(3.8, 2.5, 0.16, 0.03);
    const backPlate = new THREE.Mesh(backPlateGeo, glassPlateMat);
    backPlate.position.set(0.14, -0.14, -0.22);
    browserGroup.add(backPlate);
    geometries.push(backPlateGeo);

    // 2. LAYERED FLOATING DASHBOARD INTERFACE PANEL (front-left)
    const dashboardGroup = new THREE.Group();
    dashboardGroup.position.set(-1.72, -1.02, 1.08);
    dashboardGroup.rotation.set(-0.08, 0.16, 0.03);
    heroGroup.add(dashboardGroup);

    const dashFrameGeo = createRoundedPlateGeometry(1.92, 1.36, 0.13, 0.06);
    const dashFrame = new THREE.Mesh(dashFrameGeo, chassisMetalMat);
    dashboardGroup.add(dashFrame);
    geometries.push(dashFrameGeo);

    const dashTex = createDashboardTexture(maxAniso);
    const dashScreenGeo = new THREE.PlaneGeometry(1.80, 1.24);
    const dashScreenMat = new THREE.MeshStandardMaterial({
      map: dashTex,
      roughness: 0.24,
      metalness: 0.08,
      emissiveMap: dashTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.72,
    });
    const dashScreen = new THREE.Mesh(dashScreenGeo, dashScreenMat);
    dashScreen.position.z = 0.068;
    dashboardGroup.add(dashScreen);
    geometries.push(dashScreenGeo);
    materials.push(dashScreenMat);
    textures.push(dashTex);

    const dashBorderGeo = new THREE.EdgesGeometry(dashFrameGeo, 25);
    const dashBorderMat = new THREE.LineBasicMaterial({
      color: 0xa14cff,
      transparent: true,
      opacity: 0.65,
    });
    const dashBorder = new THREE.LineSegments(dashBorderGeo, dashBorderMat);
    dashBorder.scale.set(1.006, 1.006, 1.02);
    dashboardGroup.add(dashBorder);
    geometries.push(dashBorderGeo);
    materials.push(dashBorderMat);

    // 3. FLOATING RESPONSIVE MOBILE MOCKUP (front-right)
    const mobileGroup = new THREE.Group();
    mobileGroup.position.set(1.92, -0.78, 0.92);
    mobileGroup.rotation.set(-0.06, -0.36, -0.05);
    heroGroup.add(mobileGroup);

    const mobileFrameGeo = createRoundedPlateGeometry(1.02, 1.86, 0.14, 0.07);
    const mobileFrame = new THREE.Mesh(mobileFrameGeo, chassisMetalMat);
    mobileGroup.add(mobileFrame);
    geometries.push(mobileFrameGeo);

    const mobileTex = createMobileScreenTexture(maxAniso);
    const mobileScreenGeo = new THREE.PlaneGeometry(0.92, 1.72);
    const mobileScreenMat = new THREE.MeshStandardMaterial({
      map: mobileTex,
      roughness: 0.22,
      metalness: 0.08,
      emissiveMap: mobileTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.72,
    });
    const mobileScreen = new THREE.Mesh(mobileScreenGeo, mobileScreenMat);
    mobileScreen.position.z = 0.074;
    mobileGroup.add(mobileScreen);
    geometries.push(mobileScreenGeo);
    materials.push(mobileScreenMat);
    textures.push(mobileTex);

    // 4. FLOATING WORDPRESS, ELEMENTOR, WOO & ACF EMBLEM TILES
    interface TileConfig {
      symbol: string;
      subtitle: string;
      accentA: string;
      accentB: string;
      pos: [number, number, number];
      rot: [number, number, number];
      phase: number;
    }

    const tileConfigs: TileConfig[] = [
      {
        symbol: 'W',
        subtitle: 'WordPress',
        accentA: '#609DFB',
        accentB: '#3B82F6',
        pos: [-2.05, 1.38, 0.65],
        rot: [0.06, 0.28, -0.08],
        phase: 0.0,
      },
      {
        symbol: 'E',
        subtitle: 'Elementor',
        accentA: '#A14CFF',
        accentB: '#D946EF',
        pos: [1.98, 1.34, 0.55],
        rot: [-0.08, -0.32, 0.07],
        phase: 1.7,
      },
      {
        symbol: 'Woo',
        subtitle: 'Commerce',
        accentA: '#609DFB',
        accentB: '#A14CFF',
        pos: [0.35, -1.78, 0.85],
        rot: [-0.14, -0.1, 0.04],
        phase: 3.1,
      },
    ];

    const tiles: { group: THREE.Group; baseY: number; phase: number; baseRot: [number, number, number] }[] = [];
    const tileBodyGeo = createRoundedPlateGeometry(0.84, 0.84, 0.16, 0.09);
    const tileFaceGeo = new THREE.PlaneGeometry(0.76, 0.76);
    geometries.push(tileBodyGeo, tileFaceGeo);

    tileConfigs.forEach((cfg) => {
      const tileGroup = new THREE.Group();
      tileGroup.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      tileGroup.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);

      const tileMesh = new THREE.Mesh(tileBodyGeo, chassisMetalMat);
      tileGroup.add(tileMesh);

      const tex = createEmblemTexture(
        cfg.symbol,
        cfg.subtitle,
        cfg.accentA,
        cfg.accentB,
        maxAniso
      );
      const faceMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.22,
        metalness: 0.1,
        emissiveMap: tex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.78,
      });
      const face = new THREE.Mesh(tileFaceGeo, faceMat);
      face.position.z = 0.085;
      tileGroup.add(face);

      // Rear mirrored accent plate for depth during tilt
      const backAccent = new THREE.Mesh(
        tileFaceGeo,
        cfg.accentA === '#A14CFF' ? trimVioletMat : trimBlueMat
      );
      backAccent.position.z = -0.082;
      backAccent.rotation.y = Math.PI;
      backAccent.scale.setScalar(0.82);
      tileGroup.add(backAccent);

      heroGroup.add(tileGroup);
      materials.push(faceMat);
      textures.push(tex);
      tiles.push({
        group: tileGroup,
        baseY: cfg.pos[1],
        phase: cfg.phase,
        baseRot: cfg.rot,
      });
    });

    // 5. GLOWING BLUE & VIOLET ORBITAL RINGS WITH ORBITING NODES
    const orbitGroup1 = new THREE.Group();
    orbitGroup1.rotation.set(1.18, 0.22, -0.35);
    heroGroup.add(orbitGroup1);

    const ringGeo1 = new THREE.TorusGeometry(2.95, 0.016, 16, 128);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x609dfb,
      emissive: 0x4b8bf5,
      emissiveIntensity: 1.5,
      metalness: 0.6,
      roughness: 0.2,
      transparent: true,
      opacity: 0.78,
    });
    orbitGroup1.add(new THREE.Mesh(ringGeo1, ringMat1));

    const nodeGeo = new THREE.OctahedronGeometry(0.085, 2);
    const nodeBlue = new THREE.Mesh(nodeGeo, trimBlueMat);
    nodeBlue.position.set(2.95, 0, 0);
    orbitGroup1.add(nodeBlue);

    const orbitGroup2 = new THREE.Group();
    orbitGroup2.rotation.set(1.42, -0.45, 0.48);
    heroGroup.add(orbitGroup2);

    const ringGeo2 = new THREE.TorusGeometry(3.32, 0.012, 16, 128);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0xa14cff,
      emissive: 0x8e38f5,
      emissiveIntensity: 1.45,
      metalness: 0.6,
      roughness: 0.2,
      transparent: true,
      opacity: 0.62,
    });
    orbitGroup2.add(new THREE.Mesh(ringGeo2, ringMat2));

    const nodeViolet = new THREE.Mesh(nodeGeo, trimVioletMat);
    nodeViolet.position.set(-3.32, 0, 0);
    orbitGroup2.add(nodeViolet);

    geometries.push(ringGeo1, ringGeo2, nodeGeo);
    materials.push(ringMat1, ringMat2);

    // 6. INSTANCED DEPTH PARTICLE FIELD (subtle cosmic architectural specks)
    const particleCount = 68;
    const speckGeo = new THREE.OctahedronGeometry(0.032, 0);
    const speckMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x609dfb,
      emissiveIntensity: 0.85,
      roughness: 0.3,
      metalness: 0.5,
    });
    const instancedSpecks = new THREE.InstancedMesh(
      speckGeo,
      speckMat,
      particleCount
    );
    instancedSpecks.frustumCulled = false;

    for (let i = 0; i < particleCount; i++) {
      const theta = (i / particleCount) * Math.PI * 2 * 3.1 + (i % 7) * 0.4;
      const radius = 2.6 + ((i * 37) % 100) / 42;
      const y = (((i * 53) % 100) / 100 - 0.5) * 4.4;
      _tempObj.position.set(
        Math.cos(theta) * radius,
        y,
        Math.sin(theta) * radius * 0.65 - 0.6
      );
      const s = 0.5 + ((i * 19) % 10) / 10;
      _tempObj.scale.setScalar(s);
      _tempObj.rotation.set(i * 0.3, i * 0.5, i * 0.2);
      _tempObj.updateMatrix();
      instancedSpecks.setMatrixAt(i, _tempObj.matrix);

      if (i % 3 === 0) _tempColor.setHex(0x609dfb);
      else if (i % 3 === 1) _tempColor.setHex(0xa14cff);
      else _tempColor.setHex(0xcbd5f5);
      instancedSpecks.setColorAt(i, _tempColor);
    }
    instancedSpecks.instanceMatrix.needsUpdate = true;
    if (instancedSpecks.instanceColor) instancedSpecks.instanceColor.needsUpdate = true;
    instancedSpecks.computeBoundingSphere();
    heroGroup.add(instancedSpecks);
    geometries.push(speckGeo);
    materials.push(speckMat);

    // Pre-warm shaders on GPU devices
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Mouse parallax tracking
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetPointer.x = THREE.MathUtils.clamp(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -1,
        1
      );
      targetPointer.y = THREE.MathUtils.clamp(
        ((e.clientY - rect.top) / rect.height) * 2 - 1,
        -1,
        1
      );
    };
    const onPointerLeave = () => {
      targetPointer.x = 0;
      targetPointer.y = 0;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    // Responsive sizing via ResizeObserver
    const handleResize = () => {
      const w = Math.max(container.clientWidth, 300);
      const h = Math.max(container.clientHeight, 340);
      camera.aspect = w / h;
      // Scale distance gently on narrower viewports so nothing clips
      const scaleFactor = w < 460 ? 10.6 : w < 620 ? 9.4 : 8.6;
      camera.position.z = scaleFactor;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    handleResize();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation loop with software WebGL pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let elapsedTotal = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 100);
      }
    }

    function renderFrame(dt: number) {
      const delta = Math.min(dt, 0.05);
      elapsedTotal += prefersReducedMotion ? 0 : delta;
      const t = elapsedTotal;

      // Silky damped mouse parallax
      currentPointer.x = THREE.MathUtils.damp(currentPointer.x, targetPointer.x, 4.0, delta);
      currentPointer.y = THREE.MathUtils.damp(currentPointer.y, targetPointer.y, 4.0, delta);

      heroGroup.rotation.y = currentPointer.x * 0.22 + Math.sin(t * 0.35) * 0.06;
      heroGroup.rotation.x = currentPointer.y * 0.14 + Math.cos(t * 0.28) * 0.03;

      // Layered depth breathing animations
      browserGroup.position.y = 0.18 + Math.sin(t * 0.85) * 0.08;
      dashboardGroup.position.y = -1.02 + Math.sin(t * 1.1 + 1.1) * 0.1;
      mobileGroup.position.y = -0.78 + Math.sin(t * 0.95 + 2.2) * 0.09;

      tiles.forEach((tile) => {
        tile.group.position.y = tile.baseY + Math.sin(t * 1.2 + tile.phase) * 0.11;
        tile.group.rotation.x = tile.baseRot[0] + Math.sin(t * 0.7 + tile.phase) * 0.06;
        tile.group.rotation.y = tile.baseRot[1] + Math.cos(t * 0.6 + tile.phase) * 0.08;
      });

      // Continuous subtle orbital rotation
      orbitGroup1.rotation.z = -0.35 + t * 0.22;
      orbitGroup2.rotation.z = 0.48 - t * 0.16;
      instancedSpecks.rotation.y = t * 0.04;

      renderer.render(scene, camera);
    }

    function tick() {
      if (disposed) return;
      renderFrame(clock.getDelta());
      if (prefersReducedMotion) return; // single static luxury frame
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    renderFrame(0.016);
    if (!prefersReducedMotion) {
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative w-full h-full min-h-[380px] flex items-center justify-center">
        <div className="relative w-full max-w-[480px] aspect-[4/3] rounded-2xl glass-panel p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <span className="ml-auto font-mono-num text-[11px] text-[#7E8AA6]">rahad-hassan.dev</span>
          </div>
          <div className="my-auto py-8 space-y-3">
            <div className="h-6 w-2/3 rounded bg-gradient-to-r from-[#609DFB]/60 to-[#A14CFF]/50" />
            <div className="h-3 w-full rounded bg-white/10" />
            <div className="h-3 w-5/6 rounded bg-white/10" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="h-14 rounded-xl bg-[#609DFB]/12 border border-[#609DFB]/25 flex items-center justify-center text-xs font-semibold text-[#F4F7FF]">WordPress</div>
            <div className="h-14 rounded-xl bg-[#A14CFF]/12 border border-[#A14CFF]/25 flex items-center justify-center text-xs font-semibold text-[#F4F7FF]">Elementor</div>
            <div className="h-14 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-xs font-semibold text-[#F4F7FF]">WooCommerce</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-[400px] sm:h-[460px] lg:h-[540px] select-none"
      aria-label="Interactive 3D composition showing floating website browser mockups, dashboard panels, and WordPress and Elementor modules"
    >
      {/* Atmospheric glow behind WebGL scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 42% 45%, rgba(96,157,251,0.34), rgba(161,76,255,0.22) 48%, rgba(5,7,15,0) 76%)',
        }}
      />
      <div ref={mountRef} className="relative z-10 w-full h-full" />
    </div>
  );
};
