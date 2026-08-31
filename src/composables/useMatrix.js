import { onMounted, onUnmounted, watch } from 'vue';

export function useMatrix(canvasRef, props) {
  let animationFrameId = null;
  let ctx = null;

  const chars = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ01234567890101<>/{}[];:=+*#@!$%&';

  let width = 0;
  let height = 0;
  let columns = 0;
  const fontSize = 16;
  let drops = [];

  const initCanvas = () => {
    const canvas = canvasRef.value;
    if (!canvas) return;

    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    ctx = canvas.getContext('2d');

    columns = Math.floor(width / fontSize);
    drops = [];

    const maxRows = Math.floor(height / fontSize);
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.floor(Math.random() * maxRows);
    }

    ctx.fillStyle = '#050805';
    ctx.fillRect(0, 0, width, height);
  };

  let lastTime = 0;
  const fps = 25; // velocidade suave e cinemática
  const interval = 1000 / fps;

  const draw = (currentTime = 0) => {
    if (!ctx || !props.isActive) return;

    animationFrameId = requestAnimationFrame(draw);

    const delta = currentTime - lastTime;
    if (delta < interval) return;

    lastTime = currentTime - (delta % interval);

    ctx.fillStyle = 'rgba(5, 8, 5, 0.09)';
    ctx.fillRect(0, 0, width, height);

    ctx.font = `${fontSize}px "JetBrains Mono", "Fira Code", monospace`;

    for (let i = 0; i < drops.length; i++) {
      const text = chars.charAt(Math.floor(Math.random() * chars.length));
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      ctx.fillStyle = '#00e65c';
      ctx.shadowBlur = 0;
      ctx.fillText(text, x, y);

      if (y > height && Math.random() > 0.975) {
        drops[i] = 0;
      }

      drops[i]++;
    }
  };

  const handleResize = () => {
    initCanvas();
  };

  const handleVisibilityChange = () => {
    if (document.hidden || !props.isActive) {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    } else if (props.isActive) {
      draw();
    }
  };

  watch(() => props.isActive, (active) => {
    if (active) {
      initCanvas();
      draw();
    } else {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      if (ctx) {
        ctx.clearRect(0, 0, width, height);
      }
    }
  });

  onMounted(() => {
    initCanvas();
    if (props.isActive) {
      draw();
    }
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);
  });

  onUnmounted(() => {
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    window.removeEventListener('resize', handleResize);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  });

  return {
    initCanvas,
    draw
  };
}
