<script setup>
import Footer from './components/Footer.vue';
import NavBar from './components/NavBar.vue';

</script>

<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <NavBar />

    <div class="flex-1">
      <RouterView />
    </div>

    <Footer />
  </div>
</template>

