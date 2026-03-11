<script setup lang="ts">
  import ContactCard from "@/components/ContactCard.vue";
  import SectionTitle from "@/components/SectionTitle.vue";
  import { useSeo } from "@/composables/useSeo";

  useSeo({
    title: "Contact | BRS Accounting",
    description:
      "Contact BRS Accounting through email, phone, or office visit and send us your inquiry.",
  });
</script>

<template>
  <main class="bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
    <section
      class="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8"
    >
      <SectionTitle
        title="Contact Us"
        subtitle="Connect with our team for accounting, tax, audit, and business advisory support."
      />

      <div class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ContactCard
          label="Email"
          value="info@brsaccounting.com"
          href="mailto:info@brsaccounting.com"
        />
        <ContactCard
          label="Phone"
          value="+63 912 345 6789"
          href="tel:+639123456789"
        />
        <ContactCard
          label="Landline"
          value="(02) 8123 4567"
          href="tel:+63281234567"
        />
        <ContactCard
          label="Location"
          value="Makati City, Metro Manila, Philippines"
        />
      </div>
    </section>

    <section
      class="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900"
    >
      <div class="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
        <h2 class="font-heading text-2xl font-semibold">Office Map</h2>
        <div
          class="mt-5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
        >
          <iframe
            class="h-72 w-full sm:h-80"
            src="https://maps.google.com/maps?q=Makati%20City%20Metro%20Manila&t=&z=13&ie=UTF8&iwloc=&output=embed"
            title="BRS Accounting location map"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>

    <section
      class="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8"
    >
      <h2 class="font-heading text-2xl font-semibold">Send an Inquiry</h2>
      <form class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2" @submit.prevent>
        <label class="font-body text-sm text-slate-700 dark:text-slate-200">
          Full Name
          <input
            type="text"
            class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-brand-primary focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            placeholder="Your name"
          />
        </label>
        <label class="font-body text-sm text-slate-700 dark:text-slate-200">
          Email Address
          <input
            type="email"
            class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-brand-primary focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            placeholder="you@example.com"
          />
        </label>
        <label
          class="font-body text-sm text-slate-700 md:col-span-2 dark:text-slate-200"
        >
          Message
          <textarea
            rows="5"
            class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none ring-brand-primary focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            placeholder="Tell us about your accounting needs"
          />
        </label>
        <button
          type="submit"
          class="w-full rounded-lg bg-brand-primary px-5 py-2.5 font-body font-semibold text-white transition hover:bg-brand-secondary md:w-fit"
        >
          Send Message
        </button>
      </form>
    </section>
  </main>
</template>
