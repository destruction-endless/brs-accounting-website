<script setup lang="ts">
  import { RouterView } from "vue-router";
  import SiteFooter from "@/components/SiteFooter.vue";
  import Navbar from "@/components/Navbar.vue";
</script>

<template>
  <div
    class="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white"
  >
    <Navbar />
    <RouterView />
    <SiteFooter />
  </div>
</template>
