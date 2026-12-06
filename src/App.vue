<script setup>import {RouterLink,RouterView} from 'vue-router';</script>
<template><header><RouterLink to="/" class="brand">D / W <span>DESTINATION WEATHER</span></RouterLink><nav><RouterLink to="/">Explore</RouterLink><RouterLink to="/about">About</RouterLink></nav></header><main><RouterView /></main><footer>Built by Jarrell Warren · Vue / Axios / Vue Router</footer></template>
