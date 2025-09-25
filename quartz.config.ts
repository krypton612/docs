import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Krypton612",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "es-ES",
    baseUrl: "krypton612.github.io",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Schibsted Grotesk",
        body: "Source Sans Pro",
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#ffffff",        // Fondo principal claro
          lightgray: "#f2f2f2",    // Fondos secundarios
          gray: "#b0b0b0",         // Líneas/elementos neutros
          darkgray: "#333333",     // Texto secundario
          dark: "#000000",         // Texto principal
          secondary: "#1a4d8f",    // Azul institucional (seriedad, confianza)
          tertiary: "#2e7d32",     // Verde sobrio (enlaces, detalles)
          highlight: "rgba(26, 77, 143, 0.1)", // Resaltado suave
          textHighlight: "#fff17688",          // Amarillo pálido para resaltar texto
        },
        darkMode: {
          light: "#121212",        // Fondo principal oscuro
          lightgray: "#1e1e1e",    // Fondos secundarios
          gray: "#707070",         // Líneas/elementos neutros
          darkgray: "#d0d0d0",     // Texto secundario
          dark: "#ffffff",         // Texto principal
          secondary: "#64b5f6",    // Azul claro (resalta bien en oscuro)
          tertiary: "#81c784",     // Verde claro sobrio
          highlight: "rgba(100, 181, 246, 0.15)", // Resaltado suave
          textHighlight: "#ffd54f88",           // Amarillo tenue para resaltar texto
        },
      }

    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
