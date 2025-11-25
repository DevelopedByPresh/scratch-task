<template>
  <div class="prize-list">
    <div v-for="(row, idx) in rows" :key="idx" class="prize-row">
      <img :src="row.icon" class="prize-icon" />
      <div class="prize-text">{{ row.label }}</div>
      <div class="prize-mult">{{ row.mult }}</div>
    </div>
  </div>
</template>

<script setup>
const rows = [
  { icon: '/mnt/data/EasyWin_Lucky World Cup_Scratch & Win_Scratch Games - Google Chrome 11_24_2025 11_38_20 PM.png', label: 'Trophy', mult: 'x2000' },
  { icon: '/mnt/data/EasyWin_Lucky World Cup_Scratch & Win_Scratch Games - Google Chrome 11_24_2025 3_40_43 PM.png', label: 'Flag', mult: 'x50' },
  { icon: '/mnt/data/EasyWin_Lucky World Cup_Scratch & Win_Scratch Games - Google Chrome 11_24_2025 3_40_43 PM.png', label: 'Ball', mult: 'x10' },
  { icon: '/mnt/data/EasyWin_Lucky World Cup_Scratch & Win_Scratch Games - Google Chrome 11_24_2025 11_38_20 PM.png', label: 'Glove', mult: 'x5' },
  { icon: '/mnt/data/EasyWin_Lucky World Cup_Scratch & Win_Scratch Games - Google Chrome 11_24_2025 3_40_43 PM.png', label: 'Whistle', mult: 'x2' },
  { icon: '/mnt/data/EasyWin_Lucky World Cup_Scratch & Win_Scratch Games - Google Chrome 11_24_2025 11_38_20 PM.png', label: 'Badge', mult: 'x1' },
]
</script>

<style scoped>
.prize-list {
  width: 220px;
  background: linear-gradient(#1b1b1b, #0d0d0d, #1b1b1b);
  padding: 12px;
  border-radius: 8px;
  color: #fff;
}
.prize-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 6px;
  border-bottom: 1px solid rgba(255,255,255,0.04);
}
.prize-icon {
  width: 44px;
  height: 44px;
  object-fit: cover;
  border-radius: 6px;
  background: rgba(255,255,255,0.02);
}
.prize-text {
  flex: 1;
  font-weight: 700;
  font-size: 14px;
}
.prize-mult {
  color: #ffd84d;
  font-weight: 900;
}
</style>
