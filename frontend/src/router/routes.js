const routes = [
  {
    path: "/",
    component: () => import("@/layouts/MainLayout.vue"),
    children: [
      { path: "", redirect: "calendario" },
      {
        path: "/calendario",
        component: () => import("@/pages/calendario.vue"),
      },
      { path: "/academia", component: () => import("@/pages/academia.vue") },

      {
        path: "academia/execucaoTreino/:id_tipo_treino_dia",
        name: "realizar-treino",
        component: () => import("@/pages/execucaoTreino.vue"),
        props: true,
      },
      {
        path: "/despertador",
        component: () => import("@/pages/despertador.vue"),
      },
      { path: "/metas", component: () => import("@/pages/metas.vue") },
      { path: "/pecados", component: () => import("@/pages/pecados.vue") },
      {
        path: "/financeiro",
        component: () => import("@/pages/financeiro.vue"),
      },
    ],
  },
  // Always leave this as last one,
  // but you can also remove it
  {
    path: "/:catchAll(.*)*",
    component: () => import("@/pages/ErrorNotFound.vue"),
  },
];

export default routes;
