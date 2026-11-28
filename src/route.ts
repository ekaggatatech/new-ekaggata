export type PageName = "home" | "about" | "insights" | "contact";

export function readRoute(): PageName {
  const path = window.location.hash.replace(/^#/, "").replace(/^\//, "").split(/[/?#]/)[0];
  if (path === "about" || path === "insights" || path === "contact") return path;
  return "home";
}
