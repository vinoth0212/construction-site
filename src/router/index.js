import { useAuthStore } from '@/stores/auth'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      component:()=>import('@/pages/Home.vue')
    },
    {
      path:'/services',
      component:()=>import('@/pages/Services.vue')
    },
    {
      path:'/projects',
      component:()=>import('@/pages/Projects.vue')
    },
    {
      path:'/contact',
      component:()=>import('@/pages/Contact.vue')
    },
    {
      path:'/projects/:id',
      component:()=>import('@/pages/ProjectDetails.vue')
    },
    {
      path:'/login',
      component:()=>import('@/pages/Login.vue')
    },
    {
      path:'/admin',
      component:()=>import('@/pages/Admin.vue'),
      meta:{ requiresAuth:true }
    },
    {
      path:'/:pathMatch(.*)*',
      component:()=>import('@/pages/NotFound.vue')
    },
  ],
})

router.beforeEach((to) =>{
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    return '/login'
  }
})

export default router
