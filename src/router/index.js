import { createRouter, createWebHistory } from 'vue-router'
import Page1 from '../views/page1/index.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Page1
  },
  {
    path: '/salary-import',
    name: 'SalaryImport',
    component: () => import('../views/salary-import/index.vue')
  },
  {
    path: '/salary',
    name: 'Salary',
    component: () => import('../views/salary/index.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
