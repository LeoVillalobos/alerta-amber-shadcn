import { createRouter, createWebHistory } from 'vue-router'
import Index from '@/pages/Index.vue'


const routes = [
  {
    path: '/',

    name: 'index',
    component: () => import("@/layouts/FullLayout.vue"),
    children: [
      {
        path: '',
        name: 'index-child',
        component: Index
      }
      ,
      {
        path: 'que-es',
        name: 'que-es',
        component: () => import('@/pages/que-es/Index.vue')
      },
      {
        path: 'activacion',
        name: 'activacion',
        component: () => import('@/pages/activacion/Index.vue')
      },
      {
        path: 'integrantes',
        name: 'integrantes',
        component: () => import('@/pages/integrantes/Index.vue')
      },
      {
        path: 'contacto',
        name: 'contacto',
        component: () => import('@/pages/contacto/Index.vue')
      },
      {
        path: 'alertas-amber',
        name: 'alertas-amber',
        component: () => import('@/pages/alertas-amber/Index.vue')
      },
      {
        path: 'preguntas',
        name: 'preguntas',
        component: () => import('@/pages/preguntas/Index.vue')
      }
    ]
  }
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
})



export default router