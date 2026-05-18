import { callGeneratorApi } from "@/lib/generators/client";
import { mapToQuotationPayload } from "@/lib/generators/mappers";
import type { UnifiedGeneratorInput } from "@/lib/generators/types";

function toAcharya1Payload(input: UnifiedGeneratorInput) {
  return mapToQuotationPayload(input.templateType, input.branding, input.data);
}

export async function generateAcharya1Document(input: UnifiedGeneratorInput): Promise<Response> {
  return callGeneratorApi(
    {
      endpoint: process.env.GENERATOR_1_URL,
      authHeader: process.env.GENERATOR_1_AUTH_HEADER,
      responseMode: (process.env.GENERATOR_1_RESPONSE_MODE as never) || "pdf-buffer"
    },
    toAcharya1Payload(input),
    `${input.branding.id}-${input.templateType}.pdf`
  );
}
