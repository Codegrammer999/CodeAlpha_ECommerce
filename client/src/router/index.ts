import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";

const routes: Array<RouteRecordRaw> = [
    {
        path: "/",
        component: () => import('../pages/index.vue'),
        name: 'index'
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router