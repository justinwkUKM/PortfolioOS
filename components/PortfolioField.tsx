
import React, { useEffect, useRef } from 'react';

interface PortfolioFieldProps {
  isDark: boolean;
}

const PortfolioField: React.FC<PortfolioFieldProps> = ({ isDark }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const glRef = useRef<WebGLRenderingContext | null>(null);
  const programRef = useRef<WebGLProgram | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -((e.clientY / window.innerHeight) * 2 - 1)
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
    if (!gl) return;
    glRef.current = gl;

    const vertexSource = `
      attribute vec2 a_home;
      uniform vec2 u_mouse;
      uniform float u_time;
      uniform vec2 u_resolution;
      varying float v_influence;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec2 home = a_home;
        float h = hash(home);
        float aspect = u_resolution.x / u_resolution.y;
        
        vec2 mouseAdjusted = u_mouse * vec2(aspect, 1.0);
        vec2 homeAdjusted = home * vec2(aspect, 1.0);

        float dist = distance(homeAdjusted, mouseAdjusted);
        
        float radius = 0.6;
        float influence = smoothstep(radius, 0.0, dist);
        v_influence = influence;

        // 1. Idle Float
        float idleSpeed = 0.15 + h * 0.1;
        float idleAmp = 0.003;
        vec2 idleOffset = vec2(
          sin(u_time * idleSpeed + h * 10.0),
          cos(u_time * idleSpeed * 0.9 + h * 10.0)
        ) * idleAmp;

        // 2. Interactive Float
        float activeSpeed = 0.8 + h * 1.2; 
        float activeAmp = 0.02 * influence;
        vec2 activeFloat = vec2(
          sin(u_time * activeSpeed + h * 100.0),
          cos(u_time * activeSpeed * 1.1 + h * 100.0)
        ) * activeAmp;

        // 3. Antigravity Pull
        vec2 dir = normalize(mouseAdjusted - homeAdjusted);
        vec2 pull = dir * influence * 0.1;
        
        vec2 finalPos = home + idleOffset + activeFloat + (pull / vec2(aspect, 1.0));
        
        gl_Position = vec4(finalPos, 0.0, 1.0);
        gl_PointSize = (1.5 + influence * 3.5) * (u_resolution.y / 1080.0);
      }
    `;

    const fragmentSource = `
      precision highp float;
      varying float v_influence;
      uniform float u_is_dark;

      void main() {
        float d = distance(gl_PointCoord, vec2(0.5));
        if (d > 0.5) discard;

        vec3 dotColor;
        float baseAlpha;

        if (u_is_dark > 0.5) {
          // DARK MODE SETTINGS
          // Base color is slightly brighter to make dots "prominent"
          vec3 baseColor = vec3(0.04, 0.12, 0.15); 
          vec3 activeColor = vec3(0.0, 0.7, 0.9); 
          dotColor = mix(baseColor, activeColor, pow(v_influence, 1.5));
          baseAlpha = 0.22; // Increased from 0.1
        } else {
          // LIGHT MODE SETTINGS
          // Darker base color for high contrast against white
          vec3 baseColor = vec3(0.2, 0.25, 0.3); 
          vec3 activeColor = vec3(0.0, 0.4, 0.5); 
          dotColor = mix(baseColor, activeColor, v_influence);
          baseAlpha = 0.15; // Increased from 0.08
        }

        // Final Opacity Management
        // v_influence * 0.45 controls the strength of the "levitating" dots near cursor
        float alpha = smoothstep(0.5, 0.3, d) * (baseAlpha + v_influence * 0.45);
        gl_FragColor = vec4(dotColor, alpha);
      }
    `;

    const createShader = (gl: WebGLRenderingContext, type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const program = gl.createProgram();
    if (!program) return;
    const vShader = createShader(gl, gl.VERTEX_SHADER, vertexSource);
    const fShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
    if (!vShader || !fShader) return;

    gl.attachShader(program, vShader);
    gl.attachShader(program, fShader);
    gl.linkProgram(program);
    gl.useProgram(program);
    programRef.current = program;

    const cols = 90;
    const rows = 65;
    const vertices = new Float32Array(cols * rows * 2);
    let idx = 0;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        vertices[idx++] = (i / (cols - 1)) * 2 - 1;
        vertices[idx++] = (j / (rows - 1)) * 2 - 1;
      }
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const posAttrib = gl.getAttribLocation(program, "a_home");
    gl.enableVertexAttribArray(posAttrib);
    gl.vertexAttribPointer(posAttrib, 2, gl.FLOAT, false, 0, 0);

    const mouseUniform = gl.getUniformLocation(program, "u_mouse");
    const resUniform = gl.getUniformLocation(program, "u_resolution");
    const darkUniform = gl.getUniformLocation(program, "u_is_dark");
    const timeUniform = gl.getUniformLocation(program, "u_time");

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    window.addEventListener('resize', resize);
    resize();

    let frameId: number;
    const render = (time: number) => {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(program);
      gl.uniform2f(mouseUniform, mouseRef.current.x, mouseRef.current.y);
      gl.uniform2f(resUniform, canvas.width, canvas.height);
      gl.uniform1f(darkUniform, isDark ? 1.0 : 0.0);
      gl.uniform1f(timeUniform, time * 0.001);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      gl.drawArrays(gl.POINTS, 0, cols * rows);
      frameId = requestAnimationFrame(render);
    };

    requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frameId);
    };
  }, [isDark]);

  return (
    <div className={`fixed inset-0 z-0 pointer-events-none transition-colors duration-1000 ${isDark ? 'bg-black' : 'bg-white'}`}>
      <canvas 
        ref={canvasRef} 
        className="w-full h-full block" 
        style={{ touchAction: 'none' }}
      />
    </div>
  );
};

export default PortfolioField;
