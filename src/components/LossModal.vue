<template>
  <div class="modal-overlay">
    
 
    <div class="confetti-container">
      <div v-for="n in 25" :key="n" class="confetti"></div>
    </div>


    <div class="modal-box">

      <div class="modal-title">
        ALMOST HIT<br />THE GRAND<br />PRIZE
      </div>

      <button class="try-btn" @click="tryAgain">
        TRY AGAIN
      </button>

    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '../store/gameStore'
const store = useGameStore()

const tryAgain = () => {
  store.resetGame()
}
</script>

<style scoped>

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.72);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 5000;
}



.modal-box {
  width: 380px;
  padding: 28px 20px 40px;
  background: url('https://easywin.ng/images/guagua/luckyworldcup/prize_img.png'), 
              linear-gradient(180deg, #b0741b 0%, #603f11 100%);
  background-size: cover;
  background-position: center;
  background-repeat:no-repeat;
  border-radius: 16px;
  border: 6px solid gold;
  box-shadow: 0 4px 50px rgba(0,0,0,0.6);
  text-align: center;
  position: relative;
}


.modal-title {
  font-size: 24px;
  font-weight: 900;
  color: #ffefc7;
  text-shadow: 0 0 6px rgba(0,0,0,0.7);
  line-height: 42px;
  margin-bottom: 22px;
}


.try-btn {
  background: linear-gradient(180deg, #7df442, #37a81a);
  border: 3px solid #e6f8d3;
  color: white;
  font-weight: 900;
  font-size: 20px;
  padding: 14px 40px;
  border-radius: 14px;
  cursor: pointer;
  box-shadow: 0 6px 0 #1b550c, 0 12px 20px rgba(0,0,0,0.4);
  transition: 0.15s;
}

.try-btn:active {
  transform: translateY(3px);
  box-shadow: 0 3px 0 #1b550c;
}


.confetti {
  --rand-x: calc((random(var(--n)) / 100));
  --rand-rot: calc(random(360) * 1deg);
}
</style>
