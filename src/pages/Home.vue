<script setup lang="ts">
  import { RouterLink } from "vue-router";
  import SectionTitle from "@/components/SectionTitle.vue";
  import ServiceCard from "@/components/ServiceCard.vue";
  import { useSeo } from "@/composables/useSeo";

  useSeo({
    title: "BRS Accounting | Professional Accounting Firm",
    description:
      "BRS Accounting delivers professional accounting, taxation, assurance, and business support services.",
  });

  const featuredServices = [
    {
      title: "Accounting Services",
      description:
        "Accurate financial records, reporting, and compliance support built for business confidence.",
    },
    {
      title: "Taxation Services",
      description:
        "Proactive tax planning and filing services to keep obligations clear and manageable.",
    },
    {
      title: "Business Solutions",
      description:
        "Practical advisory support to improve operations, planning, and long-term decisions.",
    },
  ];
</script>

<template>
  <main class="bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
    <section class="bg-gradient-to-r from-brand-primary to-brand-secondary">
      <div
        class="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-20 lg:px-8"
      >
        <div class="space-y-5">
          <h1
            class="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
          >
            Reliable Accounting Guidance for Growing Businesses
          </h1>
          <p class="font-body text-base text-slate-100 sm:text-lg">
            From registration to audit readiness, BRS Accounting provides
            practical, trustworthy financial support.
          </p>
          <div class="flex flex-col gap-3 sm:flex-row">
            <RouterLink
              to="/services"
              class="rounded-lg bg-white px-5 py-3 text-center font-body font-semibold text-brand-primary transition hover:bg-slate-100"
            >
              Explore Services
            </RouterLink>
            <RouterLink
              to="/contact"
              class="rounded-lg border border-white px-5 py-3 text-center font-body font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </RouterLink>
          </div>
        </div>
        <div class="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
          <h2 class="font-heading text-2xl font-semibold text-white">
            Why businesses choose BRS
          </h2>
          <ul class="mt-4 space-y-3 font-body text-slate-100">
            <li>CPA-led professional accounting support</li>
            <li>Transparent communication and timely reporting</li>
            <li>Practical recommendations tailored to your stage of growth</li>
          </ul>
        </div>
      </div>
    </section>

    <section
      class="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8"
    >
      <SectionTitle
        title="Services Preview"
        subtitle="Focused financial and advisory services that support your business from setup to scale."
      />
      <div class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <ServiceCard
          v-for="service in featuredServices"
          :key="service.title"
          :title="service.title"
          :description="service.description"
        />
      </div>
    </section>

    <section
      class="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900"
    >
      <div class="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
        <SectionTitle
          title="Business Credibility"
          subtitle="Our processes and professional standards are built to inspire confidence from investors, regulators, and partners."
          centered
        />
        <div class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article
            class="rounded-xl border border-slate-200 bg-white p-5 text-center dark:border-slate-800 dark:bg-slate-950"
          >
            <h3 class="font-heading text-3xl font-bold text-brand-primary">
              10+
            </h3>
            <p class="mt-2 font-body text-slate-600 dark:text-slate-300">
              Years supporting local enterprises
            </p>
          </article>
          <article
            class="rounded-xl border border-slate-200 bg-white p-5 text-center dark:border-slate-800 dark:bg-slate-950"
          >
            <h3 class="font-heading text-3xl font-bold text-brand-primary">
              100%
            </h3>
            <p class="mt-2 font-body text-slate-600 dark:text-slate-300">
              Commitment to ethical practice
            </p>
          </article>
          <article
            class="rounded-xl border border-slate-200 bg-white p-5 text-center dark:border-slate-800 dark:bg-slate-950"
          >
            <h3 class="font-heading text-3xl font-bold text-brand-primary">
              CPA
            </h3>
            <p class="mt-2 font-body text-slate-600 dark:text-slate-300">
              Accredited and standards-driven team
            </p>
          </article>
        </div>
      </div>
    </section>

    <section
      class="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8"
    >
      <div class="rounded-2xl bg-brand-primary p-8 text-white sm:p-10">
        <h2 class="font-heading text-2xl font-semibold sm:text-3xl">
          Ready to strengthen your financial foundation?
        </h2>
        <p class="mt-3 font-body text-slate-100">
          Speak with our team to discuss accounting, tax, and business solutions
          that fit your goals.
        </p>
        <RouterLink
          to="/contact"
          class="mt-6 inline-block rounded-lg bg-white px-5 py-3 font-body font-semibold text-brand-primary transition hover:bg-slate-100"
        >
          Book a Consultation
        </RouterLink>
      </div>
    </section>
  </main>
</template>
