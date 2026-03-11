<script setup lang="ts">
  import SectionTitle from "@/components/SectionTitle.vue";
  import ServiceCard from "@/components/ServiceCard.vue";
  import { useSeo } from "@/composables/useSeo";

  useSeo({
    title: "Services | BRS Accounting",
    description:
      "Discover BRS Accounting services including registration, accounting, taxation, audit, and business advisory.",
  });

  const services = [
    {
      title: "Business Registration Assistance",
      description:
        "Support with legal registration requirements, documentation, and compliance setup for new business entities.",
    },
    {
      title: "Accounting Services",
      description:
        "Bookkeeping, financial statement preparation, and monthly reporting to maintain clarity and control.",
    },
    {
      title: "Taxation Services",
      description:
        "Tax planning, return preparation, and regulatory compliance support for individuals and businesses.",
    },
    {
      title: "Assurance and Audit",
      description:
        "Independent assurance engagements and audit readiness support aligned with professional standards.",
    },
    {
      title: "Business Solutions",
      description:
        "Strategic advisory and process improvement services that help improve resilience and growth.",
    },
  ];
</script>

<template>
  <main
    class="mx-auto w-full max-w-7xl bg-white px-4 py-12 text-slate-900 sm:px-6 md:py-20 lg:px-8 dark:bg-slate-950 dark:text-white"
  >
    <section>
      <SectionTitle
        title="Our Services"
        subtitle="Specialized accounting and advisory solutions designed for modern organizations."
      />
      <div class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <ServiceCard
          v-for="service in services"
          :key="service.title"
          :title="service.title"
          :description="service.description"
        />
      </div>
    </section>
  </main>
</template>
