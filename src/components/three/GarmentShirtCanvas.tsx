import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createContactShadowTexture, createCottonTextures } from "./createCottonTextures";
import type { GarmentPose } from "./garmentPose";
import { markShirtReady } from "@/lib/shirtReady";
import heroTexture from "@/assets/hero-texture.jpg";

/** World-space width to keep visible around the shirt on narrow screens. */
const SHIRT_FRAME_WIDTH = 2.05;

const MAX_PIXEL_RATIO = 1.75;
/** Below this frame rate the canvas trades resolution for smoothness. */
const MIN_FPS = 50;

/** Share of the remaining distance to cover this frame, equal at any refresh rate. */
const damp = (speed: number, delta: number) => 1 - Math.exp(-speed * delta);

interface GarmentShirtCanvasProps {
  scrollProgressRef: React.RefObject<number>;
  manualColorIndex: number | null;
  /** Poses to move through; keep the reference stable. */
  chapters: GarmentPose[];
  className?: string;
}

export function GarmentShirtCanvas({
  scrollProgressRef,
  manualColorIndex,
  chapters,
  className = "",
}: GarmentShirtCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const manualIndexRef = useRef<number | null>(manualColorIndex);
  /** Redraws once when the animation loop is off (reduced motion). */
  const renderStillRef = useRef<(() => void) | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    manualIndexRef.current = manualColorIndex;
    renderStillRef.current?.();
  }, [manualColorIndex]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      markShirtReady();
      setWebglFailed(true);
      return;
    }

    let pixelRatio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
    renderer.setPixelRatio(pixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;
    renderer.setSize(width, height, false);

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 40);
    camera.position.set(...chapters[0].camPos);

    // Studio IBL environment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.55;
    roomEnv.dispose();
    pmrem.dispose();

    // Soft Nordic 3-point studio lighting to sculpt natural cloth wrinkles
    const hemiLight = new THREE.HemisphereLight(0xfcf8f0, 0x3b3832, 0.55);
    const keyLight = new THREE.DirectionalLight(0xfff4e4, 2.35);
    keyLight.position.set(3.8, 4.8, 4.2);
    const rimLight = new THREE.DirectionalLight(0xd6e2f2, 1.35);
    rimLight.position.set(-4.2, 2.5, -3.6);
    const fillLight = new THREE.DirectionalLight(0xf6efe6, 0.55);
    fillLight.position.set(-3.2, -1.0, 3.0);
    scene.add(hemiLight, keyLight, rimLight, fillLight);

    // Pivot group that holds the normalized GLB shirt
    const shirtPivot = new THREE.Group();
    scene.add(shirtPivot);

    // Grounded contact shadow beneath the floating shirt
    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 1.5),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.28, 0);
    scene.add(shadowPlane);

    const cottonTextures = createCottonTextures(renderer.capabilities.getMaxAnisotropy());
    const physicalMaterials: THREE.MeshPhysicalMaterial[] = [];

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = mediaQuery.matches;
    let disposed = false;

    const loader = new GLTFLoader();
    loader.load(
      "/models/shirt_baked.glb",
      (gltf) => {
        if (disposed) return;

        const model = gltf.scene;
        model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            const origMat = child.material as THREE.MeshStandardMaterial | undefined;
            const fabricMat = new THREE.MeshPhysicalMaterial({
              color: new THREE.Color(chapters[0].colorHex),
              normalMap: origMat?.normalMap ?? null,
              normalScale: new THREE.Vector2(chapters[0].normalScale, chapters[0].normalScale),
              aoMap: origMat?.aoMap ?? origMat?.map ?? null,
              aoMapIntensity: 0.82,
              roughnessMap: cottonTextures.roughnessMap,
              roughness: 0.9,
              metalness: 0.0,
              sheen: 0.9,
              sheenRoughness: 0.62,
              sheenColor: new THREE.Color(chapters[0].sheenHex),
              side: THREE.DoubleSide,
            });
            child.material = fabricMat;
            physicalMaterials.push(fabricMat);
            origMat?.dispose();
          }
        });

        // Normalize scale & center at origin
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const targetHeight = 2.15;
        const uniformScale = targetHeight / Math.max(size.y, 0.001);
        model.scale.setScalar(uniformScale);
        model.position.set(
          -center.x * uniformScale,
          -center.y * uniformScale,
          -center.z * uniformScale,
        );

        shirtPivot.add(model);
        // Draw once now, so shader compilation is over before the intro lifts
        renderer.render(scene, camera);
        markShirtReady();
      },
      undefined,
      () => {
        if (!disposed) setWebglFailed(true);
        markShirtReady();
      },
    );

    // Pre-allocated interpolation state (zero GC inside render loop)
    const chapterColors = chapters.map((c) => new THREE.Color(c.colorHex));
    const chapterSheens = chapters.map((c) => new THREE.Color(c.sheenHex));
    const currentColor = new THREE.Color().copy(chapterColors[0]);
    const currentSheen = new THREE.Color().copy(chapterSheens[0]);
    const targetCamPos = new THREE.Vector3();
    const targetCamTarget = new THREE.Vector3();

    let smoothedProgress = scrollProgressRef.current ?? 0;
    let isDragging = false;
    let lastPointerX = 0;
    let dragYaw = 0;
    let dragVelocity = 0;
    let hoverX = 0;
    let hoverY = 0;
    let dampedHoverX = 0;
    let dampedHoverY = 0;

    const timer = new THREE.Timer();
    timer.connect(document);

    const renderFrame = (elapsed: number, delta = 1 / 60) => {
      const targetProgress = THREE.MathUtils.clamp(scrollProgressRef.current ?? 0, 0, 1);
      smoothedProgress = reducedMotion
        ? targetProgress
        : THREE.MathUtils.lerp(smoothedProgress, targetProgress, damp(14, delta));

      if (!isDragging) {
        dragYaw += dragVelocity * delta * 60;
        dragVelocity *= Math.exp(-5 * delta);
      }

      dampedHoverX = THREE.MathUtils.lerp(dampedHoverX, hoverX, damp(4, delta));
      dampedHoverY = THREE.MathUtils.lerp(dampedHoverY, hoverY, damp(4, delta));

      const scaled = smoothedProgress * (chapters.length - 1);
      const idx0 = Math.min(Math.floor(scaled), chapters.length - 2);
      const idx1 = idx0 + 1;
      // Ease between chapters so each pose and colour holds while its card is centred.
      const alpha = THREE.MathUtils.smoothstep(scaled - idx0, 0.15, 0.85);

      const ch0 = chapters[idx0];
      const ch1 = chapters[idx1];

      const manualIdx = manualIndexRef.current;
      let activeNormalScale = THREE.MathUtils.lerp(ch0.normalScale, ch1.normalScale, alpha);

      if (manualIdx !== null && chapters[manualIdx]) {
        // Time-based, so the change takes the same moment at any frame rate
        const fade = reducedMotion ? 1 : damp(8, delta);
        currentColor.lerp(chapterColors[manualIdx], fade);
        currentSheen.lerp(chapterSheens[manualIdx], fade);
        activeNormalScale = chapters[manualIdx].normalScale;
      } else {
        currentColor.copy(chapterColors[idx0]).lerp(chapterColors[idx1], alpha);
        currentSheen.copy(chapterSheens[idx0]).lerp(chapterSheens[idx1], alpha);
      }

      for (const mat of physicalMaterials) {
        mat.color.copy(currentColor);
        mat.sheenColor.copy(currentSheen);
        mat.normalScale.set(activeNormalScale, activeNormalScale);
      }

      const isWide = container.clientWidth >= 768;
      const targetX = isWide ? THREE.MathUtils.lerp(ch0.shirtX, ch1.shirtX, alpha) : 0;
      const targetRotY = THREE.MathUtils.lerp(ch0.rotY, ch1.rotY, alpha);
      const targetRotX = THREE.MathUtils.lerp(ch0.rotX, ch1.rotX, alpha);

      const floatY = (reducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.028) - 0.06;
      const idleSway = reducedMotion ? 0 : Math.sin(elapsed * 0.55) * 0.08;

      shirtPivot.position.x = targetX;
      shirtPivot.position.y = floatY;
      shirtPivot.rotation.y = targetRotY + dragYaw + idleSway + dampedHoverX * 0.14;
      shirtPivot.rotation.x = targetRotX + dampedHoverY * 0.08;

      shadowPlane.position.x = shirtPivot.position.x;

      // Tall, narrow frames need the camera further back to keep the sleeves in shot
      // and upright tablets need room above it for the colour name.
      const isUprightTablet = container.clientWidth >= 700 && camera.aspect < 1.25;
      const pullBack = isUprightTablet
        ? 1.5
        : isWide
          ? 1
          : Math.max(1.1, SHIRT_FRAME_WIDTH / camera.aspect / 2.77);
      targetCamPos.set(
        THREE.MathUtils.lerp(ch0.camPos[0], ch1.camPos[0], alpha),
        THREE.MathUtils.lerp(ch0.camPos[1], ch1.camPos[1], alpha),
        THREE.MathUtils.lerp(ch0.camPos[2], ch1.camPos[2], alpha) * pullBack,
      );
      targetCamTarget.set(
        isWide ? THREE.MathUtils.lerp(ch0.camTarget[0], ch1.camTarget[0], alpha) : 0,
        THREE.MathUtils.lerp(ch0.camTarget[1], ch1.camTarget[1], alpha),
        THREE.MathUtils.lerp(ch0.camTarget[2], ch1.camTarget[2], alpha),
      );

      // Follows directly: progress is already smoothed, and a second lag reads as jank
      camera.position.copy(targetCamPos);
      camera.lookAt(targetCamTarget);

      renderer.render(scene, camera);
    };

    renderFrame(0);
    renderStillRef.current = () => {
      if (reducedMotion) renderFrame(0);
    };

    let isVisible = true;
    let slowFrames = 0;

    // Shares GSAP's ticker with Lenis, so each frame draws the scroll position it shows
    const tick = () => {
      timer.update();
      const delta = Math.min(timer.getDelta(), 0.1);
      renderFrame(timer.getElapsed(), delta);

      if (pixelRatio <= 1 || physicalMaterials.length === 0) return;
      slowFrames = delta > 1 / MIN_FPS ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames > 30) {
        slowFrames = 0;
        pixelRatio = Math.max(1, pixelRatio - 0.25);
        renderer.setPixelRatio(pixelRatio);
      }
    };

    const startLoop = () => {
      if (reducedMotion || !isVisible) return;
      gsap.ticker.add(tick);
    };

    const stopLoop = () => {
      gsap.ticker.remove(tick);
    };

    startLoop();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 },
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, entry.contentRect.width);
      const h = Math.max(1, entry.contentRect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (reducedMotion) renderFrame(0);
    });
    resizeObserver.observe(container);

    const canHover = window.matchMedia("(hover: hover)").matches;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointerX = e.clientX;
      dragVelocity = 0;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        lastPointerX = e.clientX;
        const delta = dx * 0.009;
        dragYaw += delta;
        dragVelocity = delta * 0.6;
        if (reducedMotion) renderFrame(0);
        return;
      }
      if (canHover && !reducedMotion) {
        const rect = container.getBoundingClientRect();
        hoverX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        hoverY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    const onPointerLeave = () => {
      hoverX = 0;
      hoverY = 0;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    const handleMotionChange = () => {
      reducedMotion = mediaQuery.matches;
      if (reducedMotion) {
        stopLoop();
        renderFrame(0);
      } else {
        startLoop();
      }
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      disposed = true;
      renderStillRef.current = null;
      stopLoop();
      observer.disconnect();
      resizeObserver.disconnect();
      mediaQuery.removeEventListener("change", handleMotionChange);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
      timer.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const mat of mats) {
            for (const val of Object.values(mat)) {
              if (val && typeof val === "object" && "isTexture" in val && val.isTexture) {
                (val as THREE.Texture).dispose();
              }
            }
            mat.dispose();
          }
        }
      });

      envTarget.dispose();
      renderer.dispose();
    };
  }, [scrollProgressRef, chapters]);

  if (webglFailed) {
    return (
      <div className={`relative overflow-hidden bg-surface ${className}`}>
        <img
          src={heroTexture}
          alt="Organic cotton weave macro"
          className="size-full object-cover"
          width={1920}
          height={1280}
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative size-full ${className}`}>
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D organic cotton boxy T-shirt — drag horizontally to rotate"
        role="img"
        className="block size-full touch-pan-y cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}
