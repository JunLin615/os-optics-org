import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";

const lensId = z.string().regex(/^lens-[0-9a-f]{12}$/);
const recordUrl = (id: string) =>
  `https://github.com/JunLin615/os-optics-lens/tree/main/records/${id.slice(5, 7)}/${id}`;

const patentSchema = z.object({
  publicationId: z.string().min(3),
  assignee: z.string().optional(),
  patentUrl: z.string().url().optional(),
  collectionId: z.string().min(1),
  recordId: lensId,
  siblingRecordIds: z.array(lensId).default([]),
  claimMode: z.enum(["patent_reference", "native_study"]).default("patent_reference"),
  eflMm: z.union([z.number(), z.string()]),
  fNumber: z.union([z.number(), z.string()]),
  halfFieldDeg: z.union([z.number(), z.string()]).optional(),
  elementCount: z.number().int().positive().optional(),
  groupCount: z.number().int().positive().optional(),
  asphereCount: z.number().int().nonnegative().optional(),
  totalTrackMm: z.union([z.number(), z.string()]).optional(),
  format: z.string().optional(),
  heroImageUrl: z.string().url().optional(),
  r2BundleUrl: z.string().url().optional(),
  r2PrescriptionCsvUrl: z.string().url().optional(),
  r2MtfCsvUrl: z.string().url().optional(),
  // Only the producing run or dataset history can establish these values.
  engineVersion: z.string().trim().min(1).optional(),
  datasetUpdatedAt: z.coerce.date().optional(),
}).transform((p) => ({
  ...p,
  githubRecordUrl: recordUrl(p.recordId),
  siblingRecordUrls: p.siblingRecordIds.map(recordUrl),
}));

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        section: z
          .enum(["home", "docs", "patents", "guides", "challenges", "releases"])
          .optional(),
        pageLang: z.enum(["en", "zh-Hans"]).default("en"),
        alternates: z
          .array(
            z.object({
              lang: z.string(),
              href: z.string().url(),
            })
          )
          .optional(),
        publishedAt: z.coerce.date().optional(),
        updatedAt: z.coerce.date().optional(),
        ogImage: z.string().url().optional(),
        codeRepoUrl: z.string().url().optional(),
        patent: patentSchema.optional(),
      }),
    }),
  }),
};
