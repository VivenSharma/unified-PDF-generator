export type GeneratorId = "quotation" | "biophilic-estimate" | "kv-estimate";

export type BrandingConfig = {
  id: GeneratorId;
  name: string;
  logoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
};

export const brandingConfig: Record<GeneratorId, BrandingConfig> = {
  quotation: {
    id: "quotation",
    name: "Quotation Generator",
    logoUrl: "/logos/acharya1.svg",
    primaryColor: "#315c3a",
    secondaryColor: "#d7b56d",
    fontFamily: "Inter, Arial, sans-serif"
  },
  "biophilic-estimate": {
    id: "biophilic-estimate",
    name: "Biophilic Estimate Builder",
    logoUrl: "/logos/acharya2.svg",
    primaryColor: "#315c3a",
    secondaryColor: "#d7b56d",
    fontFamily: "Inter, Arial, sans-serif"
  },
  "kv-estimate": {
    id: "kv-estimate",
    name: "KV Estimate Generator",
    logoUrl: "/logos/acharya3.svg",
    primaryColor: "#315c3a",
    secondaryColor: "#d7b56d",
    fontFamily: "Inter, Arial, sans-serif"
  }
};

const legacyIds: Record<string, GeneratorId> = {
  acharya1: "quotation",
  acharya2: "biophilic-estimate",
  acharya3: "kv-estimate"
};

export function getBranding(generatorId: string): BrandingConfig {
  const resolvedId = legacyIds[generatorId] || generatorId;
  if (resolvedId in brandingConfig) {
    return brandingConfig[resolvedId as GeneratorId];
  }

  throw new Error(`Unsupported generatorId: ${generatorId}`);
}
