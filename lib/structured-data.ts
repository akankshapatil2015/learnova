import { site } from "@/lib/site";

/** schema.org description of the site and the (fictional) company behind it. */
export function homeStructuredData() {
  const organizationId = `${site.url}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon.svg`,
        description: site.description,
        email: site.email,
        address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.product,
        url: site.url,
        inLanguage: "en-IN",
        publisher: { "@id": organizationId },
      },
    ],
  };
}
