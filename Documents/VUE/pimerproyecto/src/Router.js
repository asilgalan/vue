import { createRouter, createWebHistory } from "vue-router";

import HomeComponent from "./components/HomeComponent.vue";
import CineComponent from "./components/CineComponent.vue";
import MusicaComponent from "./components/MusicaComponent.vue";
import CicloVida from "./components/CicloVida.vue";
import DirectivasComponent from "./components/DirectivasComponent.vue";
import ParImparComponent from "./components/ParImparComponent.vue";
import PropiedaConmutada from "./components/PropiedaConmutada.vue";
import MetodoFilter from "./components/MetodoFilter.vue";

const Routes = [
    {
        path: "/",
        component: HomeComponent,
    },
    {
        path: "/musica",
        component: MusicaComponent,
    },
    {
        path: "/cine",
        component: CineComponent,
    },
    {
        path: "/ciclovida",
        component: CicloVida,
    },
    {
        path: "/directivas",
        component: DirectivasComponent,
    },
    {
        path: "/parimpar",
        component: ParImparComponent,
    },
    {
        path: "/propiedadesConmutadas",
        component: PropiedaConmutada,
    },
    {
        path: "/filters",
        component: MetodoFilter,
    },
];
const router = createRouter({
    history: createWebHistory(),
    routes: Routes,
});

export default router;
