/**
 * Structured data for search engines, rendered as a plain <script> as the
 * Next.js JSON-LD guide recommends. "<" is escaped so no value can close the
 * script tag early.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
