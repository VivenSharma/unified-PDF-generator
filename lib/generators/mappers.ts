import type { BrandingConfig } from "@/lib/branding/config";
import type { TemplateType } from "@/lib/generators/types";

type Data = Record<string, unknown>;

function rawPayload(data: Data): Record<string, unknown> | null {
  const value = data.rawPayload;
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }

  if (typeof value === "string" && value.trim()) {
    const parsed = JSON.parse(value) as unknown;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  }

  return null;
}

function stringValue(data: Data, key: string, fallback = "") {
  const value = data[key];
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function numberValue(data: Data, key: string, fallback = 0) {
  const value = data[key];
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function documentTitle(templateType: TemplateType) {
  return templateType.charAt(0).toUpperCase() + templateType.slice(1);
}

export function mapToQuotationPayload(templateType: TemplateType, branding: BrandingConfig, data: Data) {
  const passthrough = rawPayload(data);
  if (passthrough) return passthrough;

  const amount = numberValue(data, "amount", 0);
  const clientName = stringValue(data, "clientName", stringValue(data, "recipientName", "Client"));
  const title =
    stringValue(data, "quotationTitle") ||
    stringValue(data, "projectName") ||
    stringValue(data, "certificateTitle") ||
    stringValue(data, "reportTitle") ||
    `${documentTitle(templateType)} - ${clientName}`;

  return {
    companyHeader: {
      name: stringValue(data, "companyName", branding.name),
      designation: stringValue(data, "designation", "Document Generator"),
      department: stringValue(data, "department", documentTitle(templateType).toUpperCase())
    },
    client: {
      name: clientName,
      date: stringValue(data, "documentDate", today())
    },
    quotationTitle: title,
    specifications: {
      Type: documentTitle(templateType),
      Reference: stringValue(data, "documentNumber", "-"),
      Project: stringValue(data, "projectName", stringValue(data, "programName", "-")),
      Notes: stringValue(data, "notes", stringValue(data, "summary", ""))
    },
    tableSectionTitle: "DOCUMENT COSTING",
    tableSectionSubtitle: stringValue(data, "description"),
    items: [
      {
        slNo: 1,
        item: title,
        unit: "Unit",
        quantity: "1",
        rate: String(amount),
        amount
      }
    ],
    grandTotal: amount,
    workIncludes: stringValue(data, "notes") ? [stringValue(data, "notes")] : [],
    paymentTerms: stringValue(data, "paymentMode")
      ? [{ label: "Payment Mode", description: stringValue(data, "paymentMode") }]
      : [],
    deliveryTimeline: stringValue(data, "period"),
    validityPeriod: stringValue(data, "validUntil")
  };
}

export function mapToBiophilicPayload(templateType: TemplateType, branding: BrandingConfig, data: Data) {
  const passthrough = rawPayload(data);
  if (passthrough) return passthrough;

  const amount = numberValue(data, "amount", 0);
  const clientName = stringValue(data, "clientName", stringValue(data, "recipientName", "Client"));
  const projectName =
    stringValue(data, "projectName") ||
    stringValue(data, "programName") ||
    stringValue(data, "reportTitle") ||
    stringValue(data, "certificateTitle") ||
    `${documentTitle(templateType)} Document`;

  return {
    companyName: branding.name,
    companySubtitle: "Unified Document Generator",
    companyTagline: "Generated through the consolidated PDF service",
    clientName,
    siteAddress: stringValue(data, "clientAddress", stringValue(data, "address")),
    projectName,
    projectLocation: stringValue(data, "projectLocation", stringValue(data, "period")),
    projectType: documentTitle(templateType),
    estimateDate: stringValue(data, "documentDate", today()),
    validUntil: stringValue(data, "validUntil"),
    preparedBy: stringValue(data, "preparedBy", branding.name),
    projectRef: stringValue(data, "documentNumber", `${branding.id}-${templateType}`),
    designElements: [],
    lineItems: [
      {
        zone: documentTitle(templateType),
        zoneSub: stringValue(data, "reference"),
        itemName: projectName,
        subText: stringValue(data, "description", stringValue(data, "summary", stringValue(data, "notes"))),
        qty: 1,
        unit: "unit",
        qtyStr: "1 unit",
        rate: amount
      }
    ],
    extraCharges: [],
    paymentSchedule: [
      { pct: "100%", label: stringValue(data, "paymentMode", "On generation"), amount }
    ],
    whatsIncluded: [
      `${documentTitle(templateType)} PDF generation`,
      "Branding and document details supplied by unified service"
    ],
    notIncluded: [],
    projectTimeline: stringValue(data, "period"),
    maintenanceSupport: stringValue(data, "recommendations"),
    bankingDetails: {},
    disclaimer: stringValue(data, "notes"),
    signatory: {
      name: stringValue(data, "signatory", branding.name),
      title: "",
      contact: ""
    },
    gstPercent: numberValue(data, "taxPercent", 0)
  };
}

export function mapToKvEstimatePayload(templateType: TemplateType, branding: BrandingConfig, data: Data) {
  const passthrough = rawPayload(data);
  if (passthrough) return passthrough;

  const amount = numberValue(data, "amount", 0);
  const clientName = stringValue(data, "clientName", stringValue(data, "recipientName", "Client"));
  const projectName =
    stringValue(data, "projectName") ||
    stringValue(data, "programName") ||
    stringValue(data, "reportTitle") ||
    stringValue(data, "certificateTitle") ||
    `${documentTitle(templateType)} Document`;

  return {
    company: {
      name: branding.name,
      tagline: "UNIFIED DOCUMENT GENERATOR",
      address: "",
      phone: "",
      email: "",
      website: "",
      logoPath: "",
      qrPath: ""
    },
    client: {
      name: clientName,
      phone: stringValue(data, "clientPhone"),
      address: stringValue(data, "clientAddress", "Address not provided"),
      project: projectName,
      location: stringValue(data, "projectLocation", stringValue(data, "period"))
    },
    estimate: {
      number: stringValue(data, "documentNumber", `${branding.id}-${templateType}`),
      date: stringValue(data, "documentDate", today()),
      validUntil: stringValue(data, "validUntil", stringValue(data, "documentDate", today())),
      preparedBy: stringValue(data, "preparedBy", branding.name),
      projectType: documentTitle(templateType),
      validityPeriod: stringValue(data, "period", "30 days")
    },
    items: [
      {
        product: projectName,
        description: stringValue(data, "description", stringValue(data, "summary", stringValue(data, "notes"))),
        qty: 1,
        unit: "unit",
        rate: amount
      }
    ],
    charges: {
      installation: {
        label: "Document service",
        amount: 0
      }
    },
    gstPercent: numberValue(data, "taxPercent", 0),
    terms: [stringValue(data, "notes"), stringValue(data, "recommendations")].filter(Boolean)
  };
}
