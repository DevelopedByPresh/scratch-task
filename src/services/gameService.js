

export const gameService = {
  async getPrize() {
    //  loading delay (like calling backend)
    await new Promise(resolve => setTimeout(resolve, 800))

    // Random win or lose (60% lose / 40% win)
    const didWin = Math.random() < 0.4

    if (!didWin) {
      return {
        hasWon: false,
        prize: "Try Again!"
      }
    }

    const prizes = [
      "₦500",
      "₦1000",
      "₦2000",
      "₦5000",
      "₦10,000"
    ]

    const prize = prizes[Math.floor(Math.random() * prizes.length)]

    return {
      hasWon: true,
      prize
    }
  }
}
