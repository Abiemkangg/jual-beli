import { createRouter, createWebHistory } from 'vue-router'

// Import semua halaman dari folder pages
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import Products from '../pages/Products.vue'
import ProductDetail from '../pages/ProductDetail.vue'
import Contact from '../pages/Contact.vue'
import FAQ from '../pages/FAQ.vue'
import Cart from '../pages/Cart.vue'
import Orders from '../pages/Orders.vue'
import AboutMe from '../pages/AboutMe.vue'


const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/products', component: Products },
  { path: '/product/:id', component: ProductDetail },
  { path: '/contact', component: Contact },
  { path: '/faq', component: FAQ },
  { path: '/cart', component: Cart },
  { path: '/orders', component: Orders },
  { path: '/AboutMe', component: AboutMe },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Selalu scroll ke atas saat pindah halaman
    return { top: 0, behavior: 'smooth' }
  },
})

export default router
