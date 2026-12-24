import type { Metadata } from "next";
export const SITE = "https://dmonos.tech";
export const REPO = "https://github.com/ravindran-dev/Dmon";
export const WEB_REPO = "https://github.com/ravindran-dev/dmon-website";
/** FormSubmit forwards contact messages to this address. After activation it can be replaced by the private alias FormSubmit gives. */
export const CONTACT = "https://formsubmit.co/ajax/ravindrans.dev@gmail.com";
export const DEV = {
  name: "Ravindran S", github: "https://github.com/ravindran-dev", portfolio: "https://ravindran-dev.github.io",
  linkedin: "https://www.linkedin.com/in/ravindran-s-982702327", email: "ravindrans.dev@gmail.com",
};
export function meta(title: string, description: string, path: string): Metadata {
  const full = path === "/" ? title : `${title} | Dmon OS`;
  return { title: full, description, alternates: { canonical: SITE + path },
    openGraph: { title: full, description, url: SITE + path, siteName: "Dmon OS", type: "website", images: [{ url: SITE + "/branding/og.png", width: 1200, height: 630, alt: "Dmon OS: Your desktop. Your rules." }] },
    twitter: { card: "summary_large_image", title: full, description, images: [SITE + "/branding/og.png"] } };
}
export const routes = ["/", "/features/", "/apps/", "/download/", "/install/", "/docs/", "/releases/", "/roadmap/", "/developer/", "/developer/products/", "/connect/", "/contact/", "/donate/", "/feedback/", "/issues/", "/security/", "/privacy/", "/license/"];
