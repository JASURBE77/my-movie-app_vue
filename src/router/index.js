
import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home.vue";
import About from "../pages/About.vue";
import Login from "../pages/Login.vue";
import MovieDetail from "../pages/MovieDetail.vue";

const routes = [
      {
        path: "/",
        name: "Home",
        component: Home,
      }, 
      {
        path: "/about",
        name: "About",
        component: About,
      },
      {
        path:"/login",
        name: "Login",
        component: Login
      }, 
      {
        path: "/movie/:id",
        name: "MovieDetail",
        component: MovieDetail
      }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router;