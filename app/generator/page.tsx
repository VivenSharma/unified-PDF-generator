"use client";

import { FormEvent, useState } from "react";
import { brandingConfig, type GeneratorId } from "@/lib/branding/config";

type JsonValue = string | number | boolean | null | JsonObject | JsonValue[];
type JsonObject = { [key: string]: JsonValue };
type Path = Array<string | number>;

const generatorOptions = Object.values(brandingConfig);
const today = new Date().toISOString().slice(0, 10);
const hiddenRootFields: Record<GeneratorId, Set<string>> = {
  quotation: new Set(["companyHeader"]),
  "biophilic-estimate": new Set(["companyName", "companySubtitle", "companyTagline"]),
  "kv-estimate": new Set(["company"])
};

const defaultPayloads: Record<GeneratorId, JsonObject> = {
  quotation: {
    companyHeader: {
      name: "Mr. SOUMEN BARAI",
      designation: "Asst. Manager",
      department: "FACILITY MANAGEMENT | ECOCENTRE"
    },
    client: {
      name: "Mr. Soumen Barui",
      date: today
    },
    quotationTitle: "Blade Grass Lawn Installation - 3000 Sqft",
    specifications: {
      Type: "Natural Blade Grass",
      Area: "3000 Sqft",
      Location: "Kolkata",
      "Work Scope": "Complete lawn base preparation, soil conditioning, grass laying, fertilizing, watering support, and labour execution."
    },
    tableSectionTitle: "MATERIAL QUANTITY & COSTING",
    tableSectionSubtitle: "(Based on standard lawn preparation: Sand Layer + Soil Conditioning)",
    items: [
      { slNo: 1, item: "Vermicompost", unit: "Kg", quantity: "1000 Kg", rate: "15 / Kg", amount: 15000 },
      { slNo: 2, item: "Neem Cake Powder", unit: "Kg", quantity: "200 Kg", rate: "60 / Kg", amount: 12000 },
      { slNo: 3, item: "Lawn Starter Fertilizer Mix", unit: "Kg", quantity: "100 Kg", rate: "70 / Kg", amount: 7000 }
    ],
    grandTotal: 34000,
    workIncludes: ["Ground cleaning and leveling", "Sand base preparation", "Soil conditioning"],
    paymentTerms: [
      { label: "80% Advance Payment", description: "To be paid prior to material dispatch and commencement of work." },
      { label: "20% Balance Payment", description: "To be paid immediately after completion of installation work." }
    ],
    deliveryTimeline: "10-15 working days from the date of advance payment.",
    validityPeriod: "This quotation is valid for 15 days from the date of issue."
  },
  "biophilic-estimate": {
    companyName: "KarmYog Vatika",
    companySubtitle: "BIOPHILIC LEARNING GARDEN INITIATIVE",
    companyTagline: "Biophilic gardens for urban, institutional & community spaces",
    clientName: "Ms. Debopriya Ghosh",
    clientPhone: "+91 90000 00000",
    clientAddress: "Horizon Apartments, Kolkata",
    siteAddress: "Horizon Apartments, Kolkata",
    projectName: "Bamboo Structure Balcony Biophilic Transformation",
    projectLocation: "Horizon, Balcony Biophilic Setup",
    estimateRef: "KV/EST/SC/2026-05",
    estimateDate: today,
    validUntil: "2026-06-19",
    preparedBy: "KarmYog Vatika Team",
    projectType: "Balcony Greening & Arrangement",
    projectRef: "KV/EST/SC/2026-05",
    gstPercent: 18,
    designElements: [],
    lineItems: [
      {
        zone: "Balcony",
        zoneSub: "Railing",
        itemName: "Railing Hanging Planters",
        description: "Outdoor UV-resistant planter setup",
        subText: "Outdoor UV-resistant planter setup",
        qty: 10,
        unit: "pcs",
        qtyStr: "10 pcs",
        rate: 500
      }
    ],
    extraCharges: [
      { description: "Transportation & Delivery to Site", amount: 2000 },
      { description: "Professional Installation & Setup", amount: 3000 }
    ],
    paymentSchedule: [
      { pct: "50%", label: "Upon Confirmation", amount: 5000 },
      { pct: "40%", label: "Prior to Dispatch", amount: 4000 },
      { pct: "10%", label: "Upon Completion", amount: 1000 }
    ],
    whatsIncluded: [
      "All planters as per specification",
      "Healthy, pest-free plants",
      "Potting soil, growing medium & fertilizer",
      "Professional installation & site cleanup",
      "Care instructions walkthrough",
      "30-day post-installation support",
      "15-day plant replacement guarantee"
    ],
    notIncluded: [
      "Structural modifications",
      "Electrical work / lighting",
      "Irrigation system installation",
      "Annual maintenance contracts",
      "Plant replacement due to client negligence"
    ],
    projectTimeline: ["Estimated Completion: 4-7 Working Days", "Work begins after confirmation and advance payment"],
    maintenanceSupport:
      "Weekly maintenance service available 3 days per month for plant health monitoring and balcony garden cleanliness.\n\nMaintenance Charges: Rs.2,000 per month",
    bankingDetails: {
      accountHolder: "NatureLink Education Network Pvt. Ltd.",
      bank: "ICICI Bank, R.N. Mukherjee Road, Kolkata",
      accountNo: "000605501516",
      ifsc: "ICIC0000006"
    },
    bankAccountHolder: "NatureLink Education Network Pvt. Ltd.",
    bankName: "ICICI Bank, R.N. Mukherjee Road, Kolkata",
    bankAccountNo: "000605501516",
    bankIFSC: "ICIC0000006",
    signatory: {
      name: "Reena J Sarkar",
      title: "Co-Founder, KarmYog for the 21st Century",
      contact: "+91 98300 24611 | reenajs@ky21c.org"
    },
    signatoryName: "Reena J Sarkar",
    signatoryTitle: "Co-Founder, KarmYog for the 21st Century",
    signatoryContact: "+91 98300 24611 | reenajs@ky21c.org",
    disclaimer:
      "This estimate is prepared by KarmYog Vatika based on client requirements. Final quantities and specifications may vary based on site conditions."
  },
  "kv-estimate": {
    company: {
      name: "KarmYog Vatika",
      tagline: "BIOPHILIC LEARNING GARDEN INITIATIVE",
      address: "NatureLink Education Network Pvt. Ltd., Kolkata",
      phone: "+91 98300 24611",
      email: "reenajs@ky21c.org",
      website: "www.plantlibrary.net",
      logoPath: "public/kv-logo.png",
      qrPath: "public/upi-qr.png"
    },
    client: {
      name: "Ms. Debopriya Ghosh",
      phone: "+91 90000 00000",
      address: "Horizon Apartments",
      project: "Bamboo Structure Balcony Biophilic Transformation",
      location: "Horizon, Balcony Biophilic Setup - Bamboo Structure"
    },
    estimate: {
      number: "KV/EST/DG/2026-05",
      date: "2 May 2026",
      validUntil: "1 June 2026",
      preparedBy: "KarmYog Vatika Team",
      projectType: "Balcony Biophilic Setup - Bamboo Structure",
      validityPeriod: "30 days"
    },
    items: [
      { product: "Main Structural Frame - Bamboo Pillar", description: "60 feet", qty: 60, unit: "feet", rate: 80 },
      { product: "Horizontal & Cross Support", description: "125 feet", qty: 125, unit: "feet", rate: 20 },
      { product: "Color, Paint & Termite Treatment", description: "Full frame treatment", qty: 1, unit: "unit", rate: 1500 },
      { product: "Hanging Bamboo Planter with Plants & Light", description: "Bamboo hanging planter", qty: 8, unit: "pcs", rate: 1000 },
      { product: "B2 Fabric Box with Light & Plants", description: "Fabric planter box with integrated lighting", qty: 6, unit: "pcs", rate: 3000 },
      { product: "Green Mat for Floor", description: "Artificial green mat", qty: 60, unit: "sqft", rate: 35 }
    ],
    charges: {
      installation: {
        label: "Installation & Setup (2 Skilled + 2 Unskilled, 2 Days)",
        amount: 2560
      },
      monthlyMaintenance: {
        label: "Monthly maintenance support",
        amount: 1500,
        optional: true
      }
    },
    gstPercent: 18,
    terms: [
      "50% payment upon confirmation, 40% prior to dispatch, and 10% upon completion.",
      "Work begins after advance payment confirmation.",
      "Final quantities and specifications may vary based on site conditions.",
      "Monthly maintenance is optional and billed separately unless included in writing."
    ]
  }
};

function clonePayload(generatorId: GeneratorId): JsonObject {
  return JSON.parse(JSON.stringify(defaultPayloads[generatorId])) as JsonObject;
}

function titleize(value: string) {
  return value.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase());
}

function isObject(value: JsonValue): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function valueAt(root: JsonValue, path: Path): JsonValue {
  return path.reduce<JsonValue>((current, part) => {
    if (Array.isArray(current) && typeof part === "number") return current[part];
    if (isObject(current) && typeof part === "string") return current[part];
    return null;
  }, root);
}

function setAt(root: JsonValue, path: Path, nextValue: JsonValue): JsonValue {
  if (path.length === 0) return nextValue;
  const [head, ...rest] = path;
  if (Array.isArray(root) && typeof head === "number") {
    return root.map((item, index) => (index === head ? setAt(item, rest, nextValue) : item));
  }
  if (isObject(root) && typeof head === "string") {
    return { ...root, [head]: setAt(root[head], rest, nextValue) };
  }
  return root;
}

function addArrayItem(root: JsonValue, path: Path): JsonValue {
  const array = valueAt(root, path);
  if (!Array.isArray(array)) return root;
  const sample = array[0];
  const nextItem = isObject(sample)
    ? Object.fromEntries(Object.entries(sample).map(([key, value]) => [key, typeof value === "number" ? 0 : ""]))
    : "";
  return setAt(root, path, [...array, nextItem as JsonValue]);
}

function removeArrayItem(root: JsonValue, path: Path, index: number): JsonValue {
  const array = valueAt(root, path);
  if (!Array.isArray(array) || array.length <= 1) return root;
  return setAt(root, path, array.filter((_, itemIndex) => itemIndex !== index));
}

function parseInputValue(value: string, original: JsonValue): JsonValue {
  if (typeof original === "number") return Number(value);
  if (typeof original === "boolean") return value === "true";
  return value;
}

export default function GeneratorPage() {
  const [generatorId, setGeneratorId] = useState<GeneratorId>("quotation");
  const [payload, setPayload] = useState<JsonObject>(() => clonePayload("quotation"));
  const [status, setStatus] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const selectedBrand = brandingConfig[generatorId];

  function updateGenerator(nextGeneratorId: GeneratorId) {
    setGeneratorId(nextGeneratorId);
    setPayload(clonePayload(nextGeneratorId));
    setStatus("");
  }

  function updateValue(path: Path, value: string, original: JsonValue) {
    setPayload((current) => setAt(current, path, parseInputValue(value, original)) as JsonObject);
  }

  function renderField(label: string, value: JsonValue, path: Path): React.ReactNode {
    if (Array.isArray(value)) {
      return (
        <section key={path.join(".")} className="rounded-lg border border-[#d8cbb7] bg-[#fbf7ef] p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-[#315c3a]">{titleize(label)}</h3>
            <button
              className="rounded-md bg-[#e8ddc8] px-3 py-2 text-xs font-bold text-[#26342a]"
              type="button"
              onClick={() => setPayload((current) => addArrayItem(current, path) as JsonObject)}
            >
              Add
            </button>
          </div>
          <div className="grid gap-3">
            {value.map((item, index) => (
              <div key={index} className="rounded-md border border-[#d8cbb7] bg-white p-3">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#8a642d]">
                    {titleize(label)} {index + 1}
                  </span>
                  <button
                    className="rounded-md bg-[#eadfce] px-2 py-1 text-xs font-bold text-[#74362d] disabled:opacity-40"
                    disabled={value.length <= 1}
                    type="button"
                    onClick={() => setPayload((current) => removeArrayItem(current, path, index) as JsonObject)}
                  >
                    Remove
                  </button>
                </div>
                {renderField(String(index), item, [...path, index])}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (isObject(value)) {
      return (
        <section key={path.join(".")} className="rounded-lg border border-[#d8cbb7] bg-[#fffdf8] p-4">
          {label ? <h3 className="mb-3 text-sm font-bold text-[#315c3a]">{titleize(label)}</h3> : null}
          <div className="grid gap-4 sm:grid-cols-2">
            {Object.entries(value)
              .filter(([key]) => path.length > 0 || !hiddenRootFields[generatorId].has(key))
              .map(([key, child]) => (
                <div key={key} className={isObject(child) || Array.isArray(child) ? "sm:col-span-2" : ""}>
                  {renderField(key, child, [...path, key])}
                </div>
              ))}
          </div>
        </section>
      );
    }

    const isLong = typeof value === "string" && (value.length > 70 || value.includes("\n"));
    return (
      <label key={path.join(".")} className="grid gap-2">
        <span className="text-sm font-semibold text-[#667168]">{titleize(label)}</span>
        {typeof value === "boolean" ? (
          <select
            className="rounded-md border border-[#d3c5af] bg-white px-3 py-2 text-sm outline-none focus:border-[#315c3a] focus:ring-2 focus:ring-[#315c3a]/20"
            value={String(value)}
            onChange={(event) => updateValue(path, event.target.value, value)}
          >
            <option value="true">True</option>
            <option value="false">False</option>
          </select>
        ) : isLong ? (
          <textarea
            className="min-h-24 rounded-md border border-[#d3c5af] bg-white px-3 py-2 text-sm outline-none focus:border-[#315c3a] focus:ring-2 focus:ring-[#315c3a]/20"
            value={String(value ?? "")}
            onChange={(event) => updateValue(path, event.target.value, value)}
          />
        ) : (
          <input
            className="rounded-md border border-[#d3c5af] bg-white px-3 py-2 text-sm outline-none focus:border-[#315c3a] focus:ring-2 focus:ring-[#315c3a]/20"
            type={typeof value === "number" ? "number" : "text"}
            value={String(value ?? "")}
            onChange={(event) => updateValue(path, event.target.value, value)}
          />
        )}
      </label>
    );
  }

  async function handleGenerate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsGenerating(true);
    setStatus("Generating PDF...");
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ generatorId, data: { rawPayload: payload } })
      });
      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody.error || errorBody.details || `Generation failed with HTTP ${response.status}.`);
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank", "noopener,noreferrer");
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      setStatus("PDF opened in a new tab.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "PDF generation failed.");
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#ece4d6] px-4 py-5 text-[#26342a] sm:px-6 lg:px-8">
      <form className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[380px_minmax(0,1fr)]" onSubmit={handleGenerate}>
        <aside className="space-y-4 lg:sticky lg:top-5 lg:self-start">
          <section className="rounded-lg border border-[#d8cbb7] bg-[#fffdf8] p-4 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wide text-[#8a642d]">Unified PDF Access</p>
            <h1 className="mt-1 text-2xl font-semibold text-[#26342a]">PDF Generator</h1>
          </section>

          <section className="rounded-lg border border-[#d8cbb7] bg-[#fffdf8] p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-[#26342a]">Choose Generator</h2>
            <div className="mt-3 grid gap-3">
              {generatorOptions.map((brand) => {
                const selected = brand.id === generatorId;
                return (
                  <button
                    key={brand.id}
                    type="button"
                    className="flex items-center gap-3 rounded-lg border bg-white p-3 text-left transition hover:border-[#315c3a]"
                    style={{
                      borderColor: selected ? brand.primaryColor : "#d8cbb7",
                      boxShadow: selected ? `0 0 0 3px ${brand.primaryColor}22` : undefined
                    }}
                    onClick={() => updateGenerator(brand.id)}
                  >
                    <img className="h-11 w-11 rounded-md object-cover" src={brand.logoUrl} alt="" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-[#26342a]">{brand.name}</span>
                      <span className="mt-1 block h-1.5 w-20 rounded-full" style={{ background: brand.primaryColor }} />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </aside>

        <section className="min-w-0">
          <div className="mb-4 flex flex-col gap-3 rounded-lg border border-[#d8cbb7] bg-[#fffdf8] p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#26342a]">{selectedBrand.name}</p>
              <p className="text-sm text-[#667168]">{status || "Edit all original inputs and generate the selected PDF."}</p>
            </div>
            <button
              className="rounded-md px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
              style={{ background: selectedBrand.primaryColor }}
              type="submit"
              disabled={isGenerating}
            >
              {isGenerating ? "Generating..." : "Generate PDF"}
            </button>
          </div>

          <div className="grid gap-4">{renderField("", payload, [])}</div>
        </section>
      </form>
    </main>
  );
}
