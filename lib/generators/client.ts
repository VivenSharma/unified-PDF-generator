import type { GeneratorClientOptions } from "@/lib/generators/types";

function decodeBase64ToBytes(base64: string): Uint8Array {
  const binary = Buffer.from(base64, "base64");
  return new Uint8Array(binary);
}

function inferFilename(response: Response, fallback: string) {
  const disposition = response.headers.get("content-disposition") || "";
  const match = disposition.match(/filename="?([^"]+)"?/i);
  return match?.[1] || fallback;
}

function authHeaders(authHeader?: string): Record<string, string> {
  if (!authHeader) return {};

  const separator = authHeader.indexOf(":");
  if (separator > 0) {
    const key = authHeader.slice(0, separator).trim();
    const value = authHeader.slice(separator + 1).trim();
    return key && value ? { [key]: value } : {};
  }

  return { Authorization: authHeader };
}

export async function callGeneratorApi(
  options: GeneratorClientOptions,
  payload: Record<string, unknown>,
  fallbackFilename: string
): Promise<Response> {
  if (!options.endpoint) {
    return Response.json(
      {
        error:
          "Generator endpoint is not configured. Set the matching GENERATOR_*_URL environment variable."
      },
      { status: 500 }
    );
  }

  const response = await fetch(options.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(options.authHeader)
    },
    body: JSON.stringify(payload),
    cache: "no-store"
  });

  if (!response.ok) {
    const details = await response.text().catch(() => "");
    return Response.json(
      {
        error: `Generator API failed with status ${response.status}`,
        details
      },
      { status: response.status }
    );
  }

  const responseMode = options.responseMode || "pdf-buffer";
  const filename = inferFilename(response, fallbackFilename);

  if (responseMode === "pdf-url") {
    const body = (await response.json()) as { url?: string; pdfUrl?: string };
    const url = body.url || body.pdfUrl;
    if (!url) {
      return Response.json({ error: "Generator returned no PDF URL." }, { status: 502 });
    }

    const pdfResponse = await fetch(url, { cache: "no-store" });
    if (!pdfResponse.ok) {
      return Response.json(
        { error: `Unable to download PDF URL. Status ${pdfResponse.status}` },
        { status: 502 }
      );
    }

    return new Response(pdfResponse.body, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${filename}"`,
        "Cache-Control": "no-store"
      }
    });
  }

  if (responseMode === "base64") {
    const json = (await response.json()) as { base64?: string; pdfBase64?: string; data?: string };
    const base64 = json.base64 || json.pdfBase64 || json.data;
    if (!base64) {
      return Response.json({ error: "Generator returned no base64 PDF data." }, { status: 502 });
    }

    const bytes = decodeBase64ToBytes(base64);
    const pdfBody = new Blob([bytes as BlobPart], { type: "application/pdf" });
    return new Response(pdfBody, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Length": String(bytes.length),
        "Content-Disposition": `inline; filename="${filename}"`,
        "Cache-Control": "no-store"
      }
    });
  }

  return new Response(response.body, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${filename}"`,
      "Cache-Control": "no-store"
    }
  });
}
