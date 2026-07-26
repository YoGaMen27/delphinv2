import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function FluidRibbon() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    };

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform float uTime;
      uniform vec2 uMouse;
      uniform vec2 uResolution;
      varying vec2 vUv;

      void main() {
        vec2 uv = vUv;
        float t = uTime * 0.2;
        float aspect = uResolution.x / uResolution.y;
        vec2 uvAspect = vec2(uv.x * aspect, uv.y);

        // Multi-layered wave noise for water-like feel
        float n1 = sin(uv.x * 3.0 + t) * cos(uv.y * 2.5 - t * 0.8);
        float n2 = sin(uv.x * 6.0 - t * 1.1) * sin(uv.y * 4.5 + t * 0.9);
        float n3 = cos(uv.x * 2.5 + t * 0.6) * sin(uv.y * 5.5 - t * 1.3);
        float n4 = sin(uv.x * 8.0 + t * 1.5) * cos(uv.y * 3.0 + t * 0.7);
        float combinedNoise = (n1 * 0.4 + n2 * 0.3 + n3 * 0.2 + n4 * 0.1);

        // Mouse influence — water ripple effect
        vec2 mousePos = vec2(uMouse.x * aspect, uMouse.y);
        vec2 mouseInfluence = (mousePos - uvAspect) * 2.0;
        float mouseDist = length(mouseInfluence);
        float mouseWarp = exp(-mouseDist * 3.0) * sin(mouseDist * 12.0 - t * 2.0);
        combinedNoise += mouseWarp * 0.25;

        // Water surface bands
        float bandY = 0.5 + combinedNoise * 0.12;
        float bandWidth = 0.25 + sin(t * 0.4) * 0.04;
        float band = smoothstep(bandY - bandWidth, bandY, uv.y) *
                     smoothstep(bandY + bandWidth, bandY, uv.y);

        // Secondary subtle bands
        float band2Y = 0.3 + sin(uv.x * 2.0 + t * 0.6) * 0.08;
        float band2 = smoothstep(band2Y - 0.15, band2Y, uv.y) *
                      smoothstep(band2Y + 0.15, band2Y, uv.y);

        // Dolphin World color palette — deep ocean to bright turquoise
        vec3 deepOcean = vec3(0.059, 0.161, 0.216);   // #0F2937
        vec3 midOcean = vec3(0.0, 0.373, 0.549);       // #005F8C
        vec3 brightAqua = vec3(0.0, 0.659, 0.776);     // #00A8C6
        vec3 lightFoam = vec3(0.941, 0.980, 0.976);    // very light cyan

        vec3 color = mix(deepOcean, midOcean, band);
        color = mix(color, brightAqua, band2 * 0.3);
        color = mix(color, lightFoam, combinedNoise * 0.15 + 0.05);

        // Subtle shimmer on wave peaks
        float shimmer = smoothstep(0.0, 0.08, band) - smoothstep(0.08, 0.25, band);
        color += brightAqua * shimmer * 0.12;

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    const geometry = new THREE.PlaneGeometry(2, 2, 128, 128);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let mouseX = 0.5;
    let mouseY = 0.5;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX / window.innerWidth;
      mouseY = 1.0 - e.clientY / window.innerHeight;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const startTime = Date.now();
    let active = true;

    const animate = () => {
      if (!active) return;
      frameRef.current = requestAnimationFrame(animate);
      uniforms.uTime.value = (Date.now() - startTime) * 0.001;
      uniforms.uMouse.value.x += (mouseX - uniforms.uMouse.value.x) * 0.06;
      uniforms.uMouse.value.y += (mouseY - uniforms.uMouse.value.y) * 0.06;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      active = false;
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      rendererRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
