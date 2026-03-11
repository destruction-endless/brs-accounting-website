<script setup lang="ts">
  interface Props {
    title: string;
    description: string;
  }

  defineProps<Props>();
</script>

<template>
  <article
    class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
  >
    <h3
      class="font-heading text-xl font-semibold text-slate-900 dark:text-white"
    >
      {{ title }}
    </h3>
    <p class="mt-2 font-body text-slate-600 dark:text-slate-300">
      {{ description }}
    </p>
  </article>
</template>
