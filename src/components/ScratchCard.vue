<template>
  <div class="scratch-container">
  
    <div class="prize-layer">
      <slot></slot>
    </div>

  
    <canvas
      ref="canvasRef"
      class="scratch-canvas"
      @mousedown="startScratching"
      @mousemove="scratch"
      @mouseup="stopScratching"
      @mouseleave="stopScratching"
      @touchstart.prevent="startScratching"
      @touchmove.prevent="scratch"
      @touchend.prevent="stopScratching"
    ></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from "vue";
import { useGameStore } from "../store/gameStore";

const props = defineProps({
  active: { type: Boolean, default: false },
});

const store = useGameStore();
const canvasRef = ref(null);
let ctx = null;
let isDrawing = false;
let lastPos = null;

watch(
  () => props.active,
  async (val) => {
    await nextTick();
    const canvas = canvasRef.value;
    if (!canvas) return;

    resizeCanvas(canvas);
    ctx = canvas.getContext("2d");

    if (val) {
      drawYellowOverlay(canvas, ctx);
      store.updateScratch(0);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
);


onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;

  resizeCanvas(canvas);
  ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

const resizeCanvas = (canvas) => {
  const ratio = window.devicePixelRatio || 1;
  const w = canvas.offsetWidth;
  const h = canvas.offsetHeight;

  canvas.width = w * ratio;
  canvas.height = h * ratio;

  canvas.style.width = w + "px";
  canvas.style.height = h + "px";

  if (ctx) ctx.scale(ratio, ratio);
};


const drawYellowOverlay = (canvas, context) => {
  context.save();


  context.globalCompositeOperation = "source-over";
  context.fillStyle = "#ffd700";
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = "rgba(255,165,0,0.16)";
  const cellW = 110;
  const cellH = 90;

  for (let y = 20; y < canvas.height; y += cellH) {
    for (let x = 20; x < canvas.width; x += cellW) {
      context.beginPath();
      context.arc(x, y, 20, 0, Math.PI * 2);
      context.fill();
    }
  }


  context.fillStyle = "rgba(0,0,0,0.06)";
  context.font = "28px Arial";
  context.textAlign = "center";
  context.fillText(
    "SCRATCH HERE",
    canvas.width / 2,
    canvas.height / 2 - 10
  );

  context.restore();


  context.globalCompositeOperation = "destination-out";
  context.lineCap = "round";
  context.lineJoin = "round";
  context.lineWidth = 42;
};


const getPos = (e) => {
  const rect = canvasRef.value.getBoundingClientRect();
  const t = e.touches?.[0];

  return {
    x: (t ? t.clientX : e.clientX) - rect.left,
    y: (t ? t.clientY : e.clientY) - rect.top,
  };
};

const startScratching = (e) => {
  if (!props.active) return;
  isDrawing = true;

  lastPos = getPos(e);
  drawDot(lastPos.x, lastPos.y);
  updateProgress();
};

const scratch = (e) => {
  if (!isDrawing || !props.active) return;

  const pos = getPos(e);
  drawLine(lastPos, pos);
  lastPos = pos;

  updateProgress();
};

const stopScratching = () => {
  isDrawing = false;
  lastPos = null;
};


const drawDot = (x, y) => {
  ctx.beginPath();
  ctx.arc(x, y, 28, 0, Math.PI * 2);
  ctx.fill();
};

const drawLine = (from, to) => {
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
};


const updateProgress = () => {
  const canvas = canvasRef.value;
  if (!canvas || !ctx) return;

  const w = canvas.width;
  const h = canvas.height;

  try {
    const data = ctx.getImageData(0, 0, w, h).data;

    let cleared = 0;

  
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] === 0) cleared++;
    }

    const percent = Math.round((cleared / (w * h)) * 100);
    store.updateScratch(percent);
  } catch {
    store.updateScratch(Math.min(100, store.scratchProgress + 1));
  }
};
</script>

<style scoped>
.scratch-container {
  position: relative;
  width: 100%;
  height: 100%;
}


.prize-layer {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}


.scratch-canvas {
  position: absolute;
  inset: 0;
  width: 100% !important;
  height: 100% !important;
  z-index: 2;
  border-radius: 12px;
  touch-action: none;
  cursor: pointer;   
}

</style>
