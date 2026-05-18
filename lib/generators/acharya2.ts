import { callGeneratorApi } from "@/lib/generators/client";
import { mapToBiophilicPayload } from "@/lib/generators/mappers";
import type { UnifiedGeneratorInput } from "@/lib/generators/types";

function toAcharya2Payload(input: UnifiedGeneratorInput) {
  return mapToBiophilicPayload(input.templateType, input.branding, input.data);
}

export async function generateAcharya2Document(input: UnifiedGeneratorInput): Promise<Response> {
  return callGeneratorApi(
    {
      endpoint: process.env.GENERATOR_2_URL,
      authHeader: process.env.GENERATOR_2_AUTH_HEADER,
      responseMode: (process.env.GENERATOR_2_RESPONSE_MODE as never) || "pdf-buffer"
    },
    toAcharya2Payload(input),
    `${input.branding.id}-${input.templateType}.pdf`
  );
}
