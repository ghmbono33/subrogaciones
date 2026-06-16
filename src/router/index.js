import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // Adapto para que funcione en IIS
  // La ruta / (principal) ira directamente a desvinculaciones (listado)
  // la ruta /:id mostrará una desvinculación con el id correspondiente al parámetro
  // la ruta /que viene con 2 parámetros irá al vto contrato con el id del parámetro.

  routes: [
    // principal (por defecto muestra el listado de desvinculaciones)
    { path: '/', name: 'main', component: () => import('../views/ListadoView.vue') },
    // Crear/Editar Desvinculación
    // {
    //   path: '/:id',
    //   name: 'desvid',
    //   component: () => import('../views/DesvinculacionView.vue'),
    // },
    {
      path: '/puestos/:colaborador',
      name: 'puestos',
      component: () => import('../views/ListadoPuestosView.vue'),
    },
    {
      path: '/puesto',
      name: 'puesto',
      component: () => import('../components/Puesto.vue'),
    },
    {
      path: '/pruebas',
      name: 'pruebas',
      component: () => import('../views/Pruebas.vue'),
    },
  ],
});

export default router;
