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

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

const mix = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;

const smoothstep = (edge0: number, edge1: number, value: number) => {
  const amount = clamp((value - edge0) / (edge1 - edge0));
  return amount * amount * (3 - 2 * amount);
};

/** Keep the core in the right-hand safe zone so longer hero titles stay clear. */
const coreXForProgress = (progress: number) => {
  if (progress < 0.34) {
    return mix(2.55, 2.15, smoothstep(0.1, 0.3, progress));
  }
  if (progress < 0.58) {
    return mix(2.15, 2.45, smoothstep(0.36, 0.56, progress));
  }
  if (progress < 0.82) {
    return mix(2.45, 2.05, smoothstep(0.59, 0.79, progress));
  }
  return mix(2.05, 2.3, smoothstep(0.82, 0.98, progress));
};

const staticLabelLayout = (
  projects: OrbitProject[],
  width: number,
  height: number,
  narrow: boolean,
): LabelPose[] => {
  if (projects.length === 0) return [];

  if (narrow) {
    // Static stack instead of orbiting — keeps every available case study
    // reachable without crowding the headline when four labels ship.
    const startY = Math.min(height * 0.18, 150);
    const gap = projects.length > 2 ? 34 : 42;
    return projects.map((project, index) => ({
      id: project.id,
      x: Math.min(width - 84, width * 0.78),
      y: startY + index * gap,
      opacity: 1,
      visible: true,
    }));
  }

  const cx = width * 0.7;
  const cy = height * 0.4;
  const radiusX = Math.min(width * 0.16, 210);
  const radiusY = Math.min(height * 0.16, 150);
  return projects.map((project, index) => {
    const angle = -0.9 + (index / Math.max(projects.length, 1)) * 2.1;
    return {
      id: project.id,
      x: clamp(cx + Math.cos(angle) * radiusX, width * 0.56, width - 100),
      y: clamp(cy + Math.sin(angle) * radiusY, height * 0.18, height * 0.68),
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
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const projectIds = projects.map((project) => project.id);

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

    const placeFallbackLabels = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const narrow = window.innerWidth < 820;
      const poses = staticLabelLayout(projects, width, height, narrow);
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
        placeFallbackLabels();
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
      const satelliteAngles = [-0.55, 1.35, 2.75, 4.35];
      projects.forEach((project, index) => {
        const marker = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.095, 0),
          signal.clone(),
        );
        marker.userData.projectId = project.id;
        marker.userData.angle = satelliteAngles[index % satelliteAngles.length];
        marker.userData.radius = 1.55 + (index % 2) * 0.28;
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
      const occupied: { x: number; y: number }[] = [];

      const updateOrbitLabels = (seconds: number, distribute: number, resolve: number) => {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        const viewportNarrow = window.innerWidth < 820;

        if (viewportNarrow || reducedMotion.matches) {
          staticLabelLayout(projects, width, height, viewportNarrow).forEach((pose) => {
            applyLabelPose(pose.id, pose.x, pose.y, pose.opacity, pose.visible);
          });
          return;
        }

        const textSafeRight = width * 0.54;
        const actionSafeTop = height * 0.72;
        const topSafe = height * 0.14;
        const rightSafe = width - 96;
        occupied.length = 0;

        satellites.forEach((marker, index) => {
          const projectId = marker.userData.projectId as string;
          const angle = (marker.userData.angle as number) + seconds * 0.1;
          const radius =
            (marker.userData.radius as number) *
            mix(1, 1.12, distribute) *
            mix(1, 0.92, resolve);
          marker.position.set(
            Math.cos(angle) * radius,
            Math.sin(angle * 1.15) * 0.5 * mix(0.4, 1, distribute),
            Math.sin(angle) * radius * 0.45,
          );
          marker.rotation.x = seconds * 0.4 + index;
          marker.rotation.y = seconds * 0.55;
          marker.updateWorldMatrix(true, false);
          projected.setFromMatrixPosition(marker.matrixWorld).project(camera);

          const behind = projected.z > 1;
          let x = (projected.x * 0.5 + 0.5) * width;
          let y = (-projected.y * 0.5 + 0.5) * height;
          x += x < width * 0.7 ? -20 : 24;

          x = clamp(x, textSafeRight + 18, rightSafe);
          y = clamp(y, topSafe, actionSafeTop);

          for (const prior of occupied) {
            const dx = x - prior.x;
            const dy = y - prior.y;
            if (dx * dx + dy * dy < 70 * 70) {
              y = prior.y + (y >= prior.y ? 46 : -46);
              y = clamp(y, topSafe, actionSafeTop);
            }
          }
          occupied.push({ x, y });

          const fade = behind ? 0 : 1;
          applyLabelPose(projectId, x, y, fade, !behind);
        });
      };

      const resize = () => {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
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
        const viewportNarrow = window.innerWidth < 820;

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

        const coreX = coreXForProgress(progress);
        const proximity = clamp((2.6 - coreX) / 0.9);
        const textClearance = mix(1, 0.48, proximity);

        if (viewportNarrow) {
          core.position.x = 1.55;
          core.position.y = 1.15;
          core.scale.setScalar(0.58);
          renderer.domElement.style.opacity = "0.78";
        } else {
          core.position.x = coreX;
          core.position.y = pointerY * -0.05 * (1 - align);
          core.scale.setScalar(
            (mix(0.78, 0.7, distribute) + resolve * 0.08) * mix(1, 0.92, proximity),
          );
          renderer.domElement.style.opacity = String(textClearance);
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
      placeFallbackLabels();
    });

    const onFallbackResize = () => {
      if (canvas.dataset.webgl === "unavailable" || reducedMotion.matches) {
        placeFallbackLabels();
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
