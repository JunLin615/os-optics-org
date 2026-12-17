import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://os-optics.org",
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "OS Optics",
      description:
        "MIT-licensed Python optical design engine, verifiable patent lens benchmarks, and AI-agent optical engineering workflows.",
      favicon: "/favicon.svg",
      logo: {
        src: "./src/assets/logo.svg",
        alt: "OS Optics Emblem",
      },
      defaultLocale: "root",
      locales: {
        root: {
          label: "English",
          lang: "en",
        },
      },
      customCss: ["./src/styles/custom.css"],
      components: {
        Head: "./src/components/Head.astro",
        Hero: "./src/components/Hero.astro",
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/JunLin615/os-optics",
        },
      ],
      editLink: {
        baseUrl: "https://github.com/JunLin615/os-optics-org/edit/main/",
      },
      sidebar: [
        {
          label: "Documentation",
          items: [{ autogenerate: { directory: "docs" } }],
        },
        {
          label: "Patent Benchmarks",
          items: [{ autogenerate: { directory: "patents" } }],
        },
        {
          label: "Engineering Guides",
          items: [{ autogenerate: { directory: "guides" } }],
        },
        {
          label: "Design Challenges",
          items: [{ autogenerate: { directory: "challenges" } }],
        },
        {
          label: "Releases",
          items: [{ autogenerate: { directory: "releases" } }],
        },
      ],
    }),
    sitemap(),
  ],
});
