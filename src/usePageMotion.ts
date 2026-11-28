import { useEffect } from "react";

export function usePageMotion(token = "home") {
  useEffect(() => {
    const root = document.getElementById("main");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("revealed");
          seen.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );

    const watch = (node: ParentNode) => {
      if (node instanceof HTMLElement && node.classList.contains("reveal") && !node.classList.contains("revealed")) {
        seen.observe(node);
      }
      if (node instanceof Element) {
        node.querySelectorAll<HTMLElement>(".reveal:not(.revealed)").forEach((item) => seen.observe(item));
      }
    };

    watch(root);

    const changes = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element) watch(node);
        });
      });
    });

    changes.observe(root, { childList: true, subtree: true });

    return () => {
      seen.disconnect();
      changes.disconnect();
    };
  }, [token]);
}
