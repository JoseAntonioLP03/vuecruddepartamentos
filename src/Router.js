import { createWebHistory, createRouter } from "vue-router";
import DepartamentosComponent from "./components/DepartamentosComponent.vue";
import HomeComponent from "./components/HomeComponent.vue";
import CreateDepartamento from "./components/CreateDepartamento.vue";
import DetailsDepartamento from "./components/DetailsDepartamento.vue";
import UpdateDepartamento from "./components/UpdateDepartamento.vue";

const myRoutes = [
  { path: "/", component: HomeComponent },
  { path: "/departamentos", component: DepartamentosComponent },
  { path: "/createdepartamento", component: CreateDepartamento },
  { path: "/details/:id/:nombre/:localidad", component: DetailsDepartamento },
  { path: "/update/:id", component: UpdateDepartamento },
];

const router = createRouter({
  history: createWebHistory(),
  routes: myRoutes,
});

export default router;
