
import React, { useEffect, useRef } from 'react';

interface PortfolioFieldProps {
  isDark: boolean;
}

const PortfolioField: React.FC<PortfolioFieldProps> = ({ isDark }) => {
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
      uniform float u_is_dark;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        
        float warp = 0.5 + u_scroll_velocity * 0.02;
        float angle = atan(uv.y, uv.x);
        float dist = length(uv);
        
        vec3 finalColor = u_is_dark > 0.5 ? vec3(0.0) : vec3(1.0);
        
        for(float i = 1.0; i < 4.0; i++) {
            float t = u_time * (0.05 + i * 0.03) + dist * (1.0 + u_scroll_velocity * 0.03);
            vec2 p = vec2(cos(angle), sin(angle)) * (1.0 / (fract(dist + t * 0.15) + 0.01));
            
            float h = hash(floor(p * 8.0 * i));
            if(h > 0.993) {
                float star = smoothstep(0.12, 0.0, length(fract(p * 8.0 * i) - 0.5));
                
                vec3 col;
                if(u_is_dark > 0.5) {
                   col = (i < 2.5) ? vec3(0.0, 0.94, 1.0) : vec3(0.44, 0.0, 1.0);
                } else {
                   col = (i < 2.5) ? vec3(0.0, 0.5, 0.7) : vec3(0.3, 0.0, 0.6);
                }
                
                float intensity = star * (1.0 - fract(dist + t * 0.15)) * warp;
                if (u_is_dark > 0.5) {
                  finalColor += col * intensity;
                } else {
                  finalColor = mix(finalColor, col, intensity * 0.3);
                }
            }
        }

        // Vignette
        float vignette = smoothstep(1.8, 0.5, dist);
        if(u_is_dark > 0.5) {
          gl_FragColor = vec4(finalColor * vignette, 1.0);
        } else {
          gl_FragColor = vec4(mix(vec3(1.0), finalColor, vignette), 1.0);
        }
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
    const velUniform = gl.getUniformLocation(program, "u_scroll_velocity");
    const darkUniform = gl.getUniformLocation(program, "u_is_dark");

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
      velocity = velocity * 0.95 + diff * 0.05;
      lastScroll = currentScroll;

      gl.uniform1f(timeUniform, time * 0.001);
      gl.uniform2f(resUniform, canvas.width, canvas.height);
      gl.uniform1f(velUniform, velocity);
      gl.uniform1f(darkUniform, isDark ? 1.0 : 0.0);
      
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      frameId = requestAnimationFrame(render);
    };

    requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frameId);
    };
  }, [isDark]);

  return (
    <div className="fixed inset-0 -z-10 bg-white dark:bg-[#020202] transition-colors duration-1000">
      <canvas ref={canvasRef} className="w-full h-full opacity-30 dark:opacity-40" />
    </div>
  );
};

export default PortfolioField;
