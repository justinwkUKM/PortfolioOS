import React, { useEffect, useRef } from 'react';

const PortfolioField: React.FC = () => {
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
      uniform float u_scroll_velocity;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        
        // Base Warp Logic
        float warp = 0.5 + u_scroll_velocity * 0.02;
        float angle = atan(uv.y, uv.x);
        float dist = length(uv);
        
        // Starfield parameters
        float s = 0.0;
        vec3 finalColor = vec3(0.0);
        
        for(float i = 1.0; i < 4.0; i++) {
            float t = u_time * (0.1 + i * 0.05) + dist * (2.0 + u_scroll_velocity * 0.05);
            vec2 p = vec2(cos(angle), sin(angle)) * (1.0 / (fract(dist + t * 0.2) + 0.01));
            
            float h = hash(floor(p * 10.0 * i));
            if(h > 0.995) {
                float star = smoothstep(0.1, 0.0, length(fract(p * 10.0 * i) - 0.5));
                // Add streak effect based on scroll velocity
                float streak = smoothstep(0.8, 1.0, 1.0 - length(uv) * 0.1);
                
                vec3 col = (i < 2.5) ? vec3(0.0, 0.94, 1.0) : vec3(0.44, 0.0, 1.0);
                finalColor += col * star * (1.0 - fract(dist + t * 0.2)) * warp;
            }
        }

        // Vignette
        finalColor *= smoothstep(1.5, 0.5, dist);

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const createShader = (gl: WebGLRenderingContext, type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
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
    const velUniform = gl.getUniformLocation(program, "u_scroll_velocity");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    window.addEventListener('resize', resize);
    resize();

    let lastScroll = window.scrollY;
    let velocity = 0;
    let frameId: number;

    const render = (time: number) => {
      const currentScroll = window.scrollY;
      const diff = Math.abs(currentScroll - lastScroll);
      velocity = velocity * 0.95 + diff * 0.05; // Smoothing
      lastScroll = currentScroll;

      gl.uniform1f(timeUniform, time * 0.001);
      gl.uniform2f(resUniform, canvas.width, canvas.height);
      gl.uniform1f(velUniform, velocity);
      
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
    <div className="fixed inset-0 -z-10 bg-[#020202]">
      <canvas ref={canvasRef} className="w-full h-full opacity-40" />
    </div>
  );
};

export default PortfolioField;