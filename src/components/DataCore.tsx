"use client";

import {
  useEffect,
  useRef,
  type MutableRefObject,
  type RefObject,
} from "react";
import type { OrbitProject } from "@/lib/orbit-projects";

interface DataCoreProps {
  storyRef: RefObject<HTMLElement>;
  projects: OrbitProject[];
  labelRefs: MutableRefObject<Record<string, HTMLAnchorElement | null>>;
}

type LabelPose = {
  id: string;
  x: number;
  y: number;
  opacity: number;
  visible: boolean;
};

const PHONE_MAX = 820;

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

const mix = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;

const smoothstep = (edge0: number, edge1: number, value: number) => {
  const amount = clamp((value - edge0) / (edge1 - edge0));
  return amount * amount * (3 - 2 * amount);
};

/**
 * Gentle right-hand drift. Actual left clearance is enforced against the
 * measured title/intro bounds so a longer headline stays readable.
 */
const coreXForProgress = (progress: number) => {
  if (progress < 0.34) {
    return mix(3.05, 2.75, smoothstep(0.1, 0.3, progress));
  }
  if (progress < 0.58) {
    return mix(2.75, 3.0, smoothstep(0.36, 0.56, progress));
  }
  if (progress < 0.82) {
    return mix(3.0, 2.7, smoothstep(0.59, 0.79, progress));
  }
  return mix(2.7, 2.9, smoothstep(0.82, 0.98, progress));
};

const phoneLabelLayout = (
  projects: OrbitProject[],
  width: number,
  height: number,
): LabelPose[] => {
  // 2×2 band under the centred planet and above the eyebrow/headline.
  const cols = 2;
  const rows = Math.ceil(projects.length / cols);
  const gapX = 10;
  const gapY = 8;
  const cellW = Math.min(168, (width - 36 - gapX) / cols);
  const gridW = cols * cellW + (cols - 1) * gapX;
  const originX = (width - gridW) / 2 + cellW / 2;
  const originY = Math.min(Math.max(height * 0.3, 210), 268);

  return projects.map((project, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    return {
      id: project.id,
      x: originX + col * (cellW + gapX),
      y: originY + row * (36 + gapY) - ((rows - 1) * (36 + gapY)) / 2,
      opacity: 1,
      visible: true,
    };
  });
};

const desktopStaticLayout = (
  projects: OrbitProject[],
  width: number,
  height: number,
  textSafeRight: number,
): LabelPose[] => {
  const left = Math.max(textSafeRight + 28, width * 0.62);
  const right = width - 100;
  const cx = mix(left, right, 0.45);
  const cy = height * 0.4;
  const count = Math.max(projects.length, 1);
  const radiusX = Math.min((right - left) * 0.36, 180);
  const radiusY = Math.min(height * 0.18, 150);

  return projects.map((project, index) => {
    const t = (index + 0.5) / count;
    const angle = -Math.PI * 0.7 + t * Math.PI * 1.25;
    return {
      id: project.id,
      x: clamp(cx + Math.cos(angle) * radiusX, left, right),
      y: clamp(cy + Math.sin(angle) * radiusY, height * 0.16, height * 0.68),
      opacity: 1,
      visible: true,
    };
  });
};

export default function DataCore({ storyRef, projects, labelRefs }: DataCoreProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const story = storyRef.current;
    if (!canvas || !story) return;

    let disposed = false;
    let visible = true;
    let frame: number | null = null;
    let progress = 0;
    let targetProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let textSafeRight = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const projectIds = projects.map((project) => project.id);
    const labelRoot = story.querySelector(".orbit-labels");

    const applyLabelPose = (
      id: string,
      x: number,
      y: number,
      opacity: number,
      show: boolean,
    ) => {
      const node = labelRefs.current[id];
      if (!node) return;
      node.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      node.style.opacity = String(opacity);
      node.hidden = !show;
      node.tabIndex = show ? 0 : -1;
      node.setAttribute("aria-hidden", show ? "false" : "true");
      node.classList.toggle("is-ready", show && opacity > 0.2);
    };

    const measureTextSafeRight = (width: number) => {
      const storyBox = story.getBoundingClientRect();
      let right = width * 0.48;
      story.querySelectorAll(".hero-eyebrow, .hero-copy h1, .hero-lede").forEach((node) => {
        const box = (node as HTMLElement).getBoundingClientRect();
        right = Math.max(right, box.right - storyBox.left);
      });
      return Math.min(width * 0.7, right + 48);
    };

    const placeStaticLabels = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const narrow = window.innerWidth < PHONE_MAX;
      textSafeRight = measureTextSafeRight(width);
      labelRoot?.classList.toggle("is-phone", narrow);

      const poses = narrow
        ? phoneLabelLayout(projects, width, height)
        : desktopStaticLayout(projects, width, height, textSafeRight);

      poses.forEach((pose) => {
        applyLabelPose(pose.id, pose.x, pose.y, pose.opacity, pose.visible);
      });
      projectIds.forEach((id) => {
        if (poses.some((pose) => pose.id === id)) return;
        applyLabelPose(id, 0, 0, 0, false);
      });
    };

    const start = async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: window.devicePixelRatio <= 1.5,
          powerPreference: "high-performance",
        });
      } catch {
        canvas.dataset.webgl = "unavailable";
        placeStaticLabels();
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0, 10);

      const core = new THREE.Group();
      const ringAssembly = new THREE.Group();
      const plateAssembly = new THREE.Group();
      const nodeAssembly = new THREE.Group();
      const satelliteAssembly = new THREE.Group();
      core.add(ringAssembly, plateAssembly, nodeAssembly, satelliteAssembly);
      scene.add(core);

      const graphite = new THREE.MeshPhysicalMaterial({
        color: 0x172338,
        metalness: 0.92,
        roughness: 0.2,
        clearcoat: 0.65,
        clearcoatRoughness: 0.24,
      });
      const steel = new THREE.MeshPhysicalMaterial({
        color: 0xa8bbd6,
        metalness: 0.95,
        roughness: 0.16,
        clearcoat: 0.75,
        clearcoatRoughness: 0.2,
      });
      const signal = new THREE.MeshPhysicalMaterial({
        color: 0x7aaeff,
        emissive: 0x245da8,
        emissiveIntensity: 1.15,
        metalness: 0.62,
        roughness: 0.16,
        clearcoat: 0.9,
      });
      const darkSteel = new THREE.MeshPhysicalMaterial({
        color: 0x27344b,
        metalness: 0.85,
        roughness: 0.28,
      });

      const ringCount = window.innerWidth < 700 ? 5 : 7;
      const rings: InstanceType<typeof THREE.Mesh>[] = [];
      for (let index = 0; index < ringCount; index += 1) {
        const radius = 1.34 + index * 0.18;
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(radius, index % 2 ? 0.035 : 0.055, 12, 100),
          index === ringCount - 2 ? signal : index % 2 ? steel : graphite,
        );
        ring.rotation.x = Math.PI / 2;
        ring.userData.index = index;
        ringAssembly.add(ring);
        rings.push(ring);
      }

      const plates: InstanceType<typeof THREE.Mesh>[] = [];
      for (let index = 0; index < 3; index += 1) {
        const plate = new THREE.Mesh(
          new THREE.CylinderGeometry(0.9 - index * 0.15, 0.9 - index * 0.15, 0.045, 64),
          index === 1 ? signal : darkSteel,
        );
        plate.rotation.x = Math.PI / 2;
        plate.position.z = (index - 1) * 0.17;
        plateAssembly.add(plate);
        plates.push(plate);
      }

      const inner = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.72, 2),
        new THREE.MeshPhysicalMaterial({
          color: 0x8fb8f6,
          emissive: 0x1f4d8a,
          emissiveIntensity: 0.7,
          metalness: 0.75,
          roughness: 0.16,
          flatShading: true,
        }),
      );
      core.add(inner);

      const cage = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.05, 1)),
        new THREE.LineBasicMaterial({ color: 0x8ebcff, transparent: true, opacity: 0.36 }),
      );
      core.add(cage);

      const axle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 5.5, 12),
        steel,
      );
      axle.rotation.z = Math.PI / 2;
      core.add(axle);

      const nodes: InstanceType<typeof THREE.Mesh>[] = [];
      for (let index = 0; index < 12; index += 1) {
        const node = new THREE.Mesh(
          new THREE.SphereGeometry(index % 3 === 0 ? 0.07 : 0.045, 16, 12),
          index % 3 === 0 ? signal : steel,
        );
        node.userData.angle = (index / 12) * Math.PI * 2;
        nodeAssembly.add(node);
        nodes.push(node);
      }

      const satellites: InstanceType<typeof THREE.Mesh>[] = [];
      const satelliteAngles = [-0.6, 1.1, 2.55, 4.15];
      projects.forEach((project, index) => {
        const marker = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.095, 0),
          signal.clone(),
        );
        marker.userData.projectId = project.id;
        marker.userData.angle = satelliteAngles[index % satelliteAngles.length];
        marker.userData.radius = 1.48 + (index % 2) * 0.26;
        satelliteAssembly.add(marker);
        satellites.push(marker);
      });

      const ambient = new THREE.HemisphereLight(0xb9d3ff, 0x080d17, 2.3);
      const key = new THREE.DirectionalLight(0xe4edff, 5.5);
      key.position.set(4, 4, 7);
      const rim = new THREE.PointLight(0x4d91ff, 16, 22);
      rim.position.set(-3.5, -1.5, 4);
      const warm = new THREE.PointLight(0xffb07a, 5, 15);
      warm.position.set(3, -3, 2);
      scene.add(ambient, key, rim, warm);

      const projected = new THREE.Vector3();
      const halfWidthWorld = () => {
        const vFov = (camera.fov * Math.PI) / 180;
        return Math.tan(vFov / 2) * camera.position.z * camera.aspect;
      };

      const minCoreXForClearance = (scale: number) => {
        const width = canvas.clientWidth;
        const halfW = halfWidthWorld();
        const ringReach = 2.45 * scale;
        const safeNdc = (textSafeRight / Math.max(width, 1)) * 2 - 1;
        const safeWorld = safeNdc * halfW;
        return safeWorld + ringReach;
      };

      const updateOrbitLabels = (seconds: number, distribute: number, resolve: number) => {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        const viewportNarrow = window.innerWidth < PHONE_MAX;

        if (viewportNarrow || reducedMotion.matches || width < 1100) {
          const poses = viewportNarrow || width < 900
            ? phoneLabelLayout(projects, width, height)
            : desktopStaticLayout(projects, width, height, textSafeRight);
          poses.forEach((pose) => {
            applyLabelPose(pose.id, pose.x, pose.y, pose.opacity, pose.visible);
          });
          return;
        }

        const labelSafeLeft = textSafeRight + 28;
        const actionSafeTop = height * 0.7;
        const topSafe = height * 0.16;
        const rightSafe = width - 108;
        const planetCenterX = clamp(
          (0.5 + core.position.x / (2 * halfWidthWorld())) * width,
          labelSafeLeft,
          rightSafe,
        );
        const planetCenterY = height * 0.42;
        const slotCount = Math.max(satellites.length, 1);
        const radiusX = Math.min((rightSafe - labelSafeLeft) * 0.42, 190);
        const radiusY = Math.min(height * 0.16, 140);
        const slots = satellites.map((_, index) => {
          const t = (index + 0.5) / slotCount;
          const angle = -Math.PI * 0.75 + t * Math.PI * 1.35 + seconds * 0.08;
          return {
            x: clamp(planetCenterX + Math.cos(angle) * radiusX, labelSafeLeft, rightSafe),
            y: clamp(planetCenterY + Math.sin(angle) * radiusY, topSafe, actionSafeTop),
            used: false,
          };
        });

        const desires: { id: string; x: number; y: number; behind: boolean }[] = [];
        satellites.forEach((marker, index) => {
          const projectId = marker.userData.projectId as string;
          const angle = (marker.userData.angle as number) + seconds * 0.1;
          const radius =
            (marker.userData.radius as number) *
            mix(1, 1.1, distribute) *
            mix(1, 0.92, resolve);
          marker.position.set(
            Math.cos(angle) * radius,
            Math.sin(angle * 1.15) * 0.48 * mix(0.4, 1, distribute),
            Math.sin(angle) * radius * 0.42,
          );
          marker.rotation.x = seconds * 0.4 + index;
          marker.rotation.y = seconds * 0.55;
          marker.updateWorldMatrix(true, false);
          projected.setFromMatrixPosition(marker.matrixWorld).project(camera);
          const behind = projected.z > 1;
          desires.push({
            id: projectId,
            x: (projected.x * 0.5 + 0.5) * width,
            y: (-projected.y * 0.5 + 0.5) * height,
            behind,
          });
        });

        desires.forEach((desire) => {
          let best = -1;
          let bestDist = Number.POSITIVE_INFINITY;
          slots.forEach((slot, index) => {
            if (slot.used) return;
            const dx = desire.x - slot.x;
            const dy = desire.y - slot.y;
            const dist = dx * dx + dy * dy;
            if (dist < bestDist) {
              bestDist = dist;
              best = index;
            }
          });
          if (best < 0) {
            applyLabelPose(desire.id, 0, 0, 0, false);
            return;
          }
          slots[best].used = true;
          applyLabelPose(
            desire.id,
            slots[best].x,
            slots[best].y,
            desire.behind ? 0.35 : 1,
            true,
          );
        });
      };

      const resize = () => {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
        textSafeRight = measureTextSafeRight(width);
        labelRoot?.classList.toggle("is-phone", window.innerWidth < PHONE_MAX);
        if (reducedMotion.matches) {
          render(performance.now());
        }
      };

      const updateScroll = () => {
        const bounds = story.getBoundingClientRect();
        const distance = Math.max(bounds.height, 1);
        targetProgress = clamp(-bounds.top / distance);
      };

      const onPointerMove = (event: PointerEvent) => {
        pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
        pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
      };

      const render = (time: number) => {
        if (disposed) return;
        const staticMotion = reducedMotion.matches;
        progress = staticMotion ? 0 : mix(progress, targetProgress, 0.075);

        const unlock = smoothstep(0.12, 0.34, progress);
        const distribute = smoothstep(0.34, 0.61, progress);
        const align = smoothstep(0.61, 0.84, progress);
        const resolve = smoothstep(0.84, 1, progress);
        const seconds = time * 0.001;
        const viewportNarrow = window.innerWidth < PHONE_MAX;

        rings.forEach((ring, index) => {
          const center = (rings.length - 1) / 2;
          const offset = index - center;
          const fan = offset * 0.3 * unlock;
          ring.position.z = fan * (1 - align) + offset * 0.11 * align;
          ring.position.y = Math.sin(index * 1.7) * 0.34 * distribute * (1 - align);
          ring.position.x = offset * 0.13 * align;
          ring.rotation.x = Math.PI / 2 + offset * 0.09 * unlock + align * Math.PI * 0.42;
          ring.rotation.y = Math.sin(index) * 0.22 * distribute + align * Math.PI * 0.48;
          ring.rotation.z = offset * 0.045 * unlock + resolve * offset * 0.025;
          const pulse = 1 + Math.sin(seconds * 1.1 + index * 0.6) * 0.006 * (1 - resolve);
          ring.scale.setScalar(pulse * (1 - resolve * 0.08));
        });

        plates.forEach((plate, index) => {
          const offset = index - 1;
          plate.position.z = offset * mix(0.17, 0.82, unlock) * (1 - align);
          plate.position.y = offset * 0.46 * align;
          plate.rotation.y = distribute * (index - 1) * 0.4;
          plate.scale.setScalar(1 - resolve * 0.28);
        });

        nodes.forEach((node, index) => {
          const angle = node.userData.angle as number;
          const radius = mix(1.08, 2.2, distribute) * mix(1, 0.78, resolve);
          node.position.set(
            Math.cos(angle + seconds * 0.08) * radius,
            Math.sin(angle * 2.03) * 0.62 * mix(0.25, 1, distribute),
            Math.sin(angle + seconds * 0.08) * radius * 0.42,
          );
          node.scale.setScalar(0.55 + distribute * 0.65 + (index % 3 === 0 ? 0.2 : 0));
        });

        inner.rotation.x = seconds * 0.1 + progress * Math.PI * 1.8;
        inner.rotation.y = seconds * 0.14 + progress * Math.PI * 2.2;
        inner.scale.setScalar(mix(1, 0.72, distribute) + resolve * 0.4);
        cage.rotation.copy(inner.rotation);
        cage.scale.setScalar(mix(1, 1.35, distribute) * mix(1, 0.78, resolve));

        const storyTurn = progress * Math.PI * 2.35;
        core.rotation.x = 0.18 + Math.sin(storyTurn * 0.7) * 0.24 - align * 0.26;
        core.rotation.y = -0.48 + storyTurn * 0.55 + pointerX * 0.06 * (1 - align);
        core.rotation.z = -0.08 + Math.sin(storyTurn * 0.45) * 0.12;

        if (viewportNarrow) {
          // Match the live-site phone treatment: whole globe, centred above copy.
          core.position.x = 0;
          core.position.y = mix(-1.25, -0.12, smoothstep(0.12, 0.3, progress));
          core.scale.setScalar(0.72);
          renderer.domElement.style.opacity = "1";
          labelRoot?.classList.add("is-phone");
        } else {
          const widthNow = canvas.clientWidth;
          let baseScale =
            (widthNow < 1100
              ? mix(0.52, 0.46, distribute)
              : widthNow < 1400
                ? mix(0.64, 0.58, distribute)
                : mix(0.7, 0.64, distribute)) + resolve * 0.05;
          const halfW = halfWidthWorld();
          const maxCoreX = (0.68 - 0.5) * 2 * halfW;
          const safeWorld = ((textSafeRight / Math.max(widthNow, 1)) * 2 - 1) * halfW;
          baseScale = Math.min(baseScale, Math.max(0.38, (maxCoreX - safeWorld) / 2.45));
          const minX = minCoreXForClearance(baseScale);
          const desiredX = coreXForProgress(progress);
          const coreX = Math.min(maxCoreX, Math.max(desiredX, minX));
          const overflow = Math.max(0, minX - desiredX);
          const fade = mix(1, 0.6, clamp(overflow / 0.8));

          core.position.x = coreX;
          core.position.y = pointerY * -0.05 * (1 - align);
          core.scale.setScalar(baseScale);
          renderer.domElement.style.opacity = String(fade);
          labelRoot?.classList.remove("is-phone");
        }

        updateOrbitLabels(seconds, distribute, resolve);
        renderer.render(scene, camera);
        frame = visible && !document.hidden && !staticMotion
          ? window.requestAnimationFrame(render)
          : null;
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible && frame === null && !document.hidden && !reducedMotion.matches) {
            frame = window.requestAnimationFrame(render);
          }
        },
        { threshold: 0.01 },
      );
      const resizeObserver = new ResizeObserver(resize);
      const onVisibility = () => {
        if (!document.hidden && visible && frame === null && !reducedMotion.matches) {
          frame = window.requestAnimationFrame(render);
        }
      };
      const onMotionChange = () => {
        if (frame !== null) window.cancelAnimationFrame(frame);
        frame = null;
        updateScroll();
        render(performance.now());
      };

      observer.observe(story);
      resizeObserver.observe(canvas);
      window.addEventListener("scroll", updateScroll, { passive: true });
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
      reducedMotion.addEventListener("change", onMotionChange);
      resize();
      updateScroll();
      render(performance.now());

      const cleanup = () => {
        if (frame !== null) window.cancelAnimationFrame(frame);
        observer.disconnect();
        resizeObserver.disconnect();
        window.removeEventListener("scroll", updateScroll);
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("visibilitychange", onVisibility);
        reducedMotion.removeEventListener("change", onMotionChange);
        scene.traverse((object) => {
          if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments) {
            object.geometry.dispose();
          }
        });
        [
          graphite,
          steel,
          signal,
          darkSteel,
          inner.material,
          cage.material,
          ...satellites.map((marker) => marker.material),
        ].forEach((material) => {
          if (Array.isArray(material)) material.forEach((entry) => entry.dispose());
          else material.dispose();
        });
        renderer.dispose();
      };

      if (disposed) cleanup();
      else teardown = cleanup;
    };

    let teardown = () => {};
    start().catch(() => {
      canvas.dataset.webgl = "unavailable";
      placeStaticLabels();
    });

    const onFallbackResize = () => {
      if (canvas.dataset.webgl === "unavailable" || reducedMotion.matches) {
        placeStaticLabels();
      }
    };
    window.addEventListener("resize", onFallbackResize);

    return () => {
      disposed = true;
      teardown();
      window.removeEventListener("resize", onFallbackResize);
    };
  }, [storyRef, projects, labelRefs]);

  return (
    <div className="data-core">
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="data-core-halo" aria-hidden="true" />
    </div>
  );
}
