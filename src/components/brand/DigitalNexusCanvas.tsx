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
  grad.addColorStop(0.55, "rgba(255, 255, 255, 0.92)");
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
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(1.28, 0);
  shape.lineTo(1.28, 0.35);
  shape.lineTo(0.35, 0.35);
  shape.lineTo(0.35, 1.28);
  shape.lineTo(0, 1.28);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.032,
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
      const width = Math.max(container.clientWidth, 300);
      const height = Math.max(container.clientHeight, 300);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;

      const canvas = renderer.domElement;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.display = "block";
      canvas.style.touchAction = "pan-y";
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
      camera.position.set(0, 0.1, 5.0);

      const ambientLight = new THREE.AmbientLight(0xe0f2fe, 1.4);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
      keyLight.position.set(4, 5, 6);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.9);
      rimLight.position.set(-5, -3, 4);
      scene.add(rimLight);

      const backLight = new THREE.PointLight(0x2563eb, 2.6, 16);
      backLight.position.set(0, 2, -4);
      scene.add(backLight);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // 1. Dotted Spherical Wireframe
      const dotSprite = createCircleSpriteTexture();
      if (dotSprite) register(dotSprite);

      const spherePositions: number[] = [];
      const sphereRadius = 1.38;
      const latRings = 15;
      for (let i = 1; i < latRings; i++) {
        const phi = (i / latRings) * Math.PI;
        const ringR = Math.sin(phi) * sphereRadius;
        const y = Math.cos(phi) * sphereRadius;
        const dotsInRing = Math.max(14, Math.round(ringR * 32));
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
          color: 0x3b82f6,
          size: 0.06,
          map: dotSprite,
          transparent: true,
          opacity: 0.82,
          depthWrite: false,
        })
      );
      const spherePoints = new THREE.Points(sphereGeom, sphereMat);
      rootGroup.add(spherePoints);

      // 2. Central Faceted Crystal Core
      const coreGeom = register(new THREE.OctahedronGeometry(0.34, 0));
      const coreMat = register(
        new THREE.MeshStandardMaterial({
          color: 0x172554,
          emissive: 0x1d4ed8,
          emissiveIntensity: 0.5,
          metalness: 0.4,
          roughness: 0.18,
        })
      );
      const coreMesh = new THREE.Mesh(coreGeom, coreMat);
      rootGroup.add(coreMesh);

      const coreWireGeom = register(new THREE.EdgesGeometry(coreGeom));
      const coreWireMat = register(
        new THREE.LineBasicMaterial({
          color: 0x93c5fd,
          transparent: true,
          opacity: 0.85,
        })
      );
      coreMesh.add(new THREE.LineSegments(coreWireGeom, coreWireMat));

      // 3. Tilted 3D Orbital Paths + Orbiting Nodes
      const orbitSpecs = [
        { rx: 2.04, ry: 1.5, rotX: 1.12, rotY: 0.38, rotZ: -0.32, dashed: false, speed: 0.48, color: 0x2563eb },
        { rx: 2.14, ry: 1.58, rotX: -0.95, rotY: 0.52, rotZ: 0.48, dashed: true, speed: -0.36, color: 0x60a5fa },
        { rx: 1.84, ry: 1.76, rotX: 0.42, rotY: -1.08, rotZ: 0.25, dashed: false, speed: 0.34, color: 0x1d4ed8 },
      ];

      const nodeGeom = register(new THREE.SphereGeometry(0.068, 16, 16));
      const nodeMatPrimary = register(
        new THREE.MeshStandardMaterial({
          color: 0x2563eb,
          emissive: 0x3b82f6,
          emissiveIntensity: 0.65,
          roughness: 0.18,
        })
      );
      const nodeMatLight = register(
        new THREE.MeshStandardMaterial({
          color: 0x93c5fd,
          emissive: 0x60a5fa,
          emissiveIntensity: 0.55,
          roughness: 0.2,
        })
      );

      const orbitTrackers: Array<{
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
          const lineMat = register(
            new THREE.LineDashedMaterial({
              color: spec.color,
              dashSize: 0.14,
              gapSize: 0.09,
              transparent: true,
              opacity: 0.78,
            })
          );
          line = new THREE.Line(lineGeom, lineMat);
          line.computeLineDistances();
        } else {
          const lineMat = register(
            new THREE.LineBasicMaterial({
              color: spec.color,
              transparent: true,
              opacity: 0.74,
            })
          );
          line = new THREE.Line(lineGeom, lineMat);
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
          color: 0x2563eb,
          emissive: 0x1d4ed8,
          emissiveIntensity: 0.14,
          roughness: 0.12,
          metalness: 0.1,
          clearcoat: 1,
          clearcoatRoughness: 0.08,
          transparent: true,
          opacity: 0.5,
          side: THREE.DoubleSide,
        })
      );
      const glassMatBottom = register(
        new THREE.MeshPhysicalMaterial({
          color: 0x3b82f6,
          emissive: 0x2563eb,
          emissiveIntensity: 0.12,
          roughness: 0.14,
          metalness: 0.08,
          clearcoat: 1,
          clearcoatRoughness: 0.1,
          transparent: true,
          opacity: 0.46,
          side: THREE.DoubleSide,
        })
      );
      const edgeMat = register(
        new THREE.LineBasicMaterial({
          color: 0x1d4ed8,
          transparent: true,
          opacity: 0.88,
        })
      );

      const bracketTop = new THREE.Mesh(bracketGeom, glassMatTop);
      bracketTop.add(new THREE.LineSegments(bracketEdgesGeom, edgeMat));
      bracketTop.position.set(1.04, 0.88, 0.48);
      bracketTop.rotation.set(-0.22, -0.35, -Math.PI * 0.5);
      rootGroup.add(bracketTop);

      const bracketBottom = new THREE.Mesh(bracketGeom, glassMatBottom);
      bracketBottom.add(new THREE.LineSegments(bracketEdgesGeom, edgeMat));
      bracketBottom.position.set(-1.04, -0.88, -0.38);
      bracketBottom.rotation.set(0.24, 0.35, Math.PI * 0.5);
      rootGroup.add(bracketBottom);

      // Interactive drag-to-orbit + subtle pointer parallax
      let isDragging = false;
      let prevX = 0;
      let prevY = 0;
      let targetRotY = -0.25;
      let targetRotX = 0.14;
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
          pointerParallaxX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.28;
          pointerParallaxY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.2;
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

      const resizeObserver = new ResizeObserver((entries) => {
        if (!renderer || isDisposed) return;
        const entry = entries[0];
        if (!entry) return;
        const w = Math.max(entry.contentRect.width, 260);
        const h = Math.max(entry.contentRect.height, 260);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(container);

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
          bracketTop.position.y = 0.88 + floatOffset;
          bracketBottom.position.y = -0.88 - floatOffset;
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
