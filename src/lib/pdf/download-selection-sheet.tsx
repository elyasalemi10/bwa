import { pdf } from "@react-pdf/renderer";
import SelectionSheetDocument, {
  registerFonts,
  type PdfCartItem,
} from "./SelectionSheetDocument";
import type { CartItem } from "@/lib/cart-context";
import { brand } from "@/lib/brand";

/**
 * Load any image (including WebP) into a canvas and return a PNG data-URL.
 * @react-pdf/renderer only supports PNG and JPEG — this bridges the gap.
 */
function imageToDataUrl(src: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = (_e) => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

/* ─── Product Classification ─── */

const categoryKeywords: [string, string[]][] = [
  ["SHOWERS", ["shower", "shower rail", "shower rose", "shower head", "shower arm", "rain shower", "shower mixer"]],
  ["TAPWARE", ["mixer tap", "wall mixer", "sink mixer", "gooseneck", "faucet", "tap set"]],
  ["BATHTUBS", ["bathtub", "freestanding bath", "bath tub", "clawfoot bath"]],
  ["BASINS", ["basin", "above counter basin"]],
  ["VANITIES", ["vanity", "vanities", "cabinet"]],
  ["TOILETS", ["toilet", "cistern", "bidet"]],
  ["MIRRORS", ["mirror", "backlit mirror", "led mirror"]],
  ["ACCESSORIES", ["towel rail", "towel rack", "heated towel", "hook", "holder", "ring", "shelf", "robe"]],
];

/** Preferred category order for grouping. */
const categoryOrder = categoryKeywords.map(([cat]) => cat);

function classifyProduct(name: string): string {
  const lower = name.toLowerCase();
  for (const [category, keywords] of categoryKeywords) {
    if (keywords.some((kw) => lower.includes(kw))) return category;
  }
  return "OTHER";
}

/** Technical drawing URLs keyed by product ID. */
const drawingUrlsByProductId: Record<number, string> = {
  1: "https://hg-filestore-production.s3.ap-southeast-2.amazonaws.com/HEX30-1-PS/4_18868_.pdf",       // Hetta — Towel Rail
  2: "https://hg-filestore-production.s3.ap-southeast-2.amazonaws.com/ESR01-PS/4_18554_.pdf",          // Elements — Shower Rail
  3: "https://hg-filestore-production.s3.ap-southeast-2.amazonaws.com/SYM120-CG/4_17682_.pdf",        // Symmetry — Gooseneck Sink Mixer
  4: "https://hg-filestore-production.s3.ap-southeast-2.amazonaws.com/PR1700-M/4_19015_.pdf",          // Provence — Freestanding Bath
  5: "https://hg-filestore-production.s3.ap-southeast-2.amazonaws.com/PRO1000-LA/4_19389_.pdf",        // Nero — Basin
  6: "https://hg-filestore-production.s3.ap-southeast-2.amazonaws.com/ED102-TB/4_19139_.pdf",          // Phoenix — Wall Mixer Tap
  7: "https://hg-filestore-production.s3.ap-southeast-2.amazonaws.com/MLD1000X845/4_19077_.pdf",       // Remer — Mirror
  8: "https://hg-filestore-production.s3.ap-southeast-2.amazonaws.com/SYM152-PS/4_17703_.pdf",         // Caroma — Wall Mixer Tap
};

/* ─── Purchase URL Encoding ─── */

/**
 * Encode cart items into a URL-safe base64 string.
 * The checkout page decodes this to show the exact selection
 * without relying on localStorage.
 */
function buildPurchaseUrl(origin: string, items: CartItem[]): string {
  const payload = items.map((item) => ({
    i: item.id,
    b: item.brand,
    n: item.name,
    p: item.price,
    q: item.quantity,
    m: item.image,
  }));
  const encoded = btoa(JSON.stringify(payload));
  return `${origin}/checkout?selection=${encodeURIComponent(encoded)}`;
}

/* ─── Download ─── */

export async function downloadSelectionSheet(items: CartItem[]) {
  const origin = window.location.origin;

  // Register fonts with absolute URL (needs browser context)
  registerFonts(origin);

  // Convert all product images (WebP/etc.) → PNG data URLs for @react-pdf
  const pdfItems: PdfCartItem[] = await Promise.all(
    items.map(async (item) => {
      let image = "";
      try {
        const src = item.image.startsWith("http")
          ? item.image
          : `${origin}${item.image}`;
        image = await imageToDataUrl(src);
      } catch {
        // If conversion fails, leave blank — the document renders a grey box
      }

      const category = classifyProduct(item.name);

      return {
        id: item.id,
        brand: item.brand,
        name: item.name,
        price: item.price,
        image,
        quantity: item.quantity,
        category,
        drawingUrl: drawingUrlsByProductId[item.id] ?? "",
      };
    })
  );

  // Sort items so same categories are grouped together
  pdfItems.sort((a, b) => {
    const ai = categoryOrder.indexOf(a.category);
    const bi = categoryOrder.indexOf(b.category);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });

  // Convert logo too (it's JPEG, but data-URL is safest for @react-pdf)
  let logoSrc: string;
  try {
    logoSrc = await imageToDataUrl(`${origin}${brand.logo}`);
  } catch {
    logoSrc = `${origin}${brand.logo}`;
  }

  // Build self-contained purchase URL
  const purchaseUrl = buildPurchaseUrl(origin, items);

  const doc = (
    <SelectionSheetDocument
      items={pdfItems}
      brandName={brand.name}
      logoSrc={logoSrc}
      purchaseUrl={purchaseUrl}
    />
  );

  const blob = await pdf(doc).toBlob();

  // Build filename: SelectionSheet_DDMMYYYY.pdf
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  const filename = `SelectionSheet_${dd}${mm}${yyyy}.pdf`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
