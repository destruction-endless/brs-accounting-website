import { createRouter, createWebHistory } from "vue-router";

const Home = () => import("@/pages/Home.vue");
const Services = () => import("@/pages/Services.vue");
const About = () => import("@/pages/About.vue");
const Contact = () => import("@/pages/Contact.vue");

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: Home,
      meta: {
        title: "BRS Accounting | Professional Accounting Firm",
        description:
          "Trusted accounting, taxation, audit, and business advisory services for growing organizations.",
      },
    },
    {
      path: "/services",
      name: "services",
      component: Services,
      meta: {
        title: "Services | BRS Accounting",
        description:
          "Explore our full range of accounting services including taxation, assurance, and business solutions.",
      },
    },
    {
      path: "/about",
      name: "about",
      component: About,
      meta: {
        title: "About | BRS Accounting",
        description:
          "Learn about our firm, CPA credentials, and commitment to reliable financial guidance.",
      },
    },
    {
      path: "/contact",
      name: "contact",
      component: Contact,
      meta: {
        title: "Contact | BRS Accounting",
        description:
          "Get in touch with BRS Accounting for accounting, tax, and advisory support.",
      },
    },
  ],
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }

    return { top: 0 };
  },
});

export default router;
