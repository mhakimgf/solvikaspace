"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface DigitalNexusCanvasProps {
  onReady?: () => void;
  onError?: () => void;
  className?: string;
}

function createCircleSpriteTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 2, half, half, half - 2);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.55, "rgba(255, 255, 255, 0.9)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(half, half, half - 2, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createModularBracketGeometry(): THREE.ExtrudeGeometry {
  // L-shaped architectural prism inspired by the faceted glass reference
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(1.25, 0);
  shape.lineTo(1.25, 0.34);
  shape.lineTo(0.34, 0.34);
  shape.lineTo(0.34, 1.25);
  shape.lineTo(0, 1.25);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.32,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  geom.center();
  return geom;
}

function createOrbitCurvePoints(radiusX: number, radiusY: number, segments = 128) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    pts.push(
      new THREE.Vector3(Math.cos(theta) * radiusX, Math.sin(theta) * radiusY, 0)
    );
  }
  return pts;
}

export function DigitalNexusCanvas({
  onReady,
  onError,
  className = "",
}: DigitalNexusCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onReadyRef = useRef(onReady);
  const onErrorRef = useRef(onError);
  onReadyRef.current = onReady;
  onErrorRef.current = onError;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let isDisposed = false;
    let isVisible = true;
    let readyFired = false;

    const disposables: Array<{ dispose: () => void }> = [];
    const register = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    try {
      const width = Math.max(container.clientWidth, 280);
      const height = Math.max(container.clientHeight, 260);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;

      const canvas = renderer.domElement;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.display = "block";
      canvas.style.touchAction = "pan-y";
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
      camera.position.set(0, 0.15, 6.2);

      // Clean studio lighting for crisp translucent Clarity Blue prisms
      const ambientLight = new THREE.AmbientLight(0xe0f2fe, 1.35);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
      keyLight.position.set(4, 5, 6);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.8);
      rimLight.position.set(-5, -3, 4);
      scene.add(rimLight);

      const backLight = new THREE.PointLight(0x2563eb, 2.5, 16);
      backLight.position.set(0, 2, -4);
      scene.add(backLight);

      // Root interactive rig
      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // 1. Dotted Spherical Wireframe (Latitude + Longitude rings)
      const dotSprite = createCircleSpriteTexture();
      if (dotSprite) register(dotSprite);

      const spherePositions: number[] = [];
      const sphereRadius = 1.32;
      const latRings = 13;
      for (let i = 1; i < latRings; i++) {
        const phi = (i / latRings) * Math.PI;
        const ringR = Math.sin(phi) * sphereRadius;
        const y = Math.cos(phi) * sphereRadius;
        const dotsInRing = Math.max(12, Math.round(ringR * 28));
        for (let j = 0; j < dotsInRing; j++) {
          const theta = (j / dotsInRing) * Math.PI * 2;
          spherePositions.push(
            Math.cos(theta) * ringR,
            y,
            Math.sin(theta) * ringR
          );
        }
      }

      const sphereGeom = register(new THREE.BufferGeometry());
      sphereGeom.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(spherePositions, 3)
      );
      const sphereMat = register(
        new THREE.PointsMaterial({
          color: 0x60a5fa,
          size: 0.055,
          map: dotSprite,
          transparent: true,
          opacity: 0.78,
          depthWrite: false,
        })
      );
      const spherePoints = new THREE.Points(sphereGeom, sphereMat);
      rootGroup.add(spherePoints);

      // 2. Central Nexus Core (Deep Blue Octahedron + Inner Halo)
      const coreGeom = register(new THREE.OctahedronGeometry(0.32, 0));
      const coreMat = register(
        new THREE.MeshStandardMaterial({
          color: 0x172554,
          emissive: 0x1d4ed8,
          emissiveIntensity: 0.45,
          metalness: 0.35,
          roughness: 0.2,
        })
      );
      const coreMesh = new THREE.Mesh(coreGeom, coreMat);
      rootGroup.add(coreMesh);

      const coreWireGeom = register(new THREE.EdgesGeometry(coreGeom));
      const coreWireMat = register(
        new THREE.LineBasicMaterial({
          color: 0x93c5fd,
          transparent: true,
          opacity: 0.8,
        })
      );
      coreMesh.add(new THREE.LineSegments(coreWireGeom, coreWireMat));

      // 3. Tilted 3D Orbital Paths (solid & dashed) + Orbiting Nodes
      const orbitSpecs = [
        { rx: 1.98, ry: 1.48, rotX: 1.12, rotY: 0.38, rotZ: -0.32, dashed: false, speed: 0.48, color: 0x2563eb },
        { rx: 2.08, ry: 1.56, rotX: -0.95, rotY: 0.52, rotZ: 0.48, dashed: true, speed: -0.36, color: 0x60a5fa },
        { rx: 1.78, ry: 1.72, rotX: 0.42, rotY: -1.08, rotZ: 0.25, dashed: false, speed: 0.32, color: 0x1d4ed8 },
      ];

      const nodeGeom = register(new THREE.SphereGeometry(0.062, 16, 16));
      const nodeMatPrimary = register(
        new THREE.MeshStandardMaterial({
          color: 0x2563eb,
          emissive: 0x3b82f6,
          emissiveIntensity: 0.55,
          roughness: 0.2,
        })
      );
      const nodeMatLight = register(
        new THREE.MeshStandardMaterial({
          color: 0x93c5fd,
          emissive: 0x60a5fa,
          emissiveIntensity: 0.5,
          roughness: 0.2,
        })
      );

      const orbitTrackers: Array<{
        group: THREE.Group;
        nodeA: THREE.Mesh;
        nodeB: THREE.Mesh;
        rx: number;
        ry: number;
        speed: number;
        phase: number;
      }> = [];

      orbitSpecs.forEach((spec, idx) => {
        const orbitGroup = new THREE.Group();
        orbitGroup.rotation.set(spec.rotX, spec.rotY, spec.rotZ);

        const pts = createOrbitCurvePoints(spec.rx, spec.ry);
        const lineGeom = register(new THREE.BufferGeometry().setFromPoints(pts));
        let line: THREE.Line;
        if (spec.dashed) {
          const dashedMat = register(
            new THREE.LineDashedMaterial({
              color: spec.color,
              dashSize: 0.14,
              gapSize: 0.09,
              transparent: true,
              opacity: 0.78,
            })
          );
          line = new THREE.Line(lineGeom, dashedMat);
          line.computeLineDistances();
        } else {
          const solidMat = register(
            new THREE.LineBasicMaterial({
              color: spec.color,
              transparent: true,
              opacity: 0.72,
            })
          );
          line = new THREE.Line(lineGeom, solidMat);
        }
        orbitGroup.add(line);

        const nodeA = new THREE.Mesh(
          nodeGeom,
          idx % 2 === 0 ? nodeMatPrimary : nodeMatLight
        );
        const nodeB = new THREE.Mesh(
          nodeGeom,
          idx % 2 === 0 ? nodeMatLight : nodeMatPrimary
        );
        orbitGroup.add(nodeA, nodeB);

        rootGroup.add(orbitGroup);
        orbitTrackers.push({
          group: orbitGroup,
          nodeA,
          nodeB,
          rx: spec.rx,
          ry: spec.ry,
          speed: spec.speed,
          phase: idx * 2.1,
        });
      });

      // 4. Interlocking Translucent Crystal Modular Brackets
      const bracketGeom = register(createModularBracketGeometry());
      const bracketEdgesGeom = register(new THREE.EdgesGeometry(bracketGeom, 18));

      const glassMatTop = register(
        new THREE.MeshPhysicalMaterial({
          color: 0x3b82f6,
          emissive: 0x1d4ed8,
          emissiveIntensity: 0.12,
          roughness: 0.14,
          metalness: 0.08,
          clearcoat: 1,
          clearcoatRoughness: 0.1,
          transparent: true,
          opacity: 0.44,
          side: THREE.DoubleSide,
        })
      );
      const glassMatBottom = register(
        new THREE.MeshPhysicalMaterial({
          color: 0x60a5fa,
          emissive: 0x2563eb,
          emissiveIntensity: 0.1,
          roughness: 0.16,
          metalness: 0.08,
          clearcoat: 1,
          clearcoatRoughness: 0.12,
          transparent: true,
          opacity: 0.4,
          side: THREE.DoubleSide,
        })
      );
      const edgeMat = register(
        new THREE.LineBasicMaterial({
          color: 0x2563eb,
          transparent: true,
          opacity: 0.85,
        })
      );

      const bracketTop = new THREE.Mesh(bracketGeom, glassMatTop);
      bracketTop.add(new THREE.LineSegments(bracketEdgesGeom, edgeMat));
      bracketTop.position.set(1.02, 0.86, 0.46);
      bracketTop.rotation.set(-0.22, -0.35, -Math.PI * 0.5);
      rootGroup.add(bracketTop);

      const bracketBottom = new THREE.Mesh(bracketGeom, glassMatBottom);
      bracketBottom.add(new THREE.LineSegments(bracketEdgesGeom, edgeMat));
      bracketBottom.position.set(-1.02, -0.86, -0.36);
      bracketBottom.rotation.set(0.24, 0.35, Math.PI * 0.5);
      rootGroup.add(bracketBottom);

      // Interactive drag-to-orbit + subtle cursor parallax
      let isDragging = false;
      let prevX = 0;
      let prevY = 0;
      let targetRotY = -0.25;
      let targetRotX = 0.12;
      let currentRotY = targetRotY;
      let currentRotX = targetRotX;
      let pointerParallaxX = 0;
      let pointerParallaxY = 0;

      const handlePointerDown = (e: PointerEvent) => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        canvas.style.cursor = "grabbing";
      };

      const handlePointerMove = (e: PointerEvent) => {
        const rect = canvas.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          pointerParallaxX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.32;
          pointerParallaxY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.22;
        }
        if (!isDragging) return;
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        prevX = e.clientX;
        prevY = e.clientY;
        targetRotY += dx * 0.008;
        targetRotX = Math.max(-0.75, Math.min(0.75, targetRotX + dy * 0.006));
      };

      const handlePointerUp = () => {
        isDragging = false;
        canvas.style.cursor = "grab";
      };

      canvas.style.cursor = "grab";
      canvas.addEventListener("pointerdown", handlePointerDown);
      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);

      // Resize observer for responsive crispness
      const resizeObserver = new ResizeObserver((entries) => {
        if (!renderer || isDisposed) return;
        const entry = entries[0];
        if (!entry) return;
        const w = Math.max(entry.contentRect.width, 240);
        const h = Math.max(entry.contentRect.height, 240);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(container);

      // Offscreen / hidden tab pause
      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(container);

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const clock = new THREE.Clock();

      const updateScene = (elapsed: number, delta: number) => {
        if (!reducedMotion && !isDragging) {
          targetRotY += delta * 0.14;
        }

        const desiredY = targetRotY + (isDragging ? 0 : pointerParallaxX);
        const desiredX = targetRotX + (isDragging ? 0 : pointerParallaxY);
        currentRotY += (desiredY - currentRotY) * 0.08;
        currentRotX += (desiredX - currentRotX) * 0.08;

        rootGroup.rotation.y = currentRotY;
        rootGroup.rotation.x = currentRotX;

        if (!reducedMotion) {
          coreMesh.rotation.y = elapsed * 0.45;
          coreMesh.rotation.x = elapsed * 0.28;
          spherePoints.rotation.y = -elapsed * 0.08;

          const floatOffset = Math.sin(elapsed * 1.4) * 0.06;
          bracketTop.position.y = 0.86 + floatOffset;
          bracketBottom.position.y = -0.86 - floatOffset;
        }

        orbitTrackers.forEach((tracker) => {
          const tA = (reducedMotion ? 0 : elapsed * tracker.speed) + tracker.phase;
          const tB = tA + Math.PI;
          tracker.nodeA.position.set(
            Math.cos(tA) * tracker.rx,
            Math.sin(tA) * tracker.ry,
            0
          );
          tracker.nodeB.position.set(
            Math.cos(tB) * tracker.rx,
            Math.sin(tB) * tracker.ry,
            0
          );
        });
      };

      // Render initial frame immediately & signal ready
      updateScene(0, 0);
      renderer.render(scene, camera);
      if (!readyFired) {
        readyFired = true;
        onReadyRef.current?.();
      }

      if (!reducedMotion) {
        const animate = () => {
          if (isDisposed) return;
          frameId = requestAnimationFrame(animate);
          if (!isVisible || document.hidden || !renderer) return;
          const delta = Math.min(clock.getDelta(), 0.05);
          const elapsed = clock.elapsedTime;
          updateScene(elapsed, delta);
          renderer.render(scene, camera);
        };
        frameId = requestAnimationFrame(animate);
      }

      return () => {
        isDisposed = true;
        cancelAnimationFrame(frameId);
        canvas.removeEventListener("pointerdown", handlePointerDown);
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerUp);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        disposables.forEach((d) => d.dispose());
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      onErrorRef.current?.();
    }
  }, []);

  return <div ref={containerRef} className={className} />;
}
