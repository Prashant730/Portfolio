import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function SkillsOrbit3D({
  skillsList,
  selectedCategory,
  activeSkill,
  onSelectSkill
}) {
  const containerRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isRotating, setIsRotating] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const width = container.clientWidth;
    const height = container.clientHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 3.5, 9.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    container.appendChild(renderer.domElement);

    // 2. Main Rotational Group
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    // 3. Central Holographic Core
    const coreGeo = new THREE.SphereGeometry(0.75, 32, 32);
    const coreMat = new THREE.MeshPhongMaterial({
      color: 0x090e1c,
      emissive: 0xff3b69,
      emissiveIntensity: 0.35,
      specular: 0x00f0ff,
      shininess: 100,
      transparent: true,
      opacity: 0.9
    });
    const coreSphere = new THREE.Mesh(coreGeo, coreMat);
    orbitGroup.add(coreSphere);

    // Core Wireframe Bloom
    const coreWireGeo = new THREE.IcosahedronGeometry(0.95, 2);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });
    const coreWire = new THREE.Mesh(coreWireGeo, coreWireMat);
    orbitGroup.add(coreWire);

    // 4. Concentric Orbital Rings & Skills Nodes
    const categoryOrbits = [
      { id: "languages", radius: 1.8, tiltX: 0.25, tiltZ: -0.15, color: 0xff3b69 },
      { id: "frontend", radius: 2.8, tiltX: -0.3, tiltZ: 0.2, color: 0x00f0ff },
      { id: "backend", radius: 3.8, tiltX: 0.35, tiltZ: -0.25, color: 0x10b981 },
      { id: "databases", radius: 4.6, tiltX: -0.2, tiltZ: 0.35, color: 0xf59e0b },
      { id: "cloud-tools", radius: 5.4, tiltX: 0.15, tiltZ: -0.4, color: 0x8b5cf6 },
      { id: "soft-skills", radius: 6.1, tiltX: -0.1, tiltZ: 0.1, color: 0xec4899 }
    ];

    const ringMeshes = [];
    const nodeMeshes = [];

    // Helper texture generator for 3D Text Badges
    const createTextCanvasTexture = (text, colorHex, isHighlighted) => {
      const canvas = document.createElement("canvas");
      canvas.width = 320;
      canvas.height = 80;
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = isHighlighted ? "rgba(255, 59, 105, 0.85)" : "rgba(10, 15, 28, 0.85)";
      ctx.strokeStyle = colorHex;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(10, 10, 300, 60, 20);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 24px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 160, 40);

      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      return texture;
    };

    // Build rings and place nodes
    categoryOrbits.forEach((orbitDef) => {
      // Ring Mesh
      const ringGeo = new THREE.TorusGeometry(orbitDef.radius, 0.012, 16, 120);
      const ringMat = new THREE.MeshBasicMaterial({
        color: orbitDef.color,
        transparent: true,
        opacity: selectedCategory === "all" || selectedCategory === orbitDef.id ? 0.35 : 0.08
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2 + orbitDef.tiltX;
      ringMesh.rotation.z = orbitDef.tiltZ;
      orbitGroup.add(ringMesh);
      ringMeshes.push({ id: orbitDef.id, mesh: ringMesh, mat: ringMat });

      // Find skills in this category
      const categorySkills = skillsList.filter((s) => s.categoryId === orbitDef.id);
      const count = categorySkills.length;

      categorySkills.forEach((skill, index) => {
        const angle = (index / count) * Math.PI * 2 + (orbitDef.radius * 0.5);

        // Node Group
        const nodeGroup = new THREE.Group();

        // 3D Node Sphere
        const isCurrentActive = activeSkill?.name === skill.name;
        const nodeSphereGeo = new THREE.SphereGeometry(0.18, 16, 16);
        const nodeSphereMat = new THREE.MeshStandardMaterial({
          color: orbitDef.color,
          emissive: orbitDef.color,
          emissiveIntensity: isCurrentActive ? 0.9 : 0.4,
          roughness: 0.2,
          metalness: 0.8
        });
        const nodeSphere = new THREE.Mesh(nodeSphereGeo, nodeSphereMat);
        nodeGroup.add(nodeSphere);

        // Glow ring around node
        const glowGeo = new THREE.RingGeometry(0.24, 0.29, 32);
        const glowMat = new THREE.MeshBasicMaterial({
          color: orbitDef.color,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.7
        });
        const glowRing = new THREE.Mesh(glowGeo, glowMat);
        glowRing.rotation.x = Math.PI / 2;
        nodeGroup.add(glowRing);

        // Sprite Text Label
        const labelTexture = createTextCanvasTexture(
          skill.name,
          `#${orbitDef.color.toString(16).padStart(6, "0")}`,
          isCurrentActive
        );
        const spriteMat = new THREE.SpriteMaterial({
          map: labelTexture,
          transparent: true,
          opacity: selectedCategory === "all" || selectedCategory === orbitDef.id ? 0.95 : 0.25
        });
        const sprite = new THREE.Sprite(spriteMat);
        sprite.scale.set(1.4, 0.35, 1);
        sprite.position.set(0, 0.35, 0);
        nodeGroup.add(sprite);

        // Position on tilted orbital circle
        const x = Math.cos(angle) * orbitDef.radius;
        const z = Math.sin(angle) * orbitDef.radius;
        
        nodeGroup.position.set(x, 0, z);
        // Apply ring tilt to node position
        nodeGroup.position.applyAxisAngle(new THREE.Vector3(1, 0, 0), orbitDef.tiltX);
        nodeGroup.position.applyAxisAngle(new THREE.Vector3(0, 0, 1), orbitDef.tiltZ);

        nodeGroup.userData = { skill, orbitId: orbitDef.id, baseAngle: angle, radius: orbitDef.radius, def: orbitDef };
        orbitGroup.add(nodeGroup);
        nodeMeshes.push({ group: nodeGroup, sphere: nodeSphere, sprite, mat: nodeSphereMat, skill });
      });
    });

    // 5. Starfield Dust
    const starsCount = 200;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 20;
      starPos[i + 1] = (Math.random() - 0.5) * 12;
      starPos[i + 2] = (Math.random() - 0.5) * 20;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.04,
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.5
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 6. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xff3b69, 4, 15);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    const dirLight1 = new THREE.DirectionalLight(0x00f0ff, 2);
    dirLight1.position.set(5, 10, 7);
    scene.add(dirLight1);

    // 7. Raycasting & Mouse Interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let rotVelocityX = 0;
    let rotVelocityY = 0;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;
        orbitGroup.rotation.y += deltaX * 0.006;
        orbitGroup.rotation.x += deltaY * 0.006;
        rotVelocityY = deltaX * 0.006;
        rotVelocityX = deltaY * 0.006;
        previousMousePosition = { x: e.clientX, y: e.clientY };
      } else {
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(
          nodeMeshes.map((n) => n.sphere)
        );
        container.style.cursor = intersects.length > 0 ? "pointer" : "grab";
      }
    };

    const onPointerDown = (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
      container.style.cursor = "grabbing";
    };

    const onPointerUp = (e) => {
      isDragging = false;
      container.style.cursor = "grab";

      // Raycast click check
      const rect = container.getBoundingClientRect();
      const clickMouse = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      );
      raycaster.setFromCamera(clickMouse, camera);
      const intersects = raycaster.intersectObjects(
        nodeMeshes.map((n) => n.sphere)
      );

      if (intersects.length > 0) {
        const hitGroup = intersects[0].object.parent;
        if (hitGroup && hitGroup.userData?.skill) {
          onSelectSkill(hitGroup.userData.skill);
        }
      }
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    // Zoom on Wheel
    const onWheel = (e) => {
      e.preventDefault();
      camera.position.z = THREE.MathUtils.clamp(
        camera.position.z + e.deltaY * 0.005,
        5.5,
        14.0
      );
    };
    container.addEventListener("wheel", onWheel, { passive: false });

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // 8. Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    let isVisible = false;
    const startAnimation = () => {
      if (!animationFrameId && isVisible) {
        animate();
      }
    };
    const stopAnimation = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const animate = () => {
      if (!isVisible) {
        animationFrameId = null;
        return;
      }
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Core pulses
      const pulse = 1 + Math.sin(elapsed * 2.5) * 0.05;
      coreSphere.scale.set(pulse, pulse, pulse);
      coreWire.rotation.y -= 0.005;
      coreWire.rotation.x += 0.003;

      // Auto Orbit Rotation when not dragging
      if (!isDragging) {
        orbitGroup.rotation.y += 0.003;
        orbitGroup.rotation.x += rotVelocityX * 0.95;
        orbitGroup.rotation.y += rotVelocityY * 0.95;
        rotVelocityX *= 0.92;
        rotVelocityY *= 0.92;
      }

      // Orbital Node movement along paths
      nodeMeshes.forEach((node) => {
        const { group } = node;
        const { def, baseAngle, radius } = group.userData;
        const currentAngle = baseAngle + elapsed * (0.15 / (radius * 0.6));
        const x = Math.cos(currentAngle) * radius;
        const z = Math.sin(currentAngle) * radius;

        group.position.set(x, 0, z);
        group.position.applyAxisAngle(new THREE.Vector3(1, 0, 0), def.tiltX);
        group.position.applyAxisAngle(new THREE.Vector3(0, 0, 1), def.tiltZ);

        // Keep label billboard facing the camera
        node.sprite.quaternion.copy(camera.quaternion);
      });

      renderer.render(scene, camera);
    };

    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        startAnimation();
      } else {
        stopAnimation();
      }
    }, { threshold: 0.05 });
    io.observe(container);

    return () => {
      io.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      coreWireGeo.dispose();
      coreWireMat.dispose();
      starGeo.dispose();
      starMat.dispose();
    };
  }, [skillsList, selectedCategory, activeSkill]);

  return (
    <div className="relative w-full h-[520px] sm:h-[620px] lg:h-[680px] rounded-3xl bg-[#070b16]/90 border border-white/10 backdrop-blur-2xl shadow-2xl overflow-hidden select-none">
      {/* 3D WebGL Canvas */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Orbit Controls & Helper Overlay */}
      <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2 pointer-events-none">
        <div className="px-3 py-1 rounded-full bg-slate-900/80 border border-rose-500/30 text-rose-400 text-xs font-mono backdrop-blur-md flex items-center gap-1.5 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          <span>3D Tech Orbit Galaxy</span>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-white/15 backdrop-blur-md text-[11px] font-mono text-slate-300 flex items-center gap-2 pointer-events-none shadow-xl">
        <span className="text-cyan-400">🖱️ Drag to rotate 360°</span>
        <span className="text-slate-500">•</span>
        <span className="text-rose-400">Scroll to zoom</span>
        <span className="text-slate-500">•</span>
        <span className="text-emerald-400">Click node to inspect</span>
      </div>
    </div>
  );
}
