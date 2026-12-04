export type PageName = "home" | "about" | "insights" | "contact" | "industries" | "services" | "ai" | "products" | "careers";

const pages: PageName[] = ["about", "insights", "contact", "industries", "services", "ai", "products", "careers"];

export function readRoute(): PageName {
  const path = window.location.hash.replace(/^#/, "").replace(/^\//, "").split(/[/?#]/)[0];
  if (pages.includes(path as PageName)) return path as PageName;
  return "home";
}
