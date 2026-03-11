<script setup lang="ts">
  interface Props {
    title: string;
    subtitle?: string;
    centered?: boolean;
  }

  defineProps<Props>();
</script>

<template>
  <div :class="['space-y-2', centered ? 'text-center' : 'text-left']">
    <h2
      class="font-heading text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
    >
      {{ title }}
    </h2>
    <p
      v-if="subtitle"
      class="font-body text-base text-slate-600 dark:text-slate-300"
    >
      {{ subtitle }}
    </p>
  </div>
</template>
