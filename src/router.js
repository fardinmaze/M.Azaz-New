import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import About from './inner/views/About.vue'
import Research from './inner/views/Research.vue'
import Books from './inner/views/Books.vue'
import Media from './inner/views/Media.vue'

// Same routes as the previous website (/, /about, /research, /books, /media)
export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/about', component: About },
    { path: '/research', component: Research },
    { path: '/books', component: Books },
    { path: '/media', component: Media },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: (to, from, saved) => {
    if (saved) return saved
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})
