import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createContactShadowTexture, createCottonTextures } from "./createCottonTextures";
import { GARMENT_CHAPTERS } from "./textileChapters";
import heroTexture from "@/assets/hero-texture.jpg";

interface GarmentShirtCanvasProps {
  scrollProgressRef: React.RefObject<number>;
  manualColorIndex: number | null;
  className?: string;
}

export function GarmentShirtCanvas({
  scrollProgressRef,
  manualColorIndex,
  className = "",
}: GarmentShirtCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const manualIndexRef = useRef<number | null>(manualColorIndex);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    manualIndexRef.current = manualColorIndex;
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
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;
    renderer.setSize(width, height, false);

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 40);
    camera.position.set(...GARMENT_CHAPTERS[0].camPos);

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
              color: new THREE.Color(GARMENT_CHAPTERS[0].colorHex),
              normalMap: origMat?.normalMap ?? null,
              normalScale: new THREE.Vector2(
                GARMENT_CHAPTERS[0].normalScale,
                GARMENT_CHAPTERS[0].normalScale,
              ),
              aoMap: origMat?.aoMap ?? origMat?.map ?? null,
              aoMapIntensity: 0.82,
              roughnessMap: cottonTextures.roughnessMap,
              roughness: 0.9,
              metalness: 0.0,
              sheen: 0.9,
              sheenRoughness: 0.62,
              sheenColor: new THREE.Color(GARMENT_CHAPTERS[0].sheenHex),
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
        if (reducedMotion) {
          renderer.render(scene, camera);
        }
      },
      undefined,
      () => {
        if (!disposed) setWebglFailed(true);
      },
    );

    // Pre-allocated interpolation state (zero GC inside render loop)
    const chapterColors = GARMENT_CHAPTERS.map((c) => new THREE.Color(c.colorHex));
    const chapterSheens = GARMENT_CHAPTERS.map((c) => new THREE.Color(c.sheenHex));
    const currentColor = new THREE.Color().copy(chapterColors[0]);
    const currentSheen = new THREE.Color().copy(chapterSheens[0]);
    const targetCamPos = new THREE.Vector3();
    const currentCamTarget = new THREE.Vector3(...GARMENT_CHAPTERS[0].camTarget);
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

    const renderFrame = (elapsed: number) => {
      const targetProgress = THREE.MathUtils.clamp(scrollProgressRef.current ?? 0, 0, 1);
      smoothedProgress = reducedMotion
        ? targetProgress
        : THREE.MathUtils.lerp(smoothedProgress, targetProgress, 0.08);

      if (!isDragging) {
        dragYaw += dragVelocity;
        dragVelocity *= 0.92;
      }

      dampedHoverX = THREE.MathUtils.lerp(dampedHoverX, hoverX, 0.06);
      dampedHoverY = THREE.MathUtils.lerp(dampedHoverY, hoverY, 0.06);

      const scaled = smoothedProgress * (GARMENT_CHAPTERS.length - 1);
      const idx0 = Math.min(Math.floor(scaled), GARMENT_CHAPTERS.length - 2);
      const idx1 = idx0 + 1;
      const alpha = scaled - idx0;

      const ch0 = GARMENT_CHAPTERS[idx0];
      const ch1 = GARMENT_CHAPTERS[idx1];

      const manualIdx = manualIndexRef.current;
      let activeNormalScale = THREE.MathUtils.lerp(ch0.normalScale, ch1.normalScale, alpha);

      if (manualIdx !== null && GARMENT_CHAPTERS[manualIdx]) {
        currentColor.lerp(chapterColors[manualIdx], reducedMotion ? 1 : 0.12);
        currentSheen.lerp(chapterSheens[manualIdx], reducedMotion ? 1 : 0.12);
        activeNormalScale = GARMENT_CHAPTERS[manualIdx].normalScale;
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

      shirtPivot.position.x = THREE.MathUtils.lerp(shirtPivot.position.x, targetX, 0.08);
      shirtPivot.position.y = floatY;
      shirtPivot.rotation.y = targetRotY + dragYaw + idleSway + dampedHoverX * 0.14;
      shirtPivot.rotation.x = targetRotX + dampedHoverY * 0.08;

      shadowPlane.position.x = shirtPivot.position.x;

      targetCamPos.set(
        THREE.MathUtils.lerp(ch0.camPos[0], ch1.camPos[0], alpha),
        THREE.MathUtils.lerp(ch0.camPos[1], ch1.camPos[1], alpha),
        THREE.MathUtils.lerp(ch0.camPos[2], ch1.camPos[2], alpha) + (isWide ? 0 : 0.45),
      );
      targetCamTarget.set(
        isWide ? THREE.MathUtils.lerp(ch0.camTarget[0], ch1.camTarget[0], alpha) : 0,
        THREE.MathUtils.lerp(ch0.camTarget[1], ch1.camTarget[1], alpha),
        THREE.MathUtils.lerp(ch0.camTarget[2], ch1.camTarget[2], alpha),
      );

      camera.position.lerp(targetCamPos, reducedMotion ? 1 : 0.075);
      currentCamTarget.lerp(targetCamTarget, reducedMotion ? 1 : 0.075);
      camera.lookAt(currentCamTarget);

      renderer.render(scene, camera);
    };

    renderFrame(0);

    let isVisible = true;
    const startLoop = () => {
      if (reducedMotion || !isVisible) return;
      renderer.setAnimationLoop(() => {
        timer.update();
        renderFrame(timer.getElapsed());
      });
    };

    const stopLoop = () => {
      renderer.setAnimationLoop(null);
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
  }, [scrollProgressRef]);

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
