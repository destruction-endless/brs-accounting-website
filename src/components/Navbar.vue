<script setup lang="ts">
  import { onMounted, ref } from "vue";
  import { RouterLink } from "vue-router";
  import { useTheme } from "@/composables/useTheme";

  const navItems = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  const mobileMenuOpen = ref(false);
  const { isDark, initTheme, toggleTheme } = useTheme();

  const closeMobileMenu = () => {
    mobileMenuOpen.value = false;
  };

  const toggleMobileMenu = () => {
    mobileMenuOpen.value = !mobileMenuOpen.value;
  };

  onMounted(() => {
    initTheme();
  });
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80"
  >
    <nav
      class="mx-auto w-full max-w-7xl px-4 py-3 sm:px-6 lg:px-8"
      aria-label="Primary"
    >
      <div class="flex items-center justify-between gap-3">
        <RouterLink
          class="font-heading text-lg font-semibold tracking-tight text-brand-primary sm:text-xl dark:text-white"
          to="/"
          @click="closeMobileMenu"
        >
          BRS Accounting
        </RouterLink>

        <div class="hidden items-center gap-2 md:flex lg:gap-4">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="rounded-md px-2 py-1 font-body text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-brand-primary dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
            active-class="text-brand-primary dark:text-brand-primary"
          >
            {{ item.label }}
          </RouterLink>

          <button
            type="button"
            class="rounded-md border border-slate-300 px-3 py-1.5 font-body text-sm font-medium text-slate-700 transition hover:border-brand-primary hover:text-brand-primary dark:border-slate-700 dark:text-slate-100 dark:hover:border-brand-primary"
            @click="toggleTheme"
          >
            {{ isDark ? "Light" : "Dark" }}
          </button>
        </div>

        <div class="flex items-center gap-2 md:hidden">
          <button
            type="button"
            aria-label="Toggle navigation"
            class="rounded-md border border-slate-300 px-3 py-1.5 font-body text-sm font-medium text-slate-700 transition hover:border-brand-primary hover:text-brand-primary dark:border-slate-700 dark:text-slate-100"
            @click="toggleTheme"
          >
            {{ isDark ? "Light" : "Dark" }}
          </button>
          <button
            type="button"
            aria-label="Toggle navigation"
            class="rounded-md border border-slate-300 px-3 py-1.5 font-body text-base font-semibold text-slate-700 transition hover:border-brand-primary hover:text-brand-primary dark:border-slate-700 dark:text-slate-100"
            @click="toggleMobileMenu"
          >
            {{ mobileMenuOpen ? "X" : "☰" }}
          </button>
        </div>
      </div>

      <div
        class="overflow-hidden transition-[max-height,opacity] duration-300 ease-out md:hidden"
        :class="mobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'"
      >
        <div
          class="mt-3 space-y-1 border-t border-slate-200 pt-3 dark:border-slate-800"
        >
          <RouterLink
            v-for="item in navItems"
            :key="`${item.to}-mobile`"
            :to="item.to"
            class="block rounded-md px-3 py-2 font-body text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-brand-primary dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
            active-class="text-brand-primary dark:text-brand-primary"
            @click="closeMobileMenu"
          >
            {{ item.label }}
          </RouterLink>
        </div>
      </div>
    </nav>
  </header>
</template>
