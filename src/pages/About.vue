<script setup lang="ts">
  import SectionTitle from "@/components/SectionTitle.vue";
  import { useSeo } from "@/composables/useSeo";

  useSeo({
    title: "About | BRS Accounting",
    description:
      "Meet BRS Accounting, a CPA-led firm focused on integrity, technical excellence, and practical business support.",
  });
</script>

<template>
  <main class="bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
    <section
      class="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8"
    >
      <SectionTitle
        title="About BRS Accounting"
        subtitle="A professional accounting firm committed to helping businesses build confidence through financial clarity."
      />
      <p class="mt-6 max-w-3xl font-body text-slate-600 dark:text-slate-300">
        BRS Accounting serves entrepreneurs and established businesses with
        dependable accounting, taxation, and assurance support. Our work
        combines technical rigor with practical guidance so clients can make
        informed, strategic decisions.
      </p>
    </section>

    <section
      class="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900"
    >
      <div
        class="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-12 sm:px-6 sm:grid-cols-2 md:py-20 lg:grid-cols-3 lg:px-8"
      >
        <article
          class="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950"
        >
          <h2 class="font-heading text-xl font-semibold">
            Professional Credentials
          </h2>
          <p class="mt-3 font-body text-slate-600 dark:text-slate-300">
            Our team is trained in recognized accounting standards, audit
            principles, and current tax regulations.
          </p>
        </article>
        <article
          class="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950"
        >
          <h2 class="font-heading text-xl font-semibold">CPA Accreditation</h2>
          <p class="mt-3 font-body text-slate-600 dark:text-slate-300">
            We uphold ethical and technical standards expected from a
            CPA-accredited professional practice.
          </p>
        </article>
        <article
          class="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950"
        >
          <h2 class="font-heading text-xl font-semibold">
            Client-Centered Delivery
          </h2>
          <p class="mt-3 font-body text-slate-600 dark:text-slate-300">
            We prioritize clear communication, reliable timelines, and practical
            recommendations that add value.
          </p>
        </article>
      </div>
    </section>

    <section
      class="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8"
    >
      <h2 class="font-heading text-2xl font-semibold sm:text-3xl">
        Our Mission
      </h2>
      <p class="mt-4 max-w-3xl font-body text-slate-600 dark:text-slate-300">
        Our mission is to deliver accounting and advisory services that enable
        sustainable business growth, ensure compliance, and strengthen
        decision-making at every stage of the business journey.
      </p>
    </section>
  </main>
</template>
