<script setup>
import HeaderNavbar from './components/HeaderNavbar.vue';
import { useRoute } from 'vue-router';

const route = useRoute();

</script>

<template>
  <div>
    <HeaderNavbar v-if="route.name !== 'Login'" />
    <router-view />
  </div>
</template>

<style>
body{
  background-color: black;
}
</style>