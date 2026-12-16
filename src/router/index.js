import { createRouter, createWebHashHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [{
      path:'/hraci',
      name:'players',
      component:()=>import('@/views/PlayersView.vue'),
    },
    {path:'/hraci/:slug',
      name:'player',
      component:() =>import('../views/PlayerView.vue'),
      props:true
    },
    { path: '/', 
      name: 'home', 
      component: HomeView
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: () => import("@/views/NotFoundView.vue"),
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
    {path: "/kontakt", 
      name: "contact", 
      component: () => import("../views/ContactView.vue") 


    },
  ],
});

export default router;
