import { createRouter, createWebHistory } from "vue-router";
import DatosComponent from "./components/DatosComponent.vue";
import ImagenComponent from "./components/ImagenComponent.vue";

const Rutas = [
    {
        path: "/",
        component: DatosComponent,
    },
    {
        path: "/imagen",
        component: ImagenComponent,
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes: Rutas,
});

export default router;
