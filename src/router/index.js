import { createRouter, createWebHistory } from 'vue-router'
import GameView from '../pages/GameView.vue'

const routes = [
  {
    path: '/',
    name: 'game',
    component: GameView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
