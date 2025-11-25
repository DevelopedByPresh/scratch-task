<template>
  <div class="modal-overlay" @click="closeModal">
    <div class="modal-box" @click.stop>

   
      <h2 class="title">CONGRATULATIONS!</h2>

          <p class="desc">You Won!</p>

      
      <div class="amount-row">
        <span class="currency">₦</span>
        <span class="amount">{{ animatedAmount }}</span>
      </div>

  

     
      <button class="ok-btn" @click="closeModal">OK</button>

    
      <div class="flower-container">
        <div v-for="n in 20" :key="n" class="flower"></div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { useGameStore } from "../store/gameStore"

const store = useGameStore()


const rawPrize = store.prize ?? 0
const prizeAmount = parseInt(String(rawPrize).replace(/[^\d]/g, ""), 10) || 0


const animatedAmount = ref(0)

function animateAmount(target) {
  animatedAmount.value = 0
  let current = 0
  let speed = Math.max(10, target / 80)

  const update = () => {
    current += speed
    animatedAmount.value = Math.floor(current)

    if (current < target) {
      requestAnimationFrame(update)
    } else {
      animatedAmount.value = target
    }
  }

  requestAnimationFrame(update)
}


const winSound = new Audio(
  "https://assets.mixkit.co/sfx/preview/mixkit-video-game-win-2016.mp3"
)
winSound.volume = 0.7

function playSound() {
  winSound.currentTime = 0
  winSound.play().catch(() => {})
}

function stopSound() {
  winSound.pause()
  winSound.currentTime = 0
}

onMounted(() => {
  animateAmount(prizeAmount)
  playSound()
})


function closeModal() {
  stopSound()
  store.resetGame()
}
</script>

<style scoped>


.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(48, 34, 14, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
}


.modal-box {
  width: 92%;
  max-width: 340px;
  background: #FFF9E6;          
  border-radius: 14px;
  padding: 26px 20px;
  text-align: center;
  position: relative;
  overflow: hidden;
  box-shadow: 0 16px 40px rgba(0,0,0,0.45);
}


.title {
  font-size: 22px;
  font-weight: 900;
  color: #D5921A;
  margin-bottom: 10px;
}

.desc {
  font-size: 15px;
  margin-top: 4px;
  margin-bottom: 20px;
}


.amount-row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap:5
}

.currency {
  font-size: 38px;
  font-weight: 700;
}

.amount {
  font-size: 48px;
  font-weight: 900;
  color: #D5921A;
  text-shadow: 0 0 6px rgba(0,0,0,0.25);
}

.ok-btn {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: none;
  background: #ED8A2A;
  color: white;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
}


.flower-container {
  pointer-events: none;
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: -1;
}

.flower {
  position: absolute;
  top: -40px;
  width: 26px;
  height: 26px;
  background-image: url('https://cdn-icons-png.flaticon.com/512/765/765582.png');
  background-size: cover;
  animation: fall 3.8s linear infinite;
  opacity: 0.9;
}

.flower:nth-child(even) {
  animation-duration: 4.6s;
}

@keyframes fall {
  0% { transform: translateY(-40px) rotate(0deg); }
  100% { transform: translateY(420px) rotate(280deg); }
}


.flower:nth-child(1)  { left: 3%; }
.flower:nth-child(2)  { left: 11%; }
.flower:nth-child(3)  { left: 19%; }
.flower:nth-child(4)  { left: 27%; }
.flower:nth-child(5)  { left: 35%; }
.flower:nth-child(6)  { left: 43%; }
.flower:nth-child(7)  { left: 51%; }
.flower:nth-child(8)  { left: 59%; }
.flower:nth-child(9)  { left: 67%; }
.flower:nth-child(10) { left: 75%; }
.flower:nth-child(11) { left: 83%; }
.flower:nth-child(12) { left: 91%; }
</style>
