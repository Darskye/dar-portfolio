import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

const fragmentShader = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uActive;
uniform vec2 uMouse;
uniform vec2 uResolution;
uniform vec2 uFlow;
uniform sampler2D uText;
uniform vec3 uBalls[12];

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(27.1, 61.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amp * noise(p);
    p *= 2.0;
    amp *= 0.5;
  }
  return value;
}

float metaballs(vec2 p) {
  float field = 0.0;
  for (int i = 0; i < 12; i++) {
    vec3 b = uBalls[i];
    vec2 d = p - b.xy;
    float dist2 = dot(d, d) + 0.0008;
    field += (b.z * b.z) / dist2;
  }
  vec2 md = p - uMouse;
  float md2 = dot(md, md) + 0.001;
  field += (0.025 / md2) * uActive;
  return field;
}

void main() {
  vec2 uv = vUv;
  vec2 textUv = vec2(uv.x, 1.0 - uv.y);

  float field = metaballs(uv);
  float cursorDist = distance(uv, uMouse);
  float cursorInfluence = smoothstep(0.32, 0.0, cursorDist) * uActive;
  float motion = clamp(length(uFlow) * 22.0, 0.0, 1.0);

  vec2 flow = uFlow * 2.0;
  float n1 = fbm(uv * 0.9 + flow * 1.1 + uTime * 0.025);
  float n2 = fbm(uv * 0.9 + vec2(1.1, 0.7) - flow * 1.1 - uTime * 0.025);
  float wobble = (0.04 + motion * 0.07);
  vec2 warp = (vec2(n1, n2) - 0.5) * wobble * cursorInfluence;
  float bounce = sin(uTime * 1.8 + uv.x * 3.0) * (0.004 + motion * 0.008);
  vec2 warpedUv = textUv + warp + vec2(0.0, bounce * cursorInfluence);

  float textMaskRaw = texture2D(uText, warpedUv).r;
  float textMask = smoothstep(0.2, 0.9, textMaskRaw);
  vec2 texel = 1.0 / uResolution;
  float blur = 0.0;
  blur += texture2D(uText, warpedUv + texel * vec2(2.0, 0.0)).r;
  blur += texture2D(uText, warpedUv + texel * vec2(-2.0, 0.0)).r;
  blur += texture2D(uText, warpedUv + texel * vec2(0.0, 2.0)).r;
  blur += texture2D(uText, warpedUv + texel * vec2(0.0, -2.0)).r;
  blur += texture2D(uText, warpedUv + texel * vec2(3.8, 3.8)).r;
  blur += texture2D(uText, warpedUv + texel * vec2(-3.8, 3.8)).r;
  blur += texture2D(uText, warpedUv + texel * vec2(3.8, -3.8)).r;
  blur += texture2D(uText, warpedUv + texel * vec2(-3.8, -3.8)).r;
  blur /= 8.0;
  float glowMask = smoothstep(0.0, 0.65, blur);

  float glow = smoothstep(0.65, 1.45, field);
  float edge = smoothstep(0.85, 1.4, field);
  float n = hash(uv * 30.0 + uTime * 0.03);

  vec3 base = mix(vec3(0.14, 0.82, 0.72), vec3(0.28, 0.84, 0.98), uv.x + 0.08);
  float localGlow = glow * cursorInfluence;
  float localEdge = edge * cursorInfluence;
  float halo = glowMask * cursorInfluence * 0.7;
  float highlight = cursorInfluence * clamp(textMask + glowMask * 0.8, 0.0, 1.0);

  vec3 color = base + n * 0.035;
  color += halo;
  color += localGlow * 0.26;
  color = mix(color, vec3(0.78, 1.0, 0.95), localEdge * 0.6);
  color += highlight * vec3(0.52, 0.95, 0.9);

  float alpha = max(textMask, glowMask * cursorInfluence);
  gl_FragColor = vec4(color, alpha);
}
`;

const WebGLName = () => {
  const mountRef = useRef(null);
  const textBoundsRef = useRef({
    left: 0.2,
    right: 0.8,
    top: 0.7,
    bottom: 0.3,
    pad: 0.08,
  });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let width = mount.clientWidth;
    let height = mount.clientHeight;
    let rafId;
    let lastTime = 0;
    let internalTime = 0;
    let activeTarget = 0;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(3, window.devicePixelRatio || 1));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.pointerEvents = "none";
    renderer.domElement.style.mixBlendMode = "screen";
    renderer.domElement.style.background = "transparent";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const textCanvas = document.createElement("canvas");
    const textCtx = textCanvas.getContext("2d");
    const textTexture = new THREE.CanvasTexture(textCanvas);
    textTexture.minFilter = THREE.LinearFilter;
    textTexture.magFilter = THREE.LinearFilter;
    textTexture.wrapS = THREE.ClampToEdgeWrapping;
    textTexture.wrapT = THREE.ClampToEdgeWrapping;
    textTexture.flipY = false;
    textTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const balls = Array.from({ length: 12 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.16 + Math.random() * 0.08,
      vx: (Math.random() - 0.5) * 0.003,
      vy: (Math.random() - 0.5) * 0.003,
    }));
    const baseBalls = balls.map((ball) => ({
      x: ball.x,
      y: ball.y,
    }));
    const ballVectors = balls.map(
      (ball) => new THREE.Vector3(ball.x, ball.y, ball.r)
    );

    const mouse = new THREE.Vector2(0.5, 0.5);
    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const flow = new THREE.Vector2(0, 0);
    const targetFlow = new THREE.Vector2(0, 0);
    const prevMouse = new THREE.Vector2(0.5, 0.5);

    const uniforms = {
      uTime: { value: 0 },
      uActive: { value: 0 },
      uMouse: { value: mouse },
      uResolution: { value: new THREE.Vector2(width, height) },
      uFlow: { value: flow },
      uText: { value: textTexture },
      uBalls: { value: ballVectors },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const drawText = () => {
      const ratio = Math.min(3, (window.devicePixelRatio || 1) * 2);
      textCanvas.width = width * ratio;
      textCanvas.height = height * ratio;
      textCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
      textCtx.imageSmoothingEnabled = true;
      textCtx.imageSmoothingQuality = "high";
      textCtx.clearRect(0, 0, width, height);
      textCtx.fillStyle = "#ffffff";
      textCtx.textAlign = "center";
      textCtx.textBaseline = "middle";
      let fontSize = Math.max(56, width * 0.2);
      textCtx.font = `700 ${fontSize}px "Sora", "Space Grotesk", sans-serif`;
      while (
        textCtx.measureText("Darian Lalla").width > width * 0.9 &&
        fontSize > 46
      ) {
        fontSize -= 2;
        textCtx.font = `700 ${fontSize}px "Sora", "Space Grotesk", sans-serif`;
      }
      textCtx.fillText("Darian Lalla", width / 2, height / 2);
      textTexture.needsUpdate = true;

      const textWidth = textCtx.measureText("Darian Lalla").width;
      const halfW = textWidth / (2 * width);
      const halfH = fontSize / (2 * height);
      textBoundsRef.current = {
        left: 0.5 - halfW,
        right: 0.5 + halfW,
        top: 0.5 + halfH,
        bottom: 0.5 - halfH,
        pad: 0.1,
      };
    };

    const resize = () => {
      width = mount.clientWidth;
      height = mount.clientHeight;
      renderer.setSize(width, height);
      uniforms.uResolution.value.set(width, height);
      drawText();
    };

    const handlePointerMove = (event) => {
      const rect = mount.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = 1 - (event.clientY - rect.top) / rect.height;
      targetMouse.set(
        Math.min(1, Math.max(0, x)),
        Math.min(1, Math.max(0, y))
      );
      targetFlow.set(targetMouse.x - prevMouse.x, targetMouse.y - prevMouse.y);
      prevMouse.set(targetMouse.x, targetMouse.y);
      const bounds = textBoundsRef.current;
      const inBounds =
        x > bounds.left - bounds.pad &&
        x < bounds.right + bounds.pad &&
        y > bounds.bottom - bounds.pad &&
        y < bounds.top + bounds.pad;
      activeTarget = inBounds ? 1 : 0;
    };

    const handlePointerLeave = () => {
      targetMouse.set(0.5, 0.5);
      targetFlow.set(0, 0);
      prevMouse.set(0.5, 0.5);
      activeTarget = 0;
    };

    const animate = (time) => {
      const delta = time - lastTime;
      lastTime = time;
      uniforms.uActive.value = THREE.MathUtils.lerp(
        uniforms.uActive.value,
        activeTarget,
        0.08
      );
      const isActive = uniforms.uActive.value > 0.2;
      const flowMagnitude = Math.min(1, flow.length() * 4);
      if (isActive) {
        internalTime += delta * (0.4 + flowMagnitude * 0.9);
      }
      uniforms.uTime.value = internalTime * 0.001;
      mouse.lerp(targetMouse, 0.08);
      flow.lerp(targetFlow, 0.12);
      flow.multiplyScalar(isActive ? 0.92 : 0.85);
      targetFlow.multiplyScalar(0.9);

      balls.forEach((ball, index) => {
        if (isActive) {
          ball.x += ball.vx;
          ball.y += ball.vy;

          if (ball.x < -0.2 || ball.x > 1.2) ball.vx *= -1;
          if (ball.y < -0.2 || ball.y > 1.2) ball.vy *= -1;

          const dx = targetMouse.x - ball.x;
          const dy = targetMouse.y - ball.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 0.35) {
            ball.vx += (dx / (dist || 1)) * 0.002;
            ball.vy += (dy / (dist || 1)) * 0.002;
          }

          ball.vx *= 0.985;
          ball.vy *= 0.985;
        } else {
          const base = baseBalls[index];
          ball.x += (base.x - ball.x) * 0.02;
          ball.y += (base.y - ball.y) * 0.02;
          ball.vx *= 0.9;
          ball.vy *= 0.9;
        }

        ballVectors[index].set(ball.x, ball.y, ball.r);
      });

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    drawText();
    if (document.fonts?.ready) {
      document.fonts.ready.then(drawText);
    }
    window.addEventListener("resize", resize);
    mount.addEventListener("pointermove", handlePointerMove);
    mount.addEventListener("pointerleave", handlePointerLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      mount.removeEventListener("pointermove", handlePointerMove);
      mount.removeEventListener("pointerleave", handlePointerLeave);
      window.cancelAnimationFrame(rafId);
      geometry.dispose();
      material.dispose();
      textTexture.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="webgl-name relative left-1/2 w-screen min-h-[160px] h-[22vh] -translate-x-1/2 overflow-visible md:h-[28vh] lg:h-[34vh]"
    >
      <span className="sr-only">Darian Lalla</span>
    </div>
  );
};

export default WebGLName;
