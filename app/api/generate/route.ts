import { generateDocument } from "@/lib/generators";
import type { TemplateType } from "@/lib/generators/types";

export const runtime = "nodejs";

const allowedTemplates = new Set<TemplateType>(["invoice", "receipt", "certificate", "report"]);

type GenerateRequestBody = {
  generatorId?: string;
  acharyaId?: string;
  templateType?: TemplateType;
  data?: Record<string, unknown>;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as GenerateRequestBody;
    const generatorId = body.generatorId || body.acharyaId;

    if (!generatorId) {
      return Response.json({ error: "generatorId is required." }, { status: 400 });
    }

    const templateType = body.templateType || "invoice";

    if (!allowedTemplates.has(templateType)) {
      return Response.json({ error: "templateType must be invoice, receipt, certificate, or report." }, { status: 400 });
    }

    const pdfResponse = await generateDocument(generatorId, templateType, body.data || {});

    if (!pdfResponse.ok) {
      return pdfResponse;
    }

    return new Response(pdfResponse.body, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          pdfResponse.headers.get("Content-Disposition") ||
          `inline; filename="${generatorId}.pdf"`,
        "Cache-Control": "no-store"
      }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to generate document.";
    return Response.json({ error: message }, { status: 500 });
  }
}
