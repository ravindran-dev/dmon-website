export const dynamic = "force-static";
export default function manifest() { return { name: "Dmon OS", short_name: "Dmon", start_url: "/", display: "browser" as const, background_color: "#ffe17c", theme_color: "#ffe17c", icons: [192, 512].map((s) => ({ src: `/branding/icon-${s}.png`, sizes: `${s}x${s}`, type: "image/png" })) }; }
