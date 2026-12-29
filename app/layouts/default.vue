<script setup lang="ts">
import Header from '~/components/Header.vue';
</script>

<template>
  <Header />
  <div class="min-w-screen min-h-screen mx-auto flex flex-col justify-center items-center m-auto">
    <slot />
  </div>
</template>
