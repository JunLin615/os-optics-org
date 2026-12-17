import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const prerender = true;

const SITE = "https://os-optics.org";

function toUrl(id: string): string {
  const clean = id.replace(/\/index$/, "").replace(/^index$/, "");
  return clean ? `${SITE}/${clean}/` : `${SITE}/`;
}

export const GET: APIRoute = async () => {
  const docs = await getCollection("docs");
  const sorted = [...docs].sort((a, b) => a.id.localeCompare(b.id));

  const byPrefix = (prefix: string) =>
    sorted.filter((entry) => entry.id.startsWith(`${prefix}/`) && entry.id !== `${prefix}`);

  const formatList = (entries: typeof sorted) =>
    entries
      .map((e) => `- [${e.data.title}](${toUrl(e.id)}): ${e.data.description ?? ""}`.trim())
      .join("\n");

  const patentCount = sorted.filter((e) => Boolean(e.data.patent)).length;

  const body = [
    "# OS Optics (os-optics.org)",
    "",
    "> Official English technical documentation and verifiable optical benchmark library for OS Optics (`os-optics`), an MIT-licensed Python optical design and physical simulation engine.",
    "",
    "## Core Links",
    `- Website: ${SITE}/`,
    "- Python Package (PyPI): https://pypi.org/project/os-optics/",
    "- Core Engine Repo: https://github.com/JunLin615/os-optics",
    "- Toolkit & Agent Skills Repo: https://github.com/JunLin615/os-optics-kit",
    "- Open Lens Benchmark Repo: https://github.com/JunLin615/os-optics-lens",
    "- Static Media & Raw Optical Datasets CDN: https://assets.os-optics.org/",
    "",
    "## Machine-Readable Indexes",
    `- Patent Benchmark Catalog (JSON, ${patentCount} published entries): ${SITE}/patents/index.json`,
    `- XML Sitemap: ${SITE}/sitemap-index.xml`,
    "",
    "## How AI Agents Should Retrieve Optical Data",
    "1. Fetch `/patents/index.json` to discover published lens benchmarks, optical specs (EFL, F/#, FOV, element count), and direct dataset URLs.",
    "2. Each published patent entry exposes direct CORS-enabled URLs on `https://assets.os-optics.org/data/...` for raw `bundle.json`, `prescription.csv`, and `mtf_freq.csv` files.",
    "3. Reproduce any benchmark locally via `python -m pip install os-optics os-optics-kit`.",
    "",
    "## Documentation",
    formatList(byPrefix("docs")) || `- [Documentation Overview](${SITE}/docs/)`,
    "",
    "## Engineering Guides",
    formatList(byPrefix("guides")) || `- [Engineering Guides](${SITE}/guides/)`,
    "",
    "## Design Challenges",
    formatList(byPrefix("challenges")) || `- [Design Challenges](${SITE}/challenges/)`,
    "",
    "## Releases",
    formatList(byPrefix("releases")) || `- [Releases](${SITE}/releases/)`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
