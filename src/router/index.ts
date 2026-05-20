import { createRouter, createWebHistory } from 'vue-router'

const Home = () => import('../pages/Home.vue')
const PostDetail = () => import('../pages/PostDetail.vue')

const routes = [
  { path: '/', component: Home },
  { path: '/post/:id', component: PostDetail }
]

export default createRouter({
  history: createWebHistory(),
  routes
})