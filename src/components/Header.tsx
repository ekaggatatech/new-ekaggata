import { useEffect, useRef, useState } from "react";
import { megaMenus } from "../content";

const links = [
  { label: "About Us", href: "#/about" },
  { label: "Insights", href: "#/insights" },
  { label: "Careers", href: "#/careers" },
  { label: "Life at Ekaggata", href: "#/life" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const suppress = useRef<string | null>(null);
  const hideTimer = useRef<number | null>(null);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const triggerRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const clearHideTimer = () => {
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  const showMenu = (id: string) => {
    clearHideTimer();
    if (suppress.current === id) return;
    setOpenMenu(id);
  };

  const hideMenu = (id: string, immediate = false) => {
    clearHideTimer();
    if (suppress.current === id) suppress.current = null;
    if (immediate) {
      setOpenMenu((current) => (current === id ? null : current));
      return;
    }
    hideTimer.current = window.setTimeout(() => {
      setOpenMenu((current) => (current === id ? null : current));
      hideTimer.current = null;
    }, 150);
  };

  const closeMenu = (id: string) => {
    clearHideTimer();
    suppress.current = id;
    setOpenMenu(null);
    triggerRefs.current[id]?.focus();
  };

  const follow = () => {
    clearHideTimer();
    setOpen(false);
    setOpenMenu(null);
  };

  useEffect(() => () => clearHideTimer(), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu(openMenu);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openMenu]);

  return (
    <header className={open ? "site-header open" : scrolled ? "site-header scrolled" : "site-header"} id="top">
      <div className="header-inner">
        <a className="logo" href="#top" onClick={() => setOpen(false)}>
          <img src="/ekaggata-logo.webp" alt="Ekaggata — think beyond" width={955} height={345} />
        </a>
        <nav className="nav" aria-label="Primary">
          {megaMenus.map((menu) => (
            <div
              className={openMenu === menu.id ? "nav-item nav-mega open" : "nav-item nav-mega"}
              key={menu.id}
              ref={(node) => {
                itemRefs.current[menu.id] = node;
              }}
              onMouseEnter={() => showMenu(menu.id)}
              onMouseLeave={() => hideMenu(menu.id)}
              onFocus={() => showMenu(menu.id)}
              onBlur={(event) => {
                if (suppress.current === menu.id) return;
                if (!itemRefs.current[menu.id]?.contains(event.relatedTarget as Node | null)) hideMenu(menu.id, true);
              }}
            >
              <a
                className="nav-link"
                href={menu.href}
                ref={(node) => {
                  triggerRefs.current[menu.id] = node;
                }}
                aria-expanded={openMenu === menu.id}
                aria-controls={menu.id}
              >
                {menu.label} <i className="caret" aria-hidden="true" />
              </a>
              <div className="mega" id={menu.id} role="region" aria-label={menu.label}>
                <div className="mega-bar">
                  <p className="eyebrow">{menu.eyebrow}</p>
                  <button className="mega-close" type="button" onClick={() => closeMenu(menu.id)}>
                    Close <span aria-hidden="true">×</span>
                  </button>
                </div>
                <div className="mega-body">
                  <a className="mega-lead" href={menu.href} onClick={follow}>
                    <strong>{menu.title}</strong>
                    <p>{menu.text}</p>
                    <span>{menu.cta}</span>
                  </a>
                  <div className="mega-cards">
                    {menu.items.map((item) => (
                      <a className="mega-card" href={item.href} key={item.title} onClick={follow}>
                        <strong>{item.title}</strong>
                        <span>{item.text}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {links.map((link) => (
            <a className="nav-link" key={link.label} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary" href="#/contact">
          Let&apos;s Connect
        </a>
        <button className="menu-button" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
