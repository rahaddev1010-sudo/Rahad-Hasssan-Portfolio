import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const _tempObj = new THREE.Object3D();
const _tempColor = new THREE.Color();

export const GlobalSpace3D = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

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
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x05070f, 1);

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070f, 0.042);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 80);
    camera.position.set(0, 0, 12);

    // Studio IBL environment so floating metallic/glass sculptures reflect richly
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Lighting rig matching brand palette (#609DFB electric blue & #A14CFF violet)
    const hemi = new THREE.HemisphereLight(0x609dfb, 0x160d2e, 0.9);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xeef4ff, 1.6);
    key.position.set(6, 8, 10);
    scene.add(key);

    const blueLight = new THREE.PointLight(0x609dfb, 24, 34, 1.5);
    blueLight.position.set(-7, 2, 4);
    scene.add(blueLight);

    const violetLight = new THREE.PointLight(0xa14cff, 26, 36, 1.5);
    violetLight.position.set(7, -8, 3);
    scene.add(violetLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // Shared materials
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x10182b,
      metalness: 0.88,
      roughness: 0.24,
    });
    const wireBlueMat = new THREE.MeshBasicMaterial({
      color: 0x609dfb,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wireVioletMat = new THREE.MeshBasicMaterial({
      color: 0xa14cff,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const glowBlueMat = new THREE.MeshStandardMaterial({
      color: 0x609dfb,
      emissive: 0x4b8bf5,
      emissiveIntensity: 1.1,
      metalness: 0.5,
      roughness: 0.25,
      transparent: true,
      opacity: 0.45,
    });
    const glowVioletMat = new THREE.MeshStandardMaterial({
      color: 0xa14cff,
      emissive: 0x8233e0,
      emissiveIntensity: 1.1,
      metalness: 0.5,
      roughness: 0.25,
      transparent: true,
      opacity: 0.42,
    });
    materials.push(darkMetalMat, wireBlueMat, wireVioletMat, glowBlueMat, glowVioletMat);

    // 1. Vertical 3D Architectural Sculptures spaced down the scroll tunnel
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const sculptures: {
      group: THREE.Group;
      baseRot: [number, number, number];
      speedX: number;
      speedY: number;
      bobPhase: number;
      baseY: number;
    }[] = [];

    const icoGeo = new THREE.IcosahedronGeometry(1.7, 1);
    const octGeo = new THREE.OctahedronGeometry(1.25, 0);
    const torusGeo = new THREE.TorusGeometry(2.6, 0.025, 16, 100);
    const knotGeo = new THREE.TorusKnotGeometry(1.2, 0.24, 96, 14, 2, 3);
    const ringGeo = new THREE.TorusGeometry(1.85, 0.018, 12, 80);
    geometries.push(icoGeo, octGeo, torusGeo, knotGeo, ringGeo);

    interface SculptureDef {
      x: number;
      y: number;
      z: number;
      scale: number;
      type: 'ico' | 'knot' | 'oct' | 'rings';
      accent: 'blue' | 'violet';
      speedX: number;
      speedY: number;
    }

    const sculptureDefs: SculptureDef[] = [
      // Behind About
      { x: -6.8, y: -5.5, z: -4.2, scale: 1.15, type: 'rings', accent: 'blue', speedX: 0.08, speedY: 0.14 },
      // Behind Services
      { x: 7.4, y: -10.8, z: -5.2, scale: 1.25, type: 'ico', accent: 'violet', speedX: 0.09, speedY: -0.11 },
      // Behind Projects
      { x: -7.5, y: -17.2, z: -6.0, scale: 1.3, type: 'knot', accent: 'blue', speedX: 0.07, speedY: 0.12 },
      // Behind Skills
      { x: 7.2, y: -23.5, z: -4.8, scale: 1.18, type: 'rings', accent: 'violet', speedX: -0.06, speedY: 0.15 },
      // Behind Why Work With Me / Journey
      { x: -6.9, y: -29.8, z: -5.6, scale: 1.25, type: 'oct', accent: 'blue', speedX: 0.1, speedY: -0.08 },
      // Behind Testimonials / Contact
      { x: 6.4, y: -36.5, z: -5.0, scale: 1.25, type: 'ico', accent: 'violet', speedX: 0.07, speedY: 0.1 },
    ];

    sculptureDefs.forEach((def, idx) => {
      const g = new THREE.Group();
      g.position.set(def.x, def.y, def.z);
      g.scale.setScalar(def.scale);

      const isBlue = def.accent === 'blue';
      const wireMat = isBlue ? wireBlueMat : wireVioletMat;
      const glowMat = isBlue ? glowBlueMat : glowVioletMat;

      if (def.type === 'ico') {
        g.add(new THREE.Mesh(icoGeo, darkMetalMat));
        const wire = new THREE.Mesh(icoGeo, wireMat);
        wire.scale.setScalar(1.08);
        g.add(wire);
        const halo = new THREE.Mesh(torusGeo, glowMat);
        halo.rotation.x = 1.1;
        g.add(halo);
      } else if (def.type === 'knot') {
        g.add(new THREE.Mesh(knotGeo, darkMetalMat));
        const wire = new THREE.Mesh(knotGeo, wireMat);
        wire.scale.setScalar(1.04);
        g.add(wire);
      } else if (def.type === 'oct') {
        g.add(new THREE.Mesh(octGeo, darkMetalMat));
        const r1 = new THREE.Mesh(ringGeo, glowMat);
        r1.rotation.x = Math.PI / 3;
        g.add(r1);
        const r2 = new THREE.Mesh(torusGeo, wireMat);
        r2.scale.setScalar(0.85);
        r2.rotation.y = Math.PI / 4;
        g.add(r2);
      } else {
        const r1 = new THREE.Mesh(torusGeo, glowMat);
        r1.rotation.set(0.8, 0.3, 0);
        g.add(r1);
        const r2 = new THREE.Mesh(ringGeo, isBlue ? glowVioletMat : glowBlueMat);
        r2.rotation.set(1.4, -0.5, 0.4);
        g.add(r2);
        const core = new THREE.Mesh(octGeo, wireMat);
        core.scale.setScalar(0.65);
        g.add(core);
      }

      worldGroup.add(g);
      sculptures.push({
        group: g,
        baseRot: [idx * 0.4, idx * 0.7, 0],
        speedX: def.speedX,
        speedY: def.speedY,
        bobPhase: idx * 1.3,
        baseY: def.y,
      });
    });

    // 2. Sweeping 3D Horizon Perspective Grid Planes (gives true architectural depth)
    const gridHelperTop = new THREE.GridHelper(64, 32, 0x264480, 0x111a34);
    gridHelperTop.position.set(0, -14, -18);
    gridHelperTop.rotation.x = Math.PI / 2;
    (gridHelperTop.material as THREE.Material).transparent = true;
    (gridHelperTop.material as THREE.Material).opacity = 0.28;
    worldGroup.add(gridHelperTop);

    const gridFloor = new THREE.GridHelper(70, 36, 0x3b2c78, 0x0f162b);
    gridFloor.position.set(0, -42, -6);
    (gridFloor.material as THREE.Material).transparent = true;
    (gridFloor.material as THREE.Material).opacity = 0.38;
    worldGroup.add(gridFloor);

    // 3. Instanced Floating 3D Particle Field along the whole vertical scroll length
    const speckCount = 150;
    const speckGeo = new THREE.OctahedronGeometry(0.06, 0);
    const speckMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x609dfb,
      emissiveIntensity: 0.75,
      roughness: 0.3,
      metalness: 0.4,
    });
    const instancedField = new THREE.InstancedMesh(speckGeo, speckMat, speckCount);
    instancedField.frustumCulled = false;

    for (let i = 0; i < speckCount; i++) {
      const spreadX = (((i * 73) % 100) / 100 - 0.5) * 28;
      const spreadY = -(((i * 41) % 100) / 100) * 44 + 4;
      const spreadZ = -2 - (((i * 29) % 100) / 100) * 18;
      _tempObj.position.set(spreadX, spreadY, spreadZ);
      const s = 0.45 + (((i * 19) % 10) / 10) * 1.1;
      _tempObj.scale.setScalar(s);
      _tempObj.rotation.set(i * 0.5, i * 0.3, i * 0.2);
      _tempObj.updateMatrix();
      instancedField.setMatrixAt(i, _tempObj.matrix);

      if (i % 3 === 0) _tempColor.setHex(0x609dfb);
      else if (i % 3 === 1) _tempColor.setHex(0xa14cff);
      else _tempColor.setHex(0xc7d2fe);
      instancedField.setColorAt(i, _tempColor);
    }
    instancedField.instanceMatrix.needsUpdate = true;
    if (instancedField.instanceColor) instancedField.instanceColor.needsUpdate = true;
    instancedField.computeBoundingSphere();
    worldGroup.add(instancedField);
    geometries.push(speckGeo);
    materials.push(speckMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Track scroll & pointer
    let targetScrollNorm = 0;
    let currentScrollNorm = 0;
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      targetScrollNorm = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };
    updateScroll();

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      targetMouse.y = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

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
            frameId = window.setTimeout(cb, 85);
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

      // Damped camera flight along the vertical 3D portfolio tunnel
      currentScrollNorm = THREE.MathUtils.damp(currentScrollNorm, targetScrollNorm, 4.5, delta);
      currentMouse.x = THREE.MathUtils.damp(currentMouse.x, targetMouse.x, 3.2, delta);
      currentMouse.y = THREE.MathUtils.damp(currentMouse.y, targetMouse.y, 3.2, delta);

      const camY = -currentScrollNorm * 35.5;
      camera.position.x = currentMouse.x * 0.9;
      camera.position.y = camY - currentMouse.y * 0.45;
      camera.position.z = 12 - Math.sin(currentScrollNorm * Math.PI) * 1.6;
      camera.lookAt(currentMouse.x * 0.25, camY - 0.5, -6);

      // Keep accent lights traveling smoothly with scroll
      blueLight.position.y = camY + 3.5;
      violetLight.position.y = camY - 3.5;

      // Animate floating architectural sculptures
      sculptures.forEach((s) => {
        s.group.rotation.x = s.baseRot[0] + t * s.speedX + currentScrollNorm * 1.2;
        s.group.rotation.y = s.baseRot[1] + t * s.speedY + currentMouse.x * 0.18;
        s.group.position.y = s.baseY + Math.sin(t * 0.7 + s.bobPhase) * 0.35;
      });

      // Gentle cosmic drift on instanced depth field
      instancedField.rotation.y = Math.sin(t * 0.04) * 0.05;

      renderer.render(scene, camera);
    }

    function tick() {
      if (disposed) return;
      renderFrame(clock.getDelta());
      if (prefersReducedMotion) return;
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
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};
