import { callGeneratorApi } from "@/lib/generators/client";
import { mapToKvEstimatePayload } from "@/lib/generators/mappers";
import type { UnifiedGeneratorInput } from "@/lib/generators/types";

function toAcharya3Payload(input: UnifiedGeneratorInput) {
  return mapToKvEstimatePayload(input.templateType, input.branding, input.data);
}

export async function generateAcharya3Document(input: UnifiedGeneratorInput): Promise<Response> {
  return callGeneratorApi(
    {
      endpoint: process.env.GENERATOR_3_URL,
      authHeader: process.env.GENERATOR_3_AUTH_HEADER,
      responseMode: (process.env.GENERATOR_3_RESPONSE_MODE as never) || "pdf-buffer"
    },
    toAcharya3Payload(input),
    `${input.branding.id}-${input.templateType}.pdf`
  );
}
