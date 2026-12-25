import React, { useRef, useEffect } from "react";
import * as THREE from "three";

const ThreeDColumnChart = ({ data }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current || !Array.isArray(data)) return;

    const scene = new THREE.Scene();
    const width = mountRef.current.clientWidth;
    const height = 400;

    const camera = new THREE.PerspectiveCamera(
      75,
      width / height,
      0.1,
      1000
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    mountRef.current.appendChild(renderer.domElement);

    // LIGHT
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(5, 10, 7);
    scene.add(light);

    // SAFE numeric data
    const safeData = data.map((val) => Number(val) || 0);

    safeData.forEach((val, i) => {
      const geometry = new THREE.BoxGeometry(0.5, val / 5, 0.5);
      const material = new THREE.MeshStandardMaterial({
        color: 0x00ffff,
      });

      const cube = new THREE.Mesh(geometry, material);
      cube.position.x = i - safeData.length / 2;
      cube.position.y = val / 10;
      scene.add(cube);
    });

    camera.position.z = 8;

    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };

    animate();

    // ✅ CLEANUP FIX
    return () => {
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      if (mountRef.current?.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, [data]);

  return <div ref={mountRef} />;
};

export default ThreeDColumnChart;