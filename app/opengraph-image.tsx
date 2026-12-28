import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import BrandMark from "@/lib/og/BrandMark";
import { site } from "@/lib/site";

// The preview shown when the site is shared on LinkedIn, WhatsApp, Slack or X.
// Rendered once at build time; Next.js adds the og:image and twitter:image tags.
export const alt = `${site.product}: upskill your teams for what’s next. A cohort dashboard shows skill progress.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const brand = { 50: "#eef2ff", 100: "#e0e7ff", 500: "#6366f1", 600: "#4f46e5", 700: "#4338ca" };
const slate = { 100: "#f1f5f9", 500: "#64748b", 600: "#475569", 700: "#334155", 950: "#020617" };

const skills = [
  { label: "SQL & data modelling", value: 82 },
  { label: "Dashboards", value: 68 },
  { label: "Data storytelling", value: 54 },
];

export default async function OpengraphImage() {
  // Static TTFs: next/og can't use next/font or variable fonts.
  const [bold, medium] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Geist-Bold.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Geist-Medium.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: brand[50],
          backgroundImage: `radial-gradient(circle at 100% 0%, ${brand[100]} 0%, ${brand[50]} 60%)`,
          fontFamily: "Geist",
          color: slate[950],
        }}
      >
        {/* Left: brand and promise */}
        <div style={{ display: "flex", flexDirection: "column", width: 600, height: "100%", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <BrandMark size={60} />
            <span style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>{site.name}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: brand[700] }}>
              Corporate training
            </span>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 18, fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2.5 }}>
              <span>Upskill your teams</span>
              <span style={{ display: "flex" }}>
                for&nbsp;<span style={{ color: brand[600] }}>what’s next</span>
              </span>
            </div>
            <span style={{ marginTop: 24, fontSize: 27, fontWeight: 500, lineHeight: 1.4, color: slate[700] }}>
              Live, practitioner-led programs in AI, data, product and leadership.
            </span>
          </div>

          <span style={{ fontSize: 22, fontWeight: 500, color: slate[600] }}>{site.url.replace("https://", "")}</span>
        </div>

        {/* Right: a smaller version of the hero's cohort dashboard */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 400,
            padding: 34,
            borderRadius: 32,
            backgroundColor: "#ffffff",
            boxShadow: "0 30px 60px -20px rgba(49, 46, 129, 0.25)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: slate[500] }}>
                Cohort 7 · Week 6
              </span>
              <span style={{ marginTop: 6, fontSize: 26, fontWeight: 700 }}>Data &amp; Analytics</span>
            </div>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: "#ecfdf5",
                color: "#047857",
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: "#10b981" }} />
              Live
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 30 }}>
            {skills.map((skill) => (
              <div key={skill.label} style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18 }}>
                  <span style={{ fontWeight: 500, color: slate[700] }}>{skill.label}</span>
                  <span style={{ fontWeight: 700 }}>{skill.value}%</span>
                </div>
                <div style={{ display: "flex", marginTop: 10, height: 12, borderRadius: 999, backgroundColor: slate[100] }}>
                  <div
                    style={{
                      width: `${skill.value}%`,
                      borderRadius: 999,
                      backgroundImage: `linear-gradient(90deg, ${brand[500]}, ${brand[600]})`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 30,
              paddingTop: 22,
              borderTop: `2px solid ${slate[100]}`,
            }}
          >
            <span style={{ fontSize: 17, fontWeight: 500, color: slate[600] }}>Avg. assessment score</span>
            <span style={{ fontSize: 30, fontWeight: 700, color: "#047857" }}>+31%</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: bold, weight: 700, style: "normal" },
        { name: "Geist", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
