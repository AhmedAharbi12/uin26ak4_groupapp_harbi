import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "2qxyg1o8",
  dataset: "production",
  apiVersion: "2023-01-01",
  useCdn: true,
});