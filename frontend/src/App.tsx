// ESTE CODIGO  ORIGINAL FUNCIONA BIEN
// // frontend/src/App.tsx

// import { Link } from 'react-router-dom';

// function App() {
//   return (
//     <div>
//       <h1>Event Manager App</h1>
//       <nav>
//         <Link to="/login">Iniciar Sesión</Link> |{' '}
//         <Link to="/register">Registrarse</Link> |{' '}
//         <Link to="/events">Ver Eventos</Link> |{' '}
//         <Link to="/manage-events">Gestionar Eventos</Link> |{' '}
//         <Link to="/my-reservations">Mis Reservas</Link> {/* Nuevo enlace */}
//       </nav>
//     </div>
//   );
// }

// export default App;
///-------------------------------------------------
///-------------------------------------------------
///-------------------------------------------------

import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import '../src/styles/Main.css';

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<HTMLCanvasElement>(null);
  const appContentRef = useRef<HTMLDivElement>(null);
  const shakeTimerRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    const fontSize = 16;
    const columns = Math.floor(width / fontSize);

    // Lluvia fina
    const drops: { y: number; speed: number }[][] = Array.from({ length: columns }, () =>
      Array.from({ length: 5 }, () => ({ y: Math.random() * height / fontSize, speed: Math.random() * 1 + 0.5 }))
    );

    // Bloques grandes
    const blocks: { x: number; y: number; length: number; speed: number }[] = [];
    const createBlock = () => {
      blocks.push({
        x: Math.floor(Math.random() * columns) * fontSize,
        y: -Math.random() * 200,
        length: Math.floor(Math.random() * 20) + 10,
        speed: Math.random() * 2 + 1
      });
    };
    for (let i = 0; i < 5; i++) createBlock();

    // Rayos pequeños
    type Lightning = { x: number; y: number; length: number; active: boolean; timer: number };
    const lightnings: Lightning[] = [];
    const createLightning = () => {
      lightnings.push({
        x: Math.random() * width,
        y: 0,
        length: Math.random() * 200 + 100,
        active: true,
        timer: Math.random() * 10 + 5
      });
    };

    // Rayos grandes tipo ⚡️
    type BigLightning = { x1: number; y1: number; timer: number; active: boolean };
    const bigLightnings: BigLightning[] = [];
    const createBigLightning = () => {
      bigLightnings.push({
        x1: Math.random() * width,
        y1: 0,
        timer: 3,
        active: true
      });
    };

    const drawMatrix = () => {
      ctx.fillStyle = 'rgba(0,0,0,0.15)';
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px monospace`;

      // Lluvia fina
      for (let i = 0; i < drops.length; i++) {
        for (let j = 0; j < drops[i].length; j++) {
          const drop = drops[i][j];
          const text = Math.random() > 0.5 ? '01' : '10';
          const brightness = Math.random();
          ctx.fillStyle = brightness > 0.975 ? '#fff' : `rgba(0,255,0,${0.3 + Math.random() * 0.7})`;
          ctx.fillText(text, i * fontSize, drop.y * fontSize);
          drop.y += drop.speed;
          if (drop.y * fontSize > height && Math.random() > 0.95) {
            drop.y = 0;
            drop.speed = Math.random() * 1 + 0.5;
          }
        }
      }

      // Bloques grandes
      blocks.forEach(block => {
        for (let k = 0; k < block.length; k++) {
          const text = Math.random() > 0.5 ? '01' : '10';
          const brightness = Math.random();
          ctx.fillStyle = brightness > 0.975 ? '#fff' : `rgba(0,255,0,${0.5 + Math.random() * 0.5})`;
          ctx.fillText(text, block.x, (block.y + k) * fontSize);
        }
        block.y += block.speed;
        if (block.y * fontSize > height) {
          block.y = -block.length;
          block.x = Math.floor(Math.random() * columns) * fontSize;
          block.speed = Math.random() * 2 + 1;
          block.length = Math.floor(Math.random() * 20) + 10;
        }
      });

      if (Math.random() > 0.995 && blocks.length < 15) createBlock();

      // Rayos pequeños
      if (Math.random() > 0.98 && lightnings.length < 5) createLightning();
      lightnings.forEach((l, index) => {
        if (!l.active) return;
        ctx.strokeStyle = 'rgba(255,255,255,0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(l.x, l.y);
        const segments = Math.floor(l.length / 5);
        let curX = l.x;
        let curY = l.y;
        for (let i = 0; i < segments; i++) {
          curX += (Math.random() - 0.5) * 20;
          curY += 5;
          ctx.lineTo(curX, curY);
        }
        ctx.stroke();
        l.timer -= 0.5;
        if (l.timer <= 0) lightnings.splice(index, 1);
      });

      // Rayos grandes curvos
      if (Math.random() > 0.995 && bigLightnings.length < 3) createBigLightning();
      bigLightnings.forEach((b, index) => {
        if (!b.active) return;

        ctx.fillStyle = `rgba(255,255,255,${b.timer / 3})`;
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = 'rgba(255,255,255,1)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(b.x1, b.y1);

        let curX = b.x1;
        let curY = b.y1;
        const segments = 25;
        for (let i = 0; i < segments; i++) {
          curX += (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 40);
          curY += height / segments;
          ctx.lineTo(curX, curY);

          if (Math.random() > 0.85) {
            ctx.moveTo(curX, curY);
            ctx.lineTo(curX + (Math.random() > 0.5 ? 1 : -1) * Math.random() * 60, curY + Math.random() * 100);
            ctx.moveTo(curX, curY);
          }
        }
        ctx.stroke();
        b.timer -= 0.2;
        if (b.timer <= 0) bigLightnings.splice(index, 1);
      });

      // Rayos destructivos con fragmentación
      if (Math.random() > 0.995 && appContentRef.current) {
        shakeTimerRef.current = 15;

        // Fragmentar hijos del contenido
        const children = Array.from(appContentRef.current.children);
        children.forEach(child => {
          const span = document.createElement('span');
          span.innerHTML = child.innerHTML;
          span.className = 'fragmented';
          span.style.setProperty('--randX', (Math.random() - 0.5).toString());
          span.style.setProperty('--randY', (Math.random() - 0.5).toString());
          span.style.setProperty('--randR', Math.random().toString());
          child.innerHTML = '';
          child.appendChild(span);
        });

        const numRays = Math.floor(Math.random() * 3 + 2);
        for (let r = 0; r < numRays; r++) {
          const xStart = Math.random() * width;
          const xEnd = Math.random() * width;
          ctx.strokeStyle = 'rgba(255,255,255,1)';
          ctx.lineWidth = 12;
          ctx.beginPath();
          ctx.moveTo(xStart, 0);
          ctx.lineTo(xEnd, height);
          ctx.stroke();

          ctx.fillStyle = 'rgba(255,255,255,0.2)';
          ctx.fillRect(0, 0, width, height);
        }
      }

      // Temblor
      if (shakeTimerRef.current > 0 && appContentRef.current) {
        const dx = (Math.random() - 0.5) * 30;
        const dy = (Math.random() - 0.5) * 30;
        appContentRef.current.style.transform = `translate(${dx}px, ${dy}px)`;
        shakeTimerRef.current--;
      } else if (appContentRef.current) {
        appContentRef.current.style.transform = 'translate(0,0)';
      }

      requestAnimationFrame(drawMatrix);
    };

    drawMatrix();

    // Partículas verdes flotantes
    const particlesCanvas = particlesRef.current;
    if (!particlesCanvas) return;
    const pCtx = particlesCanvas.getContext('2d');
    if (!pCtx) return;

    let pWidth = particlesCanvas.width = width;
    let pHeight = particlesCanvas.height = height;
    const numParticles = 250;
    const particles = Array.from({ length: numParticles }, () => ({
      x: Math.random() * pWidth,
      y: Math.random() * pHeight,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 0.5 + 0.2
    }));

    const drawParticles = () => {
      pCtx.clearRect(0, 0, pWidth, pHeight);
      pCtx.fillStyle = '#0F0';
      particles.forEach(p => {
        pCtx.globalAlpha = 0.3;
        pCtx.beginPath();
        pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        pCtx.fill();
        p.y += p.speed;
        if (p.y > pHeight) p.y = 0;
      });
      requestAnimationFrame(drawParticles);
    };

    drawParticles();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      pWidth = particlesCanvas.width = width;
      pHeight = particlesCanvas.height = height;
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="matrixContainer">
      <canvas ref={particlesRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: 0 }} />
      <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: 0 }} />
      <div className="appContent" ref={appContentRef}>
        <h1 className="title">Veamos la cara de Anonymous por mientras jaja :xD! </h1>
        <nav className="navLinks">
          <Link to="/login">Iniciar Sesión</Link> |{' '}
          <Link to="/register">Registrarse</Link> |{' '}
          <Link to="/events">Ver Eventos</Link> |{' '}
          <Link to="/manage-events">Gestionar Eventos</Link> |{' '}
          <Link to="/my-reservations">Mis Reservas</Link>
        </nav>
      </div>
    </div>
  );
}

export default App;