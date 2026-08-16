import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import logo from "@/assets/logo.jpg";

gsap.registerPlugin(ScrollTrigger);

interface Mountain extends THREE.Mesh {
  userData: { baseZ: number; index: number };
}

interface SceneRefs {
  scene: THREE.Scene | null;
  camera: THREE.PerspectiveCamera | null;
  renderer: THREE.WebGLRenderer | null;
  composer: EffectComposer | null;
  stars: THREE.Points[];
  nebula: THREE.Mesh | null;
  mountains: Mountain[];
  animationId: number | null;
  targetCameraX: number;
  targetCameraY: number;
  targetCameraZ: number;
}

/**
 * Cinematic 3D hero for JAWYXDEVS.
 * A starfield + drifting nebula plane + layered "signal" ridges,
 * with camera motion driven by scroll and a light mouse parallax.
 * Adapted from an internal "Horizon/Cosmos" hero concept, restyled
 * to the JawyXDevs chrome + electric-blue identity.
 */
export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  const smoothCameraPos = useRef({ x: 0, y: 20, z: 100 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const refs = useRef<SceneRefs>({
    scene: null,
    camera: null,
    renderer: null,
    composer: null,
    stars: [],
    nebula: null,
    mountains: [],
    animationId: null,
    targetCameraX: 0,
    targetCameraY: 20,
    targetCameraZ: 100,
  });

  // Respect reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Initialize Three.js scene
  useEffect(() => {
    if (!canvasRef.current) return;
    const isMobile = window.innerWidth < 760;
    const current = refs.current;

    let disposed = false;

    const createStarField = () => {
      const scene = current.scene!;
      const starCount = isMobile ? 1400 : 4200;

      for (let i = 0; i < 3; i++) {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(starCount * 3);
        const colors = new Float32Array(starCount * 3);
        const sizes = new Float32Array(starCount);

        for (let j = 0; j < starCount; j++) {
          const radius = 200 + Math.random() * 800;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(Math.random() * 2 - 1);

          positions[j * 3] = radius * Math.sin(phi) * Math.cos(theta);
          positions[j * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
          positions[j * 3 + 2] = radius * Math.cos(phi);

          const color = new THREE.Color();
          const roll = Math.random();
          if (roll < 0.72) {
            color.setHSL(0, 0, 0.85 + Math.random() * 0.15); // chrome white
          } else {
            color.setHSL(0.6, 0.75, 0.68); // electric blue
          }

          colors[j * 3] = color.r;
          colors[j * 3 + 1] = color.g;
          colors[j * 3 + 2] = color.b;
          sizes[j] = Math.random() * 2 + 0.5;
        }

        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

        const material = new THREE.ShaderMaterial({
          uniforms: { time: { value: 0 }, depth: { value: i } },
          vertexShader: `
            attribute float size;
            attribute vec3 color;
            varying vec3 vColor;
            uniform float time;
            uniform float depth;
            void main() {
              vColor = color;
              vec3 pos = position;
              float angle = time * 0.04 * (1.0 - depth * 0.3);
              mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
              pos.xy = rot * pos.xy;
              vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
              gl_PointSize = size * (300.0 / -mvPosition.z);
              gl_Position = projectionMatrix * mvPosition;
            }
          `,
          fragmentShader: `
            varying vec3 vColor;
            void main() {
              float dist = length(gl_PointCoord - vec2(0.5));
              if (dist > 0.5) discard;
              float opacity = 1.0 - smoothstep(0.0, 0.5, dist);
              gl_FragColor = vec4(vColor, opacity);
            }
          `,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });

        const stars = new THREE.Points(geometry, material);
        scene.add(stars);
        current.stars.push(stars);
      }
    };

    const createNebula = () => {
      const scene = current.scene!;
      const geometry = new THREE.PlaneGeometry(8000, 4000, isMobile ? 40 : 100, isMobile ? 40 : 100);
      const material = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
          color1: { value: new THREE.Color(0x0a2a6e) }, // deep blue
          color2: { value: new THREE.Color(0x2f7dff) }, // electric blue
          opacity: { value: 0.22 },
        },
        vertexShader: `
          varying vec2 vUv;
          varying float vElevation;
          uniform float time;
          void main() {
            vUv = uv;
            vec3 pos = position;
            float elevation = sin(pos.x * 0.01 + time) * cos(pos.y * 0.01 + time) * 20.0;
            pos.z += elevation;
            vElevation = elevation;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 color1;
          uniform vec3 color2;
          uniform float opacity;
          uniform float time;
          varying vec2 vUv;
          varying float vElevation;
          void main() {
            float mixFactor = sin(vUv.x * 10.0 + time) * cos(vUv.y * 10.0 + time);
            vec3 color = mix(color1, color2, mixFactor * 0.5 + 0.5);
            float alpha = opacity * (1.0 - length(vUv - 0.5) * 2.0);
            alpha *= 1.0 + vElevation * 0.01;
            gl_FragColor = vec4(color, max(alpha, 0.0));
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      const nebula = new THREE.Mesh(geometry, material);
      nebula.position.z = -1050;
      scene.add(nebula);
      current.nebula = nebula;
    };

    const createRidges = () => {
      const scene = current.scene!;
      const layers = [
        { distance: -50, height: 55, color: 0x11141c, opacity: 1 },
        { distance: -100, height: 75, color: 0x161b26, opacity: 0.85 },
        { distance: -150, height: 95, color: 0x1a2740, opacity: 0.6 },
        { distance: -200, height: 115, color: 0x1f3358, opacity: 0.4 },
      ];

      layers.forEach((layer, index) => {
        const points: THREE.Vector2[] = [];
        const segments = 50;
        for (let i = 0; i <= segments; i++) {
          const x = (i / segments - 0.5) * 1000;
          const y =
            Math.sin(i * 0.1) * layer.height +
            Math.sin(i * 0.05) * layer.height * 0.5 +
            Math.random() * layer.height * 0.2 -
            100;
          points.push(new THREE.Vector2(x, y));
        }
        points.push(new THREE.Vector2(5000, -300));
        points.push(new THREE.Vector2(-5000, -300));

        const shape = new THREE.Shape(points);
        const geometry = new THREE.ShapeGeometry(shape);
        const material = new THREE.MeshBasicMaterial({
          color: layer.color,
          transparent: true,
          opacity: layer.opacity,
          side: THREE.DoubleSide,
        });

        const mountain = new THREE.Mesh(geometry, material) as unknown as Mountain;
        mountain.position.z = layer.distance;
        mountain.position.y = layer.distance;
        mountain.userData = { baseZ: layer.distance, index };
        scene.add(mountain);
        current.mountains.push(mountain);
      });
    };

    const createAtmosphere = () => {
      const scene = current.scene!;
      const geometry = new THREE.SphereGeometry(600, 32, 32);
      const material = new THREE.ShaderMaterial({
        uniforms: { time: { value: 0 } },
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          uniform float time;
          void main() {
            float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
            vec3 atmosphere = vec3(0.18, 0.42, 1.0) * intensity;
            float pulse = sin(time * 1.4) * 0.1 + 0.9;
            atmosphere *= pulse;
            gl_FragColor = vec4(atmosphere, intensity * 0.22);
          }
        `,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
      });
      scene.add(new THREE.Mesh(geometry, material));
    };

    const animate = () => {
      if (disposed) return;
      current.animationId = requestAnimationFrame(animate);
      const time = Date.now() * 0.001;

      current.stars.forEach((starField) => {
        const mat = starField.material as THREE.ShaderMaterial;
        if (mat.uniforms) mat.uniforms.time.value = time;
      });

      if (current.nebula) {
        const mat = current.nebula.material as THREE.ShaderMaterial;
        if (mat.uniforms) mat.uniforms.time.value = time * 0.5;
      }

      if (current.camera) {
        const smoothing = 0.05;
        smoothCameraPos.current.x += (current.targetCameraX - smoothCameraPos.current.x) * smoothing;
        smoothCameraPos.current.y += (current.targetCameraY - smoothCameraPos.current.y) * smoothing;
        smoothCameraPos.current.z += (current.targetCameraZ - smoothCameraPos.current.z) * smoothing;

        const floatX = Math.sin(time * 0.1) * 2;
        const floatY = Math.cos(time * 0.15) * 1;

        current.camera.position.x = smoothCameraPos.current.x + floatX;
        current.camera.position.y = smoothCameraPos.current.y + floatY;
        current.camera.position.z = smoothCameraPos.current.z;
        current.camera.lookAt(0, 10, -600);
      }

      current.mountains.forEach((mountain, i) => {
        const parallax = 1 + i * 0.5;
        mountain.position.x = Math.sin(time * 0.1) * 2 * parallax;
      });

      current.composer?.render();
    };

    const init = () => {
      current.scene = new THREE.Scene();
      current.scene.fog = new THREE.FogExp2(0x07070a, 0.00025);

      current.camera = new THREE.PerspectiveCamera(
        70,
        window.innerWidth / window.innerHeight,
        0.1,
        2000
      );
      current.camera.position.set(0, 20, 100);

      current.renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current!,
        antialias: true,
        alpha: true,
      });
      current.renderer.setSize(window.innerWidth, window.innerHeight);
      current.renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
      current.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      current.renderer.toneMappingExposure = 0.5;

      current.composer = new EffectComposer(current.renderer);
      current.composer.addPass(new RenderPass(current.scene, current.camera));

      if (!isMobile) {
        const bloom = new UnrealBloomPass(
          new THREE.Vector2(window.innerWidth, window.innerHeight),
          0.55,
          0.4,
          0.86
        );
        current.composer.addPass(bloom);
      }

      createStarField();
      createNebula();
      createRidges();
      createAtmosphere();

      current.targetCameraX = 0;
      current.targetCameraY = 20;
      current.targetCameraZ = 100;

      animate();
      setIsReady(true);
    };

    try {
      init();
    } catch {
      // WebGL unavailable — hide the canvas, rest of the hero still works
      if (canvasRef.current) canvasRef.current.style.display = "none";
    }

    const handleResize = () => {
      if (current.camera && current.renderer && current.composer) {
        current.camera.aspect = window.innerWidth / window.innerHeight;
        current.camera.updateProjectionMatrix();
        current.renderer.setSize(window.innerWidth, window.innerHeight);
        current.composer.setSize(window.innerWidth, window.innerHeight);
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      disposed = true;
      if (current.animationId) cancelAnimationFrame(current.animationId);
      window.removeEventListener("resize", handleResize);

      current.stars.forEach((s) => {
        s.geometry.dispose();
        (s.material as THREE.Material).dispose();
      });
      current.mountains.forEach((m) => {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      });
      if (current.nebula) {
        current.nebula.geometry.dispose();
        (current.nebula.material as THREE.Material).dispose();
      }
      current.renderer?.dispose();
      current.stars = [];
      current.mountains = [];
      current.nebula = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Entrance animation
  useEffect(() => {
    if (!isReady) return;

    gsap.set(
      [menuRef.current, titleRef.current, subtitleRef.current, scrollProgressRef.current, actionsRef.current],
      { visibility: "visible" }
    );

    const tl = gsap.timeline();

    if (menuRef.current) {
      tl.from(menuRef.current, { x: -60, opacity: 0, duration: 1, ease: "power3.out" });
    }
    if (titleRef.current) {
      const chars = titleRef.current.querySelectorAll(".title-char");
      tl.from(
        chars,
        { y: 140, opacity: 0, duration: 1.3, stagger: 0.04, ease: "power4.out" },
        "-=0.6"
      );
    }
    if (subtitleRef.current) {
      const lines = subtitleRef.current.querySelectorAll(".subtitle-line");
      tl.from(lines, { y: 30, opacity: 0, duration: 0.9, stagger: 0.15, ease: "power3.out" }, "-=0.7");
    }
    if (actionsRef.current) {
      tl.from(actionsRef.current, { y: 24, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.5");
    }
    if (scrollProgressRef.current) {
      tl.from(scrollProgressRef.current, { opacity: 0, y: 30, duration: 0.8, ease: "power2.out" }, "-=0.4");
    }

    return () => {
      tl.kill();
    };
  }, [isReady]);

  // Scroll-driven camera + mouse parallax
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(documentHeight - windowHeight, 1);
      const progress = Math.min(scrollY / maxScroll, 1);
      setScrollProgress(progress);

      const current = refs.current;
      const heroProgress = Math.min(scrollY / windowHeight, 1);

      current.targetCameraX = 0;
      current.targetCameraY = 20 + heroProgress * 12;
      current.targetCameraZ = 100 - heroProgress * 55;

      current.mountains.forEach((mountain, i) => {
        const speed = 1 + i * 0.4;
        mountain.position.y = mountain.userData.baseZ - heroProgress * 30 * speed;
      });
      if (current.nebula) {
        current.nebula.position.z = -1050 + heroProgress * 250;
      }
    };

    const handleMouse = (e: MouseEvent) => {
      if (reducedMotion) return;
      const current = refs.current;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      current.targetCameraX = nx * 12;
      current.targetCameraY = 20 - ny * 8;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    if (!reducedMotion) window.addEventListener("mousemove", handleMouse);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, [reducedMotion]);

  const splitTitle = (text: string) =>
    text.split("").map((char, i) => (
      <span key={i} className="title-char inline-block">
        {char === " " ? "\u00A0" : char}
      </span>
    ));

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-void"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_32%,rgba(7,7,10,0)_0%,#07070a_92%)]" />

      {/* Side identifier */}
      <div
        ref={menuRef}
        className="invisible absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 md:flex"
        style={{ visibility: "hidden" }}
      >
        <div className="flex flex-col gap-1.5">
          <span className="h-px w-5 bg-chrome-2" />
          <span className="h-px w-5 bg-chrome-2" />
          <span className="h-px w-5 bg-chrome-2" />
        </div>
        <div
          className="font-display text-[11px] tracking-[0.3em] text-dim"
          style={{ writingMode: "vertical-rl" }}
        >
          STUDIO
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pt-28 text-center">
        <img src={logo} alt="JawyXDevs" className="mb-6 h-16 w-16 rounded-full object-cover" />
        <div className="mb-6 flex items-center gap-3 font-display text-xs uppercase tracking-[0.22em] text-blue-2">
          <span className="h-px w-6 bg-blue" />
          Elite Web Engineering Studio
          <span className="h-px w-6 bg-blue" />
        </div>

        <h1
          ref={titleRef}
          className="font-display text-[clamp(34px,7vw,90px)] font-semibold uppercase leading-[1.02] text-chrome-1"
        >
          {splitTitle("JAWYXDEVS")}
        </h1>

        <div ref={subtitleRef} className="mt-8 max-w-xl" style={{ visibility: "hidden" }}>
          <p className="subtitle-line font-display text-lg uppercase tracking-wide text-chrome-2 sm:text-2xl">
            Crafting high-performance digital experiences
          </p>
          <p className="subtitle-line mt-1 text-sm text-dim sm:text-base">
            that scale brands worldwide.
          </p>
        </div>

        <div
          ref={actionsRef}
          className="mt-11 flex flex-wrap items-center justify-center gap-4"
          style={{ visibility: "hidden" }}
        >
          <a
            href="#work"
            className="rounded-sm bg-white px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.08em] text-void transition hover:-translate-y-0.5 hover:bg-blue hover:text-white"
          >
            View Our Work
          </a>
          <a
            href="#contact"
            className="rounded-sm border border-line px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.08em] text-chrome-1 transition hover:-translate-y-0.5 hover:border-blue-2 hover:text-blue-2"
          >
            Start a Project
          </a>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div
        ref={scrollProgressRef}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
        style={{ visibility: "hidden" }}
      >
        <span className="font-display text-[10px] uppercase tracking-[0.25em] text-dim">Scroll</span>
        <div className="h-9 w-px overflow-hidden bg-line">
          <div
            className="w-px bg-blue-2 transition-[height] duration-150"
            style={{ height: `${scrollProgress * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
