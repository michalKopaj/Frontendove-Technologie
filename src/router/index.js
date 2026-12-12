import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path:'/hraci',name:'players',component:()=>import('@/views/PlayerView.vue'),
      meta:{title:'Hraci'},
    },
    {path:'/hraci/:id',name:'player-detail',component:() => import('@/views/PlayerDetailView.vue'),
      props:true,
      meta:{title:'Hrac'},


    },
    {
      path:'/hraci/:slug',
      name:'player',
      component:() =>import('../views/PlayerView.vue'),
      props:true
    },
    { path: "/", 
      name: "home", 
      component: HomeView, 
      meta: { title: "Domov" } },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: () => import("@/views/NotFoundView.vue"),
      meta: { title: "Stranka neexistuje" },
    },
  ],
});

export default router;
