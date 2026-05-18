import type { BrandingConfig } from "@/lib/branding/config";

export type TemplateType = "invoice" | "receipt" | "certificate" | "report";

export type UnifiedGeneratorInput = {
  templateType: TemplateType;
  branding: BrandingConfig;
  data: Record<string, unknown>;
};

export type GeneratorResponseMode = "pdf-buffer" | "pdf-url" | "base64";

export type GeneratorClientOptions = {
  endpoint?: string;
  authHeader?: string;
  responseMode?: GeneratorResponseMode;
};

export type GeneratorFunction = (input: UnifiedGeneratorInput) => Promise<Response>;
