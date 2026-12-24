import data from "@/content/releases/releases.json";
import { recommended, visible } from "./release-rules.mjs";

export type Artifact = { kind: "iso" | "checksum" | "signature" | "manifest"; filename: string; url: string; bytes?: number; sha256?: string; architecture?: string; edition?: string };
export type Release = {
  version: string; channel: "stable" | "beta" | "preview" | "development"; status: "draft" | "published" | "superseded" | "withdrawn";
  publishedAt: string; sourceRef?: string; summary: string; notesUrl?: string; signingFingerprint?: string;
  changes: string[]; knownIssues: string[]; artifacts: Artifact[];
};
export const releases = visible(data as Release[]) as Release[];
export const current = recommended(data as Release[]) as Release | null;
export const iso = (r: Release) => r.artifacts.find((a) => a.kind === "iso");
export const size = (n: number) => `${(n / 1e9).toFixed(2)} GB`;
export const day = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
