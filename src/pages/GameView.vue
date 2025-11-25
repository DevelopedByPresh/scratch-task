<template>
  <div class="page-wrapper">
    <div class="center-wrap">
     
      <div class="card" ref="cardRef">

        <div class="card-bg" :style="{ backgroundImage: `url(${bannerUrl})` }">
        
          <div v-if="marqueeText" class="flying-pill" :key="marqueeKey">
            {{ marqueeText }}
          </div>


          <div class="overlay">
        
            <div
              class="left-panel"
              :style="{
                backgroundImage: `url('${bannerUrl2}')`,
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
              }"
            ></div>

         
            <div class="scratch-frame">
              <ScratchCard :active="ticketActive">
             
                <div v-if="store.hasWon !== null" class="prize-slot">
                  <span>{{ store.prize }}</span>
                </div>

            
                <div v-else class="pre-scratch-grid brown-bg">
                  <div
                    v-for="(icon, i) in scratchIcons"
                    :key="i"
                    class="grid-item"
                  >
                    <img :src="icon" alt="symbol" />
                  </div>
                </div>
              </ScratchCard>
            </div>
          </div>
        </div>
      </div>

  
      <div class="floating-footer">
        <div class="footer-left">
          <button
            :class="['ticket-btn', ticketActive ? 'active' : '']"
            @click="handleTicketButton"
          >
            {{ ticketActive ? "CHECK TICKET" : "NEW TICKET" }}
          </button>
        </div>

        <div class="footer-right">
          <input
            v-model="chatInput"
            @keyup.enter="sendMarquee"
            placeholder="Input barrage"
            class="barrage-input"
            aria-label="barrage-input"
          />
          <button class="send-btn" @click="sendMarquee">Send</button>
        </div>
      </div>

  >
      <WinModal v-if="store.hasWon === true" @close="ticketActive = false" />
      <LossModal v-if="store.hasWon === false" @close="ticketActive = false" />
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from "vue";
import ScratchCard from "../components/ScratchCard.vue";
import PrizeList from "../components/PrizeList.vue";
import LossModal from "../components/LossModal.vue";
import WinModal from "../components/WinModal.vue";

import { useGameStore } from "../store/gameStore";
import { gameService } from "../services/gameService";

import ballImg from "../assets/ball.png";
import gloveImg from "../assets/gloves.png";
import whistleImg from "../assets/whistle.png";


const bannerUrl = "";
const bannerUrl2 =
  "https://easywin.ng/images/guagua/luckyworldcup/prize_img.png";

const store = useGameStore();


const ticketActive = ref(false);
const chatInput = ref("");
const marqueeText = ref("");
const marqueeKey = ref(0);
const cardRef = ref(null);

const handleTicketButton = async () => {

  if (!ticketActive.value) {
    store.resetGame();
    ticketActive.value = true;
    await nextTick();
    return;
  }


  store.setLoading(true);

  const res = await gameService.getPrize();
  store.setResult(res.hasWon, res.prize);

  store.setLoading(false);


  try {
    let soundUrl = "";

    if (res.hasWon) {

      soundUrl =
        "https://assets.mixkit.co/sfx/preview/mixkit-video-game-win-2016.mp3";
    } else {

      soundUrl =
        "https://assets.mixkit.co/sfx/preview/mixkit-retro-arcade-lose-2027.mp3";
    }

    const audio = new Audio(soundUrl);
    audio.volume = 0.8;
    await audio.play();
  } catch (err) {
    console.log("Sound blocked:", err);
  }


  ticketActive.value = false;
};

const sendMarquee = () => {
  if (!chatInput.value.trim()) return;

  marqueeText.value = chatInput.value;
  marqueeKey.value++; 

  chatInput.value = "";
};

function generateBalancedIcons() {
  const icons = [
    ballImg,
    ballImg,
    ballImg,
    gloveImg,
    gloveImg,
    gloveImg,
    whistleImg,
    whistleImg,
    whistleImg,
  ];

  for (let i = icons.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [icons[i], icons[j]] = [icons[j], icons[i]];
  }

  return icons;
}

const scratchIcons = generateBalancedIcons();
</script>

<style scoped>

.page-wrapper {
  min-height: 100vh;
  background: linear-gradient(rgba(70, 35, 20, 0.65), rgba(50, 20, 10, 0.85)),
    url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFIcEjsCTKKSFqfCQytsDM1gE1SrqMb_lWiw&s");

  background-repeat: no-repeat;
  background-size: cover;
  background-position: center top;

  display: flex;
  align-items: flex-start;
  justify-content: center;
  box-sizing: border-box;
  font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto,
    "Helvetica Neue", Arial;
}


.center-wrap {
  width: 100%;
  max-width: 980px;
  position: relative;
}


.card {
  width: 100%;
  margin: 0 auto;
  display: block;
  border-radius: 8px;
  overflow: visible;
}


.card-bg {
  width: 100%;
  height: 740px;
  background-repeat: no-repeat;
  background-size: cover; 
  background-position: center; 
  position: relative;
  border-radius: 8px;
  overflow: hidden;
}


.overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center; 
  padding: 2px 24px;
  gap: 20px;
  box-sizing: border-box;
}


.left-panel {
  width: 210px;
  height: 400px;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}


.right-panel {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: 18px;
  box-sizing: border-box;
}


.scratch-frame {
  width: 420px;
  height: 360px;
  border-radius: 8px;
  overflow: hidden;
  background: rgba(0, 0, 0, 0.05); 
  display: flex;
  align-items: center;
  justify-content: center;
}


.prize-slot {
  font-size: 34px;
  font-weight: 900;
  color: gold;
  text-shadow: 0 0 10px rgba(0, 0, 0, 0.6);
  pointer-events: none;
}

.flying-pill {
  position: absolute;
  top: 90px; 
  right: -200px; 
  padding: 8px 18px;
  background: white;
  color: black;
  font-weight: 700;
  font-size: 15px;
  border-radius: 999px;
  white-space: nowrap;
  z-index: 9999; 
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);

  animation: flyAcross 15s linear forwards;
}


@keyframes flyAcross {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-150vw); 
  }
}


.marquee-text {
  white-space: nowrap;
  font-weight: 700;
  color: #000;
  font-size: 16px;


  animation: slideLeft 6s linear infinite;
}


@keyframes slideLeft {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(-100%);
  }
}

.floating-footer {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  bottom: 18px;
  width: calc(100% - 60px);
  max-width: 980px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  z-index: 1200;
  pointer-events: auto;
}


.footer-left {
  flex: 1 1 auto;
  display: flex;
  justify-content: center;
}
.ticket-btn {
  width: 72%;
  max-width: 720px;
  padding: 16px 24px;
  border-radius: 8px;
  border: none;
  background: linear-gradient(180deg, #f08a2a, #ea6616);
  color: white;
  font-weight: 800;
  font-size: 18px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
  cursor: pointer;
}
.ticket-btn.active {
  background: linear-gradient(180deg, #2eb85c, #1fa44a);
}


.footer-right {
  display: flex;
  gap: 2px;
  align-items: center;
  min-width: 240px;
}
.barrage-input {
  width: 200px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
}
.barrage-input::placeholder {
  color: rgba(255, 255, 255, 0.6);
}
.send-btn {
  padding: 10px 14px;
  border-radius: 8px;
  border: none;
  background: #18a45a;
  color: white;
  font-weight: 700;
  cursor: pointer;
}


.brown-bg {
  background: #5a1f14; 
  background: linear-gradient(180deg, #6e2716 0%, #4b150d 100%);
  border-radius: 10px;
}


.pre-scratch-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  width: 100%;
  height: 100%;
  gap: 6px;
  padding: 12px;
  box-sizing: border-box;
}

.grid-item {
  display: flex;
  align-items: center;
  justify-content: center;
}

.grid-item img {
  width: 100px;
  height: 100px;
  object-fit: contain;
  pointer-events: none;
  user-select: none;
}


@media (max-width: 900px) {
  .card-bg {
    height: 880px;
    background-size: cover;
  }
  .overlay {
    padding: 18px;
    flex-direction: column;
    gap: 18px;
    align-items: center;
  }
  .left-panel {
    width: 90%;
    order: 2;
  }
  .right-panel {
    order: 1;
    width: 90%;
    display: flex;
    justify-content: center;
  }
  .scratch-frame {
    width: 92%;
    height: 320px;
  }
  .ticket-btn {
    width: 62%;
  }
  .floating-footer {
    width: calc(100% - 28px);
    left: 50%;
    transform: translateX(-50%);
  }
  .barrage-input {
    width: 140px;
  }
}
</style>


