import { watchEffect } from "vue";

interface SeoOptions {
  title: string;
  description: string;
}

const DESCRIPTION_META_NAME = "description";

export const useSeo = ({ title, description }: SeoOptions) => {
  watchEffect(() => {
    document.title = title;

    const existingDescription = document.querySelector(
      `meta[name="${DESCRIPTION_META_NAME}"]`,
    );

    if (existingDescription) {
      existingDescription.setAttribute("content", description);
      return;
    }

    const meta = document.createElement("meta");
    meta.setAttribute("name", DESCRIPTION_META_NAME);
    meta.setAttribute("content", description);
    document.head.appendChild(meta);
  });
};
