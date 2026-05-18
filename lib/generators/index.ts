import { getBranding, type GeneratorId } from "@/lib/branding/config";
import { generateAcharya1Document } from "@/lib/generators/acharya1";
import { generateAcharya2Document } from "@/lib/generators/acharya2";
import { generateAcharya3Document } from "@/lib/generators/acharya3";
import type { GeneratorFunction, TemplateType } from "@/lib/generators/types";

const generators: Record<GeneratorId, GeneratorFunction> = {
  quotation: generateAcharya1Document,
  "biophilic-estimate": generateAcharya2Document,
  "kv-estimate": generateAcharya3Document
};

export async function generateDocument(
  generatorId: string,
  templateType: TemplateType,
  data: Record<string, unknown>
): Promise<Response> {
  const branding = getBranding(generatorId);
  const generator = generators[branding.id];

  return generator({
    templateType,
    branding,
    data
  });
}
