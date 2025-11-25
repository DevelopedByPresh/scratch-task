import { defineStore } from 'pinia'

export const useGameStore = defineStore('gameStore', {
  state: () => ({
    isScratching: false,
    scratchProgress: 0, // 0–100%
    hasWon: null,       // true, false, or null
    prize: null,        // e.g., "₦200", "Try again"
    loading: false,     // mock API loading state
  }),

  actions: {
    startScratch() {
      this.isScratching = true
      this.scratchProgress = 0
    },

    updateScratch(value) {
      this.scratchProgress = value
    },

    setResult(hasWon, prize) {
      this.hasWon = hasWon
      this.prize = prize
    },

    setLoading(val) {
      this.loading = val
    },

    resetGame() {
      this.isScratching = false
      this.scratchProgress = 0
      this.hasWon = null
      this.prize = null
      this.loading = false
    }
  }
})
