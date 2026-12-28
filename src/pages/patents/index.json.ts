import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const prerender = true;

const SITE = "https://os-optics.org";

export const GET: APIRoute = async () => {
  const docs = await getCollection("docs");
  const patentEntries = docs
    .filter((entry) => Boolean(entry.data.patent))
    .sort((a, b) => a.id.localeCompare(b.id));

  const items = patentEntries.map((entry) => {
    const p = entry.data.patent!;
    const cleanId = entry.id.replace(/\/index$/, "");
    return {
      slug: cleanId,
      url: `${SITE}/${cleanId}/`,
      title: entry.data.title,
      description: entry.data.description ?? "",
      publication_id: p.publicationId,
      assignee: p.assignee ?? null,
      patent_url: p.patentUrl ?? null,
      collection_id: p.collectionId,
      record_id: p.recordId,
      sibling_record_ids: p.siblingRecordIds ?? [],
      claim_mode: p.claimMode,
      specs: {
        efl_mm: p.eflMm,
        f_number: p.fNumber,
        half_field_deg: p.halfFieldDeg ?? null,
        element_count: p.elementCount ?? null,
        group_count: p.groupCount ?? null,
        asphere_count: p.asphereCount ?? null,
        total_track_mm: p.totalTrackMm ?? null,
        format: p.format ?? null,
      },
      assets: {
        hero_image_url: p.heroImageUrl ?? null,
        r2_bundle_url: p.r2BundleUrl ?? null,
        r2_prescription_csv_url: p.r2PrescriptionCsvUrl ?? null,
        r2_mtf_csv_url: p.r2MtfCsvUrl ?? null,
        github_record_url: p.githubRecordUrl,
        github_sibling_record_urls: p.siblingRecordUrls,
      },
      engine_version: p.engineVersion ?? null,
      updated_at: p.datasetUpdatedAt?.toISOString() ?? null,
      unknown_benchmark_fields: [
        ...(!p.engineVersion ? ["engine_version"] : []),
        ...(!p.datasetUpdatedAt ? ["updated_at"] : []),
      ],
    };
  });

  const payload = {
    schema_version: "1.1",
    site: SITE,
    asset_cdn: "https://assets.os-optics.org",
    generated_at: new Date().toISOString(),
    count: items.length,
    patents: items,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
};
