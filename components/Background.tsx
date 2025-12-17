import React, { useEffect, useRef } from 'react';

const Background: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl');
    if (!gl) return;

    const vertexSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fragmentSource = `
      precision highp float;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform float u_scroll;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        
        // Transform for 3D perspective
        float z = 1.0 / (uv.y + 2.0);
        vec2 p = vec2(uv.x * z, z);
        
        // Animation
        p.y -= u_time * 0.15 + u_scroll * 0.002;
        p.x += sin(u_time * 0.1) * 0.1;

        // Grid parameters
        vec2 grid = fract(p * 15.0) - 0.5;
        float line = 0.01 / abs(grid.x) + 0.01 / abs(grid.y);
        
        // Terrain warping
        float n = noise(p * 4.0 + u_time * 0.05);
        float mask = smoothstep(0.1, 0.9, uv.y + 1.2);
        
        // Color palette - strict sterile cyan/dark
        vec3 color = vec3(0.004, 0.15, 0.2) * line * mask;
        color += vec3(0.0, 0.94, 1.0) * pow(line, 2.0) * 0.05 * mask;
        
        // Add subtle neural dots
        float dots = step(0.98, hash(floor(p * 30.0)));
        color += vec3(0.0, 0.5, 0.6) * dots * mask;

        gl_FragColor = vec4(color, 1.0);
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
    const vShader = createShader(gl, gl.VERTEX_SHADER, vertexSource);
    const fShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
    
    if (!vShader || !fShader || !program) return;
    gl.attachShader(program, vShader);
    gl.attachShader(program, fShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    const posAttrib = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(posAttrib);
    gl.vertexAttribPointer(posAttrib, 2, gl.FLOAT, false, 0, 0);

    const timeUniform = gl.getUniformLocation(program, "u_time");
    const resUniform = gl.getUniformLocation(program, "u_resolution");
    const scrollUniform = gl.getUniformLocation(program, "u_scroll");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    window.addEventListener('resize', resize);
    resize();

    let frameId: number;
    const render = (time: number) => {
      gl.uniform1f(timeUniform, time * 0.001);
      gl.uniform2f(resUniform, canvas.width, canvas.height);
      gl.uniform1f(scrollUniform, window.scrollY);
      
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      frameId = requestAnimationFrame(render);
    };

    requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 bg-[#010101]">
      <canvas ref={canvasRef} className="w-full h-full opacity-60" />
    </div>
  );
};

export default Background;