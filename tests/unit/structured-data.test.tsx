import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import JsonLd from "@/components/common/JsonLd";
import { site } from "@/lib/site";
import { homeStructuredData } from "@/lib/structured-data";

const scriptBody = (html: string) => html.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "");

describe("JsonLd", () => {
  it("cannot be broken out of by a value containing </script>", () => {
    const hostile = { name: "</script><script>alert(1)</script>" };
    const html = renderToStaticMarkup(<JsonLd data={hostile} />);

    expect(html.match(/<\/script>/g)).toHaveLength(1);
    expect(html).not.toContain("<script>alert");
    // Escaping keeps the JSON itself intact.
    expect(JSON.parse(scriptBody(html))).toEqual(hostile);
  });
});

describe("homeStructuredData", () => {
  it("describes the organization and website with absolute production URLs", () => {
    const data = homeStructuredData();
    const [organization, website] = data["@graph"];

    expect(organization).toMatchObject({ "@type": "Organization", name: site.name, url: site.url });
    expect(organization.logo).toBe(`${site.url}/icon.svg`);
    expect(website.publisher).toEqual({ "@id": organization["@id"] });
    expect(site.url).toMatch(/^https:\/\/[^/]+$/);
  });
});
