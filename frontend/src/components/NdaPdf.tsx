import { Document, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { coverPageTerms, signatureRows, type NdaData } from "@/lib/nda";
import { parseMarkup } from "@/lib/markup";
import { ATTRIBUTION, STANDARD_TERMS_URL, STANDARD_TERMS_VERSION, standardTerms } from "@/lib/standardTerms";

const BOLD = "Times-Bold";
// Points, not a multiplier: in react-pdf 4.9 a unitless lineHeight doubles the spacing, and on the Page it hides the fixed footer.
const LINE_HEIGHT = "15pt";

const styles = StyleSheet.create({
  page: { fontFamily: "Times-Roman", fontSize: 10.5, padding: "48 56 64" },
  title: { fontFamily: BOLD, fontSize: 18, textAlign: "center", marginBottom: 14 },
  heading: { fontFamily: BOLD, fontSize: 14, textAlign: "center", marginBottom: 10 },
  paragraph: { lineHeight: LINE_HEIGHT, marginBottom: 10 },
  text: { lineHeight: LINE_HEIGHT },
  bold: { fontFamily: BOLD },
  hint: { fontFamily: "Times-Italic", color: "#64748b" },
  coverTerm: { textDecoration: "underline" },
  termBlock: { marginBottom: 8 },
  table: { borderTop: "1 solid #94a3b8", borderLeft: "1 solid #94a3b8", marginTop: 6 },
  row: { flexDirection: "row" },
  cell: { flex: 2, minHeight: 26, padding: 5, borderRight: "1 solid #94a3b8", borderBottom: "1 solid #94a3b8" },
  labelCell: { flex: 1, fontFamily: BOLD },
  headerCell: { fontFamily: BOLD, textAlign: "center" },
  section: { lineHeight: LINE_HEIGHT, marginBottom: 8, textAlign: "justify" },
  footer: {
    position: "absolute",
    bottom: 28,
    left: 56,
    right: 56,
    fontSize: 8,
    color: "#64748b",
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

function Footer() {
  return (
    <View style={styles.footer} fixed>
      <Text>{ATTRIBUTION}</Text>
      <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
    </View>
  );
}

/** PDF version of the completed Mutual NDA, mirroring NdaDocument. */
export function NdaPdf({ data }: { data: NdaData }) {
  const parties = [data.party1, data.party2];

  return (
    <Document title="Mutual Non-Disclosure Agreement" subject="Common Paper Mutual NDA">
      <Page size="LETTER" style={styles.page}>
        <Text style={styles.title}>Mutual Non-Disclosure Agreement</Text>
        <Text style={styles.paragraph}>
          This Mutual Non-Disclosure Agreement (the “MNDA”) consists of: (1) this Cover Page (“
          <Text style={styles.bold}>Cover Page</Text>”) and (2) the Common Paper Mutual NDA Standard Terms Version{" "}
          {STANDARD_TERMS_VERSION} (“<Text style={styles.bold}>Standard Terms</Text>”) identical to those posted at{" "}
          <Link src={STANDARD_TERMS_URL}>commonpaper.com/standards/mutual-nda/{STANDARD_TERMS_VERSION}</Link>. Any
          modifications of the Standard Terms should be made on the Cover Page, which will control over conflicts with
          the Standard Terms.
        </Text>

        {coverPageTerms(data).map((term) => (
          <View key={term.label} style={styles.termBlock} wrap={false}>
            <Text style={styles.text}>
              <Text style={styles.bold}>{term.label}</Text>
              {term.hint ? <Text style={styles.hint}>{`   ${term.hint}`}</Text> : null}
            </Text>
            <Text style={styles.text}>{term.value}</Text>
          </View>
        ))}

        <Text style={styles.paragraph}>
          By signing this Cover Page, each party agrees to enter into this MNDA as of the Effective Date.
        </Text>

        <View style={styles.table} wrap={false}>
          <View style={styles.row}>
            <Text style={[styles.cell, styles.labelCell]} />
            <Text style={[styles.cell, styles.headerCell]}>PARTY 1</Text>
            <Text style={[styles.cell, styles.headerCell]}>PARTY 2</Text>
          </View>
          {signatureRows.map((row) => (
            <View key={row.label} style={styles.row}>
              <Text style={[styles.cell, styles.labelCell]}>{row.label}</Text>
              {parties.map((party, i) => (
                <Text key={i} style={styles.cell}>
                  {row.key ? party[row.key] : ""}
                </Text>
              ))}
            </View>
          ))}
        </View>
        <Footer />
      </Page>

      <Page size="LETTER" style={styles.page}>
        <Text style={styles.heading}>Standard Terms</Text>
        {standardTerms.map((section, i) => (
          <Text key={section.title} style={styles.section}>
            {`${i + 1}. `}
            <Text style={styles.bold}>{section.title}</Text>
            {". "}
            {parseMarkup(section.text).map((seg, j) =>
              seg.kind === "text" ? (
                seg.value
              ) : (
                <Text key={j} style={seg.kind === "defined" ? styles.bold : styles.coverTerm}>
                  {seg.value}
                </Text>
              ),
            )}
          </Text>
        ))}
        <Footer />
      </Page>
    </Document>
  );
}
