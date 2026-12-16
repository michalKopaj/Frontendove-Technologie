import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{
      path:'/hraci',
      name:'players',
      component:()=>import('@/views/PlayersView.vue'),
      meta:{title:'Hraci'}
    },
    {path:'/hraci/:slug',
      name:'player',
      component:() =>import('../views/PlayerView.vue'),
      props:true
    },
    { path: '/', 
      name: 'home', 
      component: HomeView, 
      meta: { title: "Domov" } },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: () => import("@/views/NotFoundView.vue"),
      meta: { title: "Stranka neexistuje" },
    },
    {path:"/clanky",
      name:"articles",
      component:()=> import('../views/ArticlesView.vue')


    },
    {path:"/clanky/:slug",
     name:"article",
     component:()=> import('../views/ArticleView.vue'),
     props:true

    },
    {path:'/turnaje',
      name:'tournaments',
      component:()=> import('../views/TournamentsView.vue')



    },
  ],
});

export default router;
