import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const HeroAnimation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x8B5CF6, 2);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0xF97316, 2);
    pointLight2.position.set(-5, -5, 2);
    scene.add(pointLight2);

    // Objects
    const geometries = [
      new THREE.IcosahedronGeometry(1, 0),
      new THREE.TorusGeometry(0.7, 0.2, 16, 100),
      new THREE.SphereGeometry(0.5, 32, 32),
      new THREE.OctahedronGeometry(0.8, 0),
    ];

    const materials = [
      new THREE.MeshStandardMaterial({ color: 0x8B5CF6, roughness: 0.1, metalness: 0.8 }),
      new THREE.MeshStandardMaterial({ color: 0xF97316, roughness: 0.1, metalness: 0.8 }),
      new THREE.MeshStandardMaterial({ color: 0x10B981, roughness: 0.1, metalness: 0.8 }),
      new THREE.MeshStandardMaterial({ color: 0xD946EF, roughness: 0.1, metalness: 0.8 }),
    ];

    const shapes: THREE.Mesh[] = [];
    for (let i = 0; i < 15; i++) {
      const geometry = geometries[Math.floor(Math.random() * geometries.length)];
      const material = materials[Math.floor(Math.random() * materials.length)];
      const mesh = new THREE.Mesh(geometry, material);

      mesh.position.set(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 5
      );

      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      const scale = Math.random() * 0.5 + 0.2;
      mesh.scale.set(scale, scale, scale);

      scene.add(mesh);
      shapes.push(mesh);
    }

    camera.position.z = 5;

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) - 0.5;
      mouseY = (event.clientY / window.innerHeight) - 0.5;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      shapes.forEach((shape, i) => {
        shape.rotation.x += 0.005;
        shape.rotation.y += 0.005;
        
        // Floating motion
        shape.position.y += Math.sin(Date.now() * 0.001 + i) * 0.002;
        
        // Mouse reaction
        shape.position.x += (mouseX * 2 - shape.position.x * 0.1) * 0.01;
        shape.position.y += (-mouseY * 2 - shape.position.y * 0.1) * 0.01;
      });

      renderer.render(scene, camera);
    };

    animate();

    // Resize handling
    const handleResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      container.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full absolute inset-0 pointer-events-none opacity-60" />;
};
