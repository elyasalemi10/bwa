import {
  Document,
  Page,
  View,
  Text,
  Image,
  Link,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";

/* ─── Types ─── */

export interface PdfCartItem {
  id: number;
  brand: string;
  name: string;
  price: number;
  image: string; // PNG data URL (converted from WebP before render)
  quantity: number;
  category: string; // e.g. "TAPWARE", "SHOWERS", "BATHTUBS"
  drawingUrl: string; // hyperlink to technical drawing
}

/* ─── Fonts ─── */

Font.registerHyphenationCallback((word) => [word]);

export function registerFonts(origin: string) {
  Font.register({
    family: "Bebas Neue",
    src: `${origin}/fonts/BebasNeue-Regular.ttf`,
  });
}

/* ─── Styles (Landscape A4) ─── */

const c = {
  black: "#000000",
  white: "#FFFFFF",
  gray50: "#FAFAFA",
  gray100: "#F5F5F5",
  gray200: "#E5E5E5",
  gray400: "#A3A3A3",
  gray500: "#737373",
  gray700: "#404040",
};

const s = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 9,
    color: c.black,
    paddingTop: 36,
    paddingBottom: 50,
    paddingHorizontal: 40,
  },

  /* Header */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: c.black,
  },
  logo: { width: 150, height: 36, objectFit: "contain" },
  headerCenter: { alignItems: "center" },
  headerTitle: {
    fontFamily: "Bebas Neue",
    fontSize: 26,
    letterSpacing: 2,
    color: c.white,
  },
  headerSub: { fontSize: 8, color: c.gray400, marginTop: 2 },
  headerDate: { fontSize: 9, color: c.gray400 },

  /* Table header */
  tHead: {
    flexDirection: "row",
    backgroundColor: c.black,
    paddingVertical: 7,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  th: {
    color: c.white,
    fontSize: 7.5,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },

  /* Category divider row */
  categoryRow: {
    flexDirection: "row",
    backgroundColor: c.gray200,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: c.gray400,
  },
  categoryText: {
    fontFamily: "Bebas Neue",
    fontSize: 12,
    letterSpacing: 1.5,
    color: c.black,
  },

  /* Table row */
  tr: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: c.gray200,
    minHeight: 75,
  },
  trAlt: { backgroundColor: c.gray50 },

  /* Columns — landscape gives us more room */
  colNum: { width: 24, textAlign: "center" },
  colImg: { width: 65 },
  colProduct: { flex: 1, paddingHorizontal: 10 },
  colQty: { width: 35, textAlign: "center" },
  colPrice: { width: 70, textAlign: "right" },
  colTotal: { width: 75, textAlign: "right" },
  colDrawing: { width: 55, textAlign: "center" },

  /* Product cell */
  prodImg: { width: 55, height: 55, objectFit: "cover" },
  prodBrand: {
    fontSize: 8,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  prodName: { fontSize: 8, color: c.gray700, lineHeight: 1.4 },

  /* Drawing link */
  drawingLink: {
    fontSize: 7.5,
    color: "#2563EB",
    textDecoration: "underline",
    textAlign: "center",
  },

  /* Summary */
  summaryWrap: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  summaryBox: { width: 240, gap: 5 },
  summaryRow: { flexDirection: "row", justifyContent: "space-between" },
  summaryLabel: { fontSize: 9, color: c.gray500 },
  summaryVal: { fontSize: 9, fontWeight: 500 },
  summaryDiv: { borderTopWidth: 1, borderTopColor: c.black, marginVertical: 5 },
  totalLabel: { fontSize: 13, fontWeight: 700 },
  totalVal: { fontSize: 13, fontWeight: 700 },
  purchaseWrap: {
    alignItems: "flex-start",
    justifyContent: "flex-end",
  },
  purchaseLink: {
    fontSize: 12,
    fontFamily: "Bebas Neue",
    fontWeight: 700,
    color: c.white,
    backgroundColor: c.black,
    paddingVertical: 12,
    paddingHorizontal: 36,
    textDecoration: "none",
    letterSpacing: 1.5,
  },

  /* Footer */
  footer: {
    position: "absolute",
    bottom: 20,
    left: 40,
    right: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 0.5,
    borderTopColor: c.gray200,
    paddingTop: 8,
  },
  footerTxt: { fontSize: 7, color: c.gray400 },
});

/* ─── Helpers ─── */

function fmt(n: number) {
  return `$${n.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function fmtDate() {
  return new Date().toLocaleDateString("en-AU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Group items by category, preserving order of first appearance. */
function groupByCategory(items: PdfCartItem[]): { category: string; items: PdfCartItem[] }[] {
  const map = new Map<string, PdfCartItem[]>();
  for (const item of items) {
    const key = item.category;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(item);
  }
  return Array.from(map.entries()).map(([category, items]) => ({ category, items }));
}

/* ─── Document ─── */

interface Props {
  items: PdfCartItem[];
  brandName: string;
  logoSrc: string;
  purchaseUrl: string;
}

export default function SelectionSheetDocument({ items, brandName, logoSrc, purchaseUrl }: Props) {
  const subtotal = items.reduce((a, i) => a + i.price * i.quantity, 0);
  const gst = subtotal * 0.1;
  const total = subtotal + gst;
  const totalQty = items.reduce((a, i) => a + i.quantity, 0);
  const groups = groupByCategory(items);

  let rowIndex = 0;

  return (
    <Document title={`Product Selection — ${brandName}`} author={brandName}>
      <Page size="A4" orientation="landscape" style={s.page}>
        {/* ── Header ── */}
        <View style={s.header}>
          <Image src={logoSrc} style={s.logo} />
          <View style={s.headerCenter}>
            <Text style={s.headerTitle}>PRODUCT SELECTION SHEET</Text>
            <Text style={s.headerSub}>{brandName}</Text>
          </View>
          <Text style={s.headerDate}>{fmtDate()}</Text>
        </View>

        {/* ── Table Head ── */}
        <View style={s.tHead}>
          <View style={s.colNum}>
            <Text style={s.th}>#</Text>
          </View>
          <View style={s.colImg} />
          <View style={s.colProduct}>
            <Text style={s.th}>Product</Text>
          </View>
          <View style={s.colDrawing}>
            <Text style={[s.th, { textAlign: "center" }]}>Drawing</Text>
          </View>
          <View style={s.colQty}>
            <Text style={s.th}>Qty</Text>
          </View>
          <View style={s.colPrice}>
            <Text style={[s.th, { textAlign: "right" }]}>Price</Text>
          </View>
          <View style={s.colTotal}>
            <Text style={[s.th, { textAlign: "right" }]}>Total</Text>
          </View>
        </View>

        {/* ── Grouped Rows ── */}
        {groups.map((group) => (
          <View key={group.category}>
            {/* Category divider */}
            <View style={s.categoryRow} wrap={false}>
              <Text style={s.categoryText}>{group.category}</Text>
            </View>

            {/* Items in this category */}
            {group.items.map((item) => {
              const idx = rowIndex++;
              return (
                <View
                  key={item.id}
                  style={[s.tr, idx % 2 === 1 ? s.trAlt : {}]}
                  wrap={false}
                >
                  <View style={s.colNum}>
                    <Text style={{ textAlign: "center", color: c.gray400 }}>
                      {idx + 1}
                    </Text>
                  </View>
                  <View style={s.colImg}>
                    {item.image ? (
                      <Image src={item.image} style={s.prodImg} />
                    ) : (
                      <View
                        style={[s.prodImg, { backgroundColor: c.gray100 }]}
                      />
                    )}
                  </View>
                  <View style={s.colProduct}>
                    <Text style={s.prodBrand}>{item.brand}</Text>
                    <Text style={s.prodName}>{item.name}</Text>
                  </View>
                  <View style={s.colDrawing}>
                    {item.drawingUrl ? (
                      <Link src={item.drawingUrl} style={s.drawingLink}>
                        View
                      </Link>
                    ) : (
                      <Text style={{ fontSize: 7.5, color: c.gray400, textAlign: "center" }}>—</Text>
                    )}
                  </View>
                  <View style={s.colQty}>
                    <Text>{item.quantity}</Text>
                  </View>
                  <View style={s.colPrice}>
                    <Text>{fmt(item.price)}</Text>
                  </View>
                  <View style={s.colTotal}>
                    <Text style={{ fontWeight: 700 }}>
                      {fmt(item.price * item.quantity)}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        ))}

        {/* ── Summary ── */}
        <View style={s.summaryWrap} wrap={false}>
          <View style={s.purchaseWrap}>
            <Link src={purchaseUrl} style={s.purchaseLink}>
              PURCHASE THIS SELECTION
            </Link>
          </View>

          <View style={s.summaryBox}>
            <View style={s.summaryRow}>
              <Text style={s.summaryLabel}>
                Subtotal ({totalQty} {totalQty === 1 ? "item" : "items"})
              </Text>
              <Text style={s.summaryVal}>{fmt(subtotal)}</Text>
            </View>
            <View style={s.summaryRow}>
              <Text style={s.summaryLabel}>Shipping</Text>
              <Text style={s.summaryVal}>Free</Text>
            </View>
            <View style={s.summaryRow}>
              <Text style={s.summaryLabel}>GST (10%)</Text>
              <Text style={s.summaryVal}>{fmt(gst)}</Text>
            </View>
            <View style={s.summaryDiv} />
            <View style={s.summaryRow}>
              <Text style={s.totalLabel}>Total</Text>
              <Text style={s.totalVal}>{fmt(total)}</Text>
            </View>
          </View>
        </View>

        {/* ── Footer ── */}
        <View style={s.footer} fixed>
          <Text style={s.footerTxt}>{brandName}</Text>
          <Text
            style={s.footerTxt}
            render={({ pageNumber, totalPages }) =>
              `Page ${pageNumber} of ${totalPages}`
            }
          />
        </View>
      </Page>
    </Document>
  );
}
