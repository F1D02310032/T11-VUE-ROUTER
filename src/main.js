import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomeView from './views/HomeView.vue'
import BukuView from './views/BukuView.vue'
import DetailBukuView from './views/DetailBukuView.vue'
import TentangView from './views/TentangView.vue'
import NotFoundView from './views/NotFoundView.vue'
import './style.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'beranda', component: HomeView },
    { path: '/buku', name: 'daftar-buku', component: BukuView },
    { path: '/buku/:id', name: 'detail-buku', component: DetailBukuView },
    { path: '/tentang', name: 'tentang', component: TentangView },
    { path: '/:pathMatch(.*)*', name: 'tidak-ditemukan', component: NotFoundView },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

createApp(App).use(router).mount('#app')
