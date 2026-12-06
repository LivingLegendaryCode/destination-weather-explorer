import {createRouter,createWebHistory} from 'vue-router';import Explore from '../views/Explore.vue';import About from '../views/About.vue';
export default createRouter({history:createWebHistory(),routes:[{path:'/',component:Explore},{path:'/about',component:About},{path:'/:pathMatch(.*)*',redirect:'/'}]});
