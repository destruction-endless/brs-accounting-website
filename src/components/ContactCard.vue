<script setup lang="ts">
  interface Props {
    label: string;
    value: string;
    href?: string;
  }

  defineProps<Props>();
</script>

<template>
  <article
    class="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
  >
    <h3
      class="font-heading text-lg font-semibold text-slate-900 dark:text-white"
    >
      {{ label }}
    </h3>
    <a
      v-if="href"
      :href="href"
      class="mt-2 inline-block font-body text-slate-700 underline decoration-brand-primary underline-offset-4 transition hover:text-brand-primary dark:text-slate-200"
    >
      {{ value }}
    </a>
    <p v-else class="mt-2 font-body text-slate-700 dark:text-slate-200">
      {{ value }}
    </p>
  </article>
</template>
