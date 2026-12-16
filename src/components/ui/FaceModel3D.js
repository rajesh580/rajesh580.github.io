import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { FaCube, FaProjectDiagram, FaBraille, FaRedoAlt } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';

const MODES = [
  { id: 'portrait', label: '3D Bust', icon: FaCube },
  { id: 'mesh', label: 'Wireframe', icon: FaProjectDiagram },
  { id: 'points', label: 'Point Cloud', icon: FaBraille },
];

function readThemeColor(varName, fallbackHex) {
  if (typeof window === 'undefined') return new THREE.Color(fallbackHex);
  const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  if (!raw) return new THREE.Color(fallbackHex);
  // CSS variables are stored as "H S% L%" e.g. "279 85% 61%"
  const parts = raw.split(/\s+/);
  if (parts.length >= 3) {
    const h = parseFloat(parts[0]) / 360;
    const s = parseFloat(parts[1]) / 100;
    const l = parseFloat(parts[2]) / 100;
    if (!Number.isNaN(h) && !Number.isNaN(s) && !Number.isNaN(l)) {
      return new THREE.Color().setHSL(h, s, l);
    }
  }
  return new THREE.Color(fallbackHex);
}

function loadHtmlImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function FaceModel3D({ shouldReduceMotion = false, className = '' }) {
  const { theme } = useTheme();
  const containerRef = useRef(null);
  const modeRef = useRef('portrait');
  const [mode, setMode] = useState('portrait');
  const [isReady, setIsReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Refs for live theme & mode updates without recreating WebGL context
  const sceneObjectsRef = useRef(null);
  const targetRotRef = useRef({ x: 0.04, y: -0.06 });
  const dragStateRef = useRef({ active: false, lastX: 0, lastY: 0, manualYaw: 0, manualPitch: 0, hasManual: false });

  useEffect(() => {
    modeRef.current = mode;
    const objs = sceneObjectsRef.current;
    if (!objs) return;

    const { bustMesh, wireframeMesh, pointsMesh, scanRing } = objs;
    if (mode === 'portrait') {
      bustMesh.visible = true;
      bustMesh.material.opacity = 1;
      bustMesh.material.color.setHex(0xffffff);
      wireframeMesh.visible = false;
      pointsMesh.visible = false;
      scanRing.visible = false;
    } else if (mode === 'mesh') {
      bustMesh.visible = true;
      bustMesh.material.opacity = 0.32;
      bustMesh.material.color.setHex(0x8899bb);
      wireframeMesh.visible = true;
      pointsMesh.visible = false;
      scanRing.visible = true;
    } else {
      bustMesh.visible = false;
      wireframeMesh.visible = false;
      pointsMesh.visible = true;
      scanRing.visible = false;
    }
  }, [mode]);

  // Update lighting & wireframe colors live when theme changes
  useEffect(() => {
    const objs = sceneObjectsRef.current;
    if (!objs) return;
    const primaryColor = readThemeColor('--color-primary', '#a855f7');
    const accentColor = readThemeColor('--color-primary-accent', '#22d3ee');

    objs.rimLightLeft.color.copy(primaryColor);
    objs.rimLightRight.color.copy(accentColor);
    objs.wireframeMesh.material.color.copy(primaryColor);
    objs.scanRing.material.color.copy(accentColor);
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let disposed = false;
    let animationFrameId = null;
    let renderer = null;
    let resizeObserver = null;

    const basePublic = process.env.PUBLIC_URL || '';
    const cutoutSrc = `${basePublic}/images/profile-cutout.png`;
    const depthSrc = `${basePublic}/images/profile-depth.png`;

    const init = async () => {
      try {
        const [cutoutImg, depthImg] = await Promise.all([
          loadHtmlImage(cutoutSrc),
          loadHtmlImage(depthSrc),
        ]);
        if (disposed) return;

        const width = container.clientWidth || 340;
        const height = container.clientHeight || 420;

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;

        container.innerHTML = '';
        container.appendChild(renderer.domElement);
        renderer.domElement.style.display = 'block';
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.touchAction = 'none';

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
        camera.position.set(0, 0.04, 4.35);

        // Extract depth & color pixel buffers onto offscreen canvases
        const sampleW = 256;
        const sampleH = 338;

        const depthCanvas = document.createElement('canvas');
        depthCanvas.width = sampleW;
        depthCanvas.height = sampleH;
        const depthCtx = depthCanvas.getContext('2d', { willReadFrequently: true });
        depthCtx.drawImage(depthImg, 0, 0, sampleW, sampleH);
        const depthPixels = depthCtx.getImageData(0, 0, sampleW, sampleH).data;

        const colorCanvas = document.createElement('canvas');
        colorCanvas.width = sampleW;
        colorCanvas.height = sampleH;
        const colorCtx = colorCanvas.getContext('2d', { willReadFrequently: true });
        colorCtx.drawImage(cutoutImg, 0, 0, sampleW, sampleH);
        const colorPixels = colorCtx.getImageData(0, 0, sampleW, sampleH).data;

        // Build sculpted 3D bust geometry
        const segX = 148;
        const segY = 196;
        const planeW = 2.05;
        const planeH = planeW * (cutoutImg.height / cutoutImg.width);
        const bustGeo = new THREE.PlaneGeometry(planeW, planeH, segX, segY);

        const posAttr = bustGeo.attributes.position;
        const uvAttr = bustGeo.attributes.uv;
        const depthScale = 0.78;
        const depthOffset = -0.18;

        for (let i = 0; i < posAttr.count; i += 1) {
          const u = uvAttr.getX(i);
          const v = uvAttr.getY(i);
          const px = Math.min(sampleW - 1, Math.max(0, Math.floor(u * (sampleW - 1))));
          const py = Math.min(sampleH - 1, Math.max(0, Math.floor((1 - v) * (sampleH - 1))));
          const idx = (py * sampleW + px) * 4;
          const d = depthPixels[idx] / 255;
          // Subtle spherical wrap at edges + anatomical Z relief
          const z = d * depthScale + depthOffset;
          posAttr.setZ(i, z);
        }
        bustGeo.computeVertexNormals();

        // Portrait texture
        const cutoutTexture = new THREE.Texture(cutoutImg);
        cutoutTexture.colorSpace = THREE.SRGBColorSpace;
        cutoutTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        cutoutTexture.needsUpdate = true;

        const primaryColor = readThemeColor('--color-primary', '#a855f7');
        const accentColor = readThemeColor('--color-primary-accent', '#22d3ee');

        const bustGroup = new THREE.Group();
        bustGroup.position.set(0, -0.05, 0);
        scene.add(bustGroup);

        const bustMat = new THREE.MeshStandardMaterial({
          map: cutoutTexture,
          transparent: true,
          alphaTest: 0.18,
          roughness: 0.56,
          metalness: 0.06,
          side: THREE.DoubleSide,
        });
        const bustMesh = new THREE.Mesh(bustGeo, bustMat);
        bustGroup.add(bustMesh);

        // Wireframe overlay geometry (subset density for crisp topology lines)
        const wireGeo = new THREE.PlaneGeometry(planeW, planeH, 62, 82);
        const wPos = wireGeo.attributes.position;
        const wUv = wireGeo.attributes.uv;
        const wireIndices = [];
        const keepVertex = new Uint8Array(wPos.count);

        for (let i = 0; i < wPos.count; i += 1) {
          const u = wUv.getX(i);
          const v = wUv.getY(i);
          const px = Math.min(sampleW - 1, Math.max(0, Math.floor(u * (sampleW - 1))));
          const py = Math.min(sampleH - 1, Math.max(0, Math.floor((1 - v) * (sampleH - 1))));
          const idx = (py * sampleW + px) * 4;
          const d = depthPixels[idx] / 255;
          const a = colorPixels[idx + 3] / 255;
          wPos.setZ(i, d * depthScale + depthOffset + 0.012);
          keepVertex[i] = a > 0.35 ? 1 : 0;
        }
        const origIndex = wireGeo.getIndex();
        if (origIndex) {
          const arr = origIndex.array;
          for (let i = 0; i < arr.length; i += 3) {
            const a = arr[i];
            const b = arr[i + 1];
            const c = arr[i + 2];
            if (keepVertex[a] && keepVertex[b] && keepVertex[c]) {
              wireIndices.push(a, b, c);
            }
          }
          wireGeo.setIndex(wireIndices);
        }
        wireGeo.computeVertexNormals();

        const wireMat = new THREE.MeshBasicMaterial({
          color: primaryColor,
          wireframe: true,
          transparent: true,
          opacity: 0.65,
        });
        const wireframeMesh = new THREE.Mesh(wireGeo, wireMat);
        wireframeMesh.visible = modeRef.current === 'mesh';
        bustGroup.add(wireframeMesh);

        // Point Cloud mesh (only foreground pixels)
        const pointPositions = [];
        const pointColors = [];
        const step = 2;
        for (let py = 0; py < sampleH; py += step) {
          for (let px = 0; px < sampleW; px += step) {
            const idx = (py * sampleW + px) * 4;
            const alpha = colorPixels[idx + 3] / 255;
            if (alpha < 0.35) continue;

            const u = px / (sampleW - 1);
            const v = 1 - py / (sampleH - 1);
            const x = (u - 0.5) * planeW;
            const y = (v - 0.5) * planeH;
            const d = depthPixels[idx] / 255;
            const z = d * depthScale + depthOffset + 0.01;

            pointPositions.push(x, y, z);
            pointColors.push(
              colorPixels[idx] / 255,
              colorPixels[idx + 1] / 255,
              colorPixels[idx + 2] / 255
            );
          }
        }
        const pointsGeo = new THREE.BufferGeometry();
        pointsGeo.setAttribute('position', new THREE.Float32BufferAttribute(pointPositions, 3));
        pointsGeo.setAttribute('color', new THREE.Float32BufferAttribute(pointColors, 3));
        const pointsMat = new THREE.PointsMaterial({
          size: 0.022,
          vertexColors: true,
          transparent: true,
          opacity: 0.94,
          sizeAttenuation: true,
        });
        const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
        pointsMesh.visible = modeRef.current === 'points';
        bustGroup.add(pointsMesh);

        // Subtle holographic scan ring
        const scanRingGeo = new THREE.RingGeometry(0.86, 0.885, 64);
        const scanRingMat = new THREE.MeshBasicMaterial({
          color: accentColor,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.5,
        });
        const scanRing = new THREE.Mesh(scanRingGeo, scanRingMat);
        scanRing.rotation.x = Math.PI * 0.48;
        scanRing.position.y = 0.2;
        scanRing.visible = modeRef.current === 'mesh';
        bustGroup.add(scanRing);

        // Studio + Theme Rim Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 1.05);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xffffff, 1.05);
        keyLight.position.set(1.2, 1.6, 3.8);
        scene.add(keyLight);

        const rimLightLeft = new THREE.DirectionalLight(primaryColor, 1.35);
        rimLightLeft.position.set(-2.6, 1.1, -1.2);
        scene.add(rimLightLeft);

        const rimLightRight = new THREE.DirectionalLight(accentColor, 1.25);
        rimLightRight.position.set(2.6, 0.6, -1.2);
        scene.add(rimLightRight);

        sceneObjectsRef.current = {
          bustMesh,
          wireframeMesh,
          pointsMesh,
          scanRing,
          rimLightLeft,
          rimLightRight,
        };

        // Ensure initial mode state applies
        if (modeRef.current === 'mesh') {
          bustMesh.material.opacity = 0.32;
          bustMesh.material.color.setHex(0x8899bb);
        }

        // Responsive resize
        resizeObserver = new ResizeObserver((entries) => {
          if (disposed || !renderer) return;
          for (const entry of entries) {
            const cw = Math.max(1, entry.contentRect.width);
            const ch = Math.max(1, entry.contentRect.height);
            camera.aspect = cw / ch;
            camera.updateProjectionMatrix();
            renderer.setSize(cw, ch);
          }
        });
        resizeObserver.observe(container);

        // Pointer tracking for subtle look-at response
        const handleWindowPointerMove = (e) => {
          if (dragStateRef.current.active) {
            const dx = e.clientX - dragStateRef.current.lastX;
            const dy = e.clientY - dragStateRef.current.lastY;
            dragStateRef.current.lastX = e.clientX;
            dragStateRef.current.lastY = e.clientY;
            dragStateRef.current.manualYaw = THREE.MathUtils.clamp(
              dragStateRef.current.manualYaw + dx * 0.0085,
              -0.65,
              0.65
            );
            dragStateRef.current.manualPitch = THREE.MathUtils.clamp(
              dragStateRef.current.manualPitch + dy * 0.0065,
              -0.36,
              0.36
            );
            targetRotRef.current.y = dragStateRef.current.manualYaw;
            targetRotRef.current.x = dragStateRef.current.manualPitch;
            return;
          }

          if (dragStateRef.current.hasManual) return;
          const rect = container.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const normX = THREE.MathUtils.clamp((e.clientX - cx) / (window.innerWidth * 0.45), -1, 1);
          const normY = THREE.MathUtils.clamp((e.clientY - cy) / (window.innerHeight * 0.45), -1, 1);
          targetRotRef.current.y = normX * 0.28;
          targetRotRef.current.x = normY * 0.17;
        };

        const handleWindowPointerUp = () => {
          if (dragStateRef.current.active) {
            dragStateRef.current.active = false;
            setIsDragging(false);
          }
        };

        window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
        window.addEventListener('pointerup', handleWindowPointerUp);

        const clock = new THREE.Clock();
        let currentRotX = 0;
        let currentRotY = -0.1;

        const animate = () => {
          if (disposed) return;
          animationFrameId = requestAnimationFrame(animate);

          const dt = Math.min(clock.getDelta(), 0.05);
          const elapsed = clock.elapsedTime;
          const smooth = 1 - Math.exp(-7 * dt);

          const idleYaw = shouldReduceMotion ? 0 : Math.sin(elapsed * 0.7) * 0.05;
          const idleBob = shouldReduceMotion ? 0 : Math.sin(elapsed * 1.15) * 0.03;

          const desiredY = targetRotRef.current.y + (dragStateRef.current.hasManual ? 0 : idleYaw);
          const desiredX = targetRotRef.current.x;

          currentRotY += (desiredY - currentRotY) * smooth;
          currentRotX += (desiredX - currentRotX) * smooth;

          bustGroup.rotation.y = currentRotY;
          bustGroup.rotation.x = currentRotX;
          bustGroup.position.y = -0.05 + idleBob;

          keyLight.position.x = 1.2 + currentRotY * 2.1;
          keyLight.position.y = 1.6 - currentRotX * 1.8;

          if (scanRing.visible && !shouldReduceMotion) {
            scanRing.position.y = Math.sin(elapsed * 1.6) * 0.95;
          }

          renderer.render(scene, camera);
        };

        setIsReady(true);
        animate();

        return () => {
          window.removeEventListener('pointermove', handleWindowPointerMove);
          window.removeEventListener('pointerup', handleWindowPointerUp);
          if (resizeObserver) resizeObserver.disconnect();
          if (animationFrameId) cancelAnimationFrame(animationFrameId);
          bustGeo.dispose();
          bustMat.dispose();
          wireGeo.dispose();
          wireMat.dispose();
          pointsGeo.dispose();
          pointsMat.dispose();
          scanRingGeo.dispose();
          scanRingMat.dispose();
          cutoutTexture.dispose();
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
          sceneObjectsRef.current = null;
        };
      } catch (err) {
        if (!disposed) {
          setWebglFailed(true);
          setIsReady(true);
        }
        return undefined;
      }
    };

    let cleanupScene;
    init().then((fn) => {
      cleanupScene = fn;
    });

    return () => {
      disposed = true;
      if (typeof cleanupScene === 'function') {
        cleanupScene();
      }
    };
  }, [shouldReduceMotion]);

  const handlePointerDown = (e) => {
    dragStateRef.current.active = true;
    dragStateRef.current.hasManual = true;
    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastY = e.clientY;
    setIsDragging(true);
  };

  const handleResetView = () => {
    dragStateRef.current.hasManual = false;
    dragStateRef.current.manualYaw = 0;
    dragStateRef.current.manualPitch = 0;
    targetRotRef.current = { x: 0.02, y: 0 };
  };

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* Architectural 3D Viewport Stage */}
      <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5] rounded-2xl border border-primary/25 bg-surface/55 backdrop-blur-md shadow-glow-lg overflow-hidden">
        {/* Subtle grid & corner telemetry */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(hsl(var(--color-primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--color-primary)) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background/85 via-background/30 to-transparent"
        />

        {/* Top status bar */}
        <div className="pointer-events-none absolute left-3 right-3 top-3 z-20 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-primary/25 bg-background/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            3D Face Model
          </span>
          <button
            type="button"
            onClick={handleResetView}
            title="Reset 3D orientation"
            aria-label="Reset 3D orientation"
            className="pointer-events-auto inline-flex items-center gap-1 rounded-md border border-text/15 bg-background/80 px-2 py-1 font-mono text-[10px] text-text-muted hover:text-primary hover:border-primary/40 transition-colors backdrop-blur-sm"
          >
            <FaRedoAlt className="text-[9px]" />
            Reset
          </button>
        </div>

        {/* Loading shimmer */}
        {!isReady && (
          <div className="absolute inset-0 z-10 flex items-center justify-center shimmer">
            <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
              Loading 3D Mesh...
            </span>
          </div>
        )}

        {/* Fallback image if WebGL fails */}
        {webglFailed ? (
          <img
            src={`${process.env.PUBLIC_URL}/images/profile-cutout.png`}
            alt="Rajesh Rajoli"
            className="h-full w-full object-contain pt-6"
          />
        ) : (
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onDoubleClick={handleResetView}
            role="img"
            aria-label="Interactive 3D face model of Rajesh Rajoli. Drag to rotate or move cursor to tilt."
            className={`relative z-10 h-full w-full select-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          />
        )}

        {/* Bottom hint */}
        {!webglFailed && (
          <div className="pointer-events-none absolute bottom-2.5 left-0 right-0 z-20 text-center">
            <span className="font-mono text-[10px] tracking-wider uppercase text-text-muted/85">
              Move cursor or drag to rotate
            </span>
          </div>
        )}
      </div>

      {/* Mode Switcher Bar */}
      {!webglFailed && (
        <div
          role="tablist"
          aria-label="3D face model visualization mode"
          className="mt-3 inline-flex items-center gap-1 rounded-lg border border-primary/20 bg-surface/80 p-1 backdrop-blur-md"
        >
          {MODES.map((item) => {
            const Icon = item.icon;
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-text-muted hover:text-text hover:bg-background/60'
                }`}
              >
                <Icon className="text-[11px]" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default FaceModel3D;
