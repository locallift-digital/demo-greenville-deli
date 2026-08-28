"use client";

import { Button, ButtonLink, Arrow, StatusPill } from "@locallift/ui";
import { FormEvent, ReactNode, createContext, useContext, useEffect, useMemo, useState } from "react";

export const DEMO_DISCLAIMER = "Independent website concept created by LocalLift Digital. This is not the official website of the business. No real orders or payments can be processed.";
export const SAMPLE_MENU_NOTICE = "Sample menu layout — final items and prices must be confirmed by the restaurant.";
export const CHECKOUT_NOTICE = "Demo only — no order has been placed and no payment has been taken.";

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  description?: string;
  price: number | null;
  pricePrefix?: string;
  sourceLabel: string;
  verified: boolean;
};

export type BusinessConfig = {
  slug: string;
  leadId: string;
  variant: "hoi" | "sunny" | "artisan" | "nicos" | "nofilter" | "greenville" | "amber" | "aon" | "birds" | "edge";
  name: string;
  shortName: string;
  category: string;
  location: string;
  address: string;
  phone?: string;
  phoneNote?: string;
  email: string;
  hours: string[];
  hoursStatus: "confirmed" | "third-party" | "unknown";
  mapUrl: string;
  socialLinks: { label: string; url: string }[];
  eyebrow: string;
  headline: string;
  intro: string;
  story: string[];
  proof: string[];
  serviceCards: { title: string; text: string; status?: string }[];
  menuStatus: "verified-subset" | "sample";
  menuSource: string;
  menu: MenuItem[];
  gallery: { title: string; prompt: string }[];
  designNote: string;
  heroArtLabel?: string;
  homeSectionTitle?: string;
  menuPageTitle?: string;
  menuPageIntro?: string;
};

type CartLine = { id: string; quantity: number };
type CartValue = {
  lines: CartLine[];
  count: number;
  add: (id: string) => void;
  change: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartValue | null>(null);

function CartProvider({ storageKey, children }: { storageKey: string; children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        setLines(parsed.filter((line): line is CartLine => {
          if (!line || typeof line !== "object") return false;
          const item = line as Partial<CartLine>;
          return typeof item.id === "string" && Number.isInteger(item.quantity) && Number(item.quantity) > 0 && Number(item.quantity) < 100;
        }));
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    }
    setReady(true);
  }, [storageKey]);

  useEffect(() => {
    if (ready) window.localStorage.setItem(storageKey, JSON.stringify(lines));
  }, [lines, ready, storageKey]);

  const value = useMemo<CartValue>(() => ({
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    add: (id) => setLines((current) => current.some((line) => line.id === id)
      ? current.map((line) => line.id === id ? { ...line, quantity: Math.min(99, line.quantity + 1) } : line)
      : [...current, { id, quantity: 1 }]),
    change: (id, quantity) => setLines((current) => quantity <= 0
      ? current.filter((line) => line.id !== id)
      : current.map((line) => line.id === id ? { ...line, quantity: Math.min(99, quantity) } : line)),
    remove: (id) => setLines((current) => current.filter((line) => line.id !== id)),
    clear: () => setLines([]),
  }), [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("Cart must be used inside CartProvider");
  return cart;
}

const NAV = [
  ["Home", "/"],
  ["Menu", "/menu"],
  ["About", "/about"],
  ["Gallery", "/gallery"],
  ["Contact & location", "/contact"],
] as const;

function Header({ config, path }: { config: BusinessConfig; path: string }) {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  return <>
    <div className="concept-banner"><span aria-hidden="true">●</span>{DEMO_DISCLAIMER}</div>
    <header className="site-header">
      <div className="shell header-inner">
        <a href="/" className="wordmark" aria-label={`${config.name} concept home`}>
          <span className="wordmark-badge" aria-hidden="true">{config.shortName.slice(0, 2).toUpperCase()}</span>
          <span><strong>{config.shortName}</strong><small>{config.category} · concept</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV.map(([label, href]) => <a key={href} className={path === href ? "active" : ""} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="cart-chip" href="/cart" aria-label={`Demo cart with ${count} items`}>Bag <span>{count}</span></a>
          <button className="menu-toggle" type="button" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? "×" : "☰"}</button>
        </div>
      </div>
      {open && <nav className="mobile-menu shell" aria-label="Mobile navigation">
        {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        <a href="/cart">Demo cart ({count})</a>
      </nav>}
    </header>
  </>;
}

function Footer({ config }: { config: BusinessConfig }) {
  return <footer className="site-footer">
    <div className="shell footer-grid">
      <div><span className="eyebrow">Independent concept</span><h2>{config.name}</h2><p>{DEMO_DISCLAIMER}</p></div>
      <div><h3>Explore</h3>{NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
      <div><h3>Visit</h3><p>{config.address}</p><a href={config.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps <Arrow /></a></div>
    </div>
    <div className="shell footer-bottom"><span>Concept by LocalLift Digital</span><span>Private outreach preview · noindex</span></div>
  </footer>;
}

function PageHero({ kicker, title, children }: { kicker: string; title: string; children: ReactNode }) {
  return <section className="page-hero"><div className="shell"><span className="eyebrow">{kicker}</span><h1>{title}</h1><p>{children}</p></div></section>;
}

function ArtPanel({ label, index = 0 }: { label: string; index?: number }) {
  return <div className={`art-panel art-${index % 5}`} role="img" aria-label={`Temporary concept artwork: ${label}`}>
    <span className="art-orbit" aria-hidden="true" />
    <strong>{label}</strong>
    <small>Temporary concept artwork</small>
  </div>;
}

function MenuCard({ item }: { item: MenuItem }) {
  const cart = useCart();
  return <article className="menu-card">
    <div className="menu-card-art"><span>{item.category.slice(0, 1)}</span><small>Visual placeholder</small></div>
    <div className="menu-card-body">
      <div className="menu-meta"><StatusPill tone={item.verified ? "good" : "warn"}>{item.verified ? "Source-verified" : "Sample only"}</StatusPill><strong>{item.price === null ? "Price TBC" : `${item.pricePrefix ?? ""}€${item.price.toFixed(2)}`}</strong></div>
      <h3>{item.name}</h3>
      {item.description && <p>{item.description}</p>}
      <small>{item.sourceLabel}</small>
      <Button className="button-primary" onClick={() => cart.add(item.id)}>Add to demo cart</Button>
    </div>
  </article>;
}

function MenuPanel({ config, limit }: { config: BusinessConfig; limit?: number }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(config.menu.map((item) => item.category))];
  const visible = config.menu.filter((item) => (category === "All" || item.category === category) && (!search || item.name.toLowerCase().includes(search.toLowerCase()))).slice(0, limit);
  return <>
    {config.menuStatus === "sample" && <div className="sample-notice"><strong>Menu content status</strong><p>{SAMPLE_MENU_NOTICE}</p></div>}
    {config.menuStatus === "verified-subset" && <div className="sample-notice verified"><strong>Source-verified menu preview</strong><p>These names or service categories were checked against {config.menuSource}. Any price shown as TBC, the complete menu and allergen information still require owner approval before publication.</p></div>}
    {!limit && <div className="menu-tools">
      {config.menuStatus === "verified-subset" ? <label><span className="sr-only">Search menu</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search verified menu…" /></label> : <p>Search will be enabled when the final menu is supplied.</p>}
      <div className="category-tabs" aria-label="Menu categories">{categories.map((item) => <button type="button" className={item === category ? "active" : ""} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div>
    </div>}
    <div className="menu-grid">{visible.map((item) => <MenuCard key={item.id} item={item} />)}</div>
  </>;
}

function Home({ config }: { config: BusinessConfig }) {
  return <main id="main">
    <section className="hero">
      <div className="hero-pattern" aria-hidden="true" />
      <div className="shell hero-grid">
        <div className="hero-copy"><span className="eyebrow">{config.eyebrow}</span><h1>{config.headline}</h1><p>{config.intro}</p><div className="hero-actions"><ButtonLink className="button-primary" href="/menu">Explore the menu</ButtonLink><ButtonLink className="button-secondary" href="/contact">Plan a visit</ButtonLink></div><div className="proof-row">{config.proof.map((item) => <span key={item}>{item}</span>)}</div></div>
        <ArtPanel label={config.heroArtLabel ?? (config.variant === "artisan" ? "Baked with care" : config.variant === "hoi" ? "Finglas favourite" : config.variant === "nofilter" ? "Lunch, unfiltered" : config.variant === "sunny" ? "Good morning" : "Your local table")} />
      </div>
    </section>
    <section className="section"><div className="shell"><div className="section-heading"><span className="eyebrow">What this concept solves</span><h2>{config.homeSectionTitle ?? "Everything useful, one easy tap away."}</h2><p>A clear path from discovery to menu, visit details and a future direct-order experience.</p></div><div className="service-grid">{config.serviceCards.map((card, index) => <article key={card.title}><span>0{index + 1}</span><h3>{card.title}</h3><p>{card.text}</p>{card.status && <StatusPill tone="warn">{card.status}</StatusPill>}</article>)}</div></div></section>
    <section className="section section-tint"><div className="shell"><div className="section-heading row"><div><span className="eyebrow">Menu preview</span><h2>{config.menuStatus === "sample" ? "A flexible menu structure." : "A faster way to find a favourite."}</h2></div><ButtonLink className="button-secondary" href="/menu">View all</ButtonLink></div><MenuPanel config={config} limit={6} /></div></section>
    <section className="section story-slice"><div className="shell story-grid"><ArtPanel label="Owner photography goes here" index={2} /><div><span className="eyebrow">A local story</span><h2>Designed around {config.location}.</h2><p>{config.story[0]}</p><ButtonLink className="button-secondary" href="/about">Read the concept story</ButtonLink></div></div></section>
    <section className="section visit-slice"><div className="shell visit-grid"><div><span className="eyebrow">Find us</span><h2>{config.address}</h2><p>{config.hoursStatus === "confirmed" ? "Opening hours are confirmed by an official source." : "Opening hours shown in this concept require confirmation by the business owner."}</p></div><div className="visit-actions"><ButtonLink className="button-primary" href={config.mapUrl} target="_blank" rel="noreferrer">Open Google Maps</ButtonLink><ButtonLink className="button-secondary" href="/contact">Contact details</ButtonLink></div></div></section>
  </main>;
}

function MenuPage({ config }: { config: BusinessConfig }) {
  return <main id="main"><PageHero kicker="Demo menu" title={config.menuPageTitle ?? "Choose your next favourite."}>{config.menuPageIntro ?? "A clean, searchable menu designed for quick decisions on any screen."}</PageHero><section className="section section-tint"><div className="shell"><MenuPanel config={config} /></div></section></main>;
}

function About({ config }: { config: BusinessConfig }) {
  return <main id="main"><PageHero kicker="About the concept" title={`A stronger digital home for ${config.shortName}.`}>This independent concept translates publicly available business information into a clearer customer journey.</PageHero><section className="section"><div className="shell story-grid"><div>{config.story.map((paragraph) => <p className="lead-copy" key={paragraph}>{paragraph}</p>)}<div className="source-note"><strong>Accuracy note</strong><p>No unverified origin story has been invented. Business history and owner voice must be supplied or approved before publication.</p></div></div><ArtPanel label={config.designNote} index={3} /></div></section><section className="section section-tint"><div className="shell"><div className="section-heading"><span className="eyebrow">Services</span><h2>Built to answer practical questions.</h2></div><div className="service-grid">{config.serviceCards.map((card) => <article key={card.title}><h3>{card.title}</h3><p>{card.text}</p></article>)}</div></div></section></main>;
}

function Gallery({ config }: { config: BusinessConfig }) {
  return <main id="main"><PageHero kicker="Gallery direction" title="Real food deserves real photography.">Temporary artwork shows the intended pacing only. No third-party restaurant photographs are reproduced.</PageHero><section className="section"><div className="shell gallery-grid">{config.gallery.map((item, index) => <article key={item.title} className={`gallery-item gallery-${index}`}><ArtPanel label={item.title} index={index} /><p>{item.prompt}</p></article>)}</div><div className="shell source-note"><strong>Before launch</strong><p>Replace every panel with owner-approved photography listed in IMAGE_REPLACEMENT_LIST.md.</p></div></section></main>;
}

function Contact({ config }: { config: BusinessConfig }) {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSent(true); }
  return <main id="main"><PageHero kicker="Contact & location" title={`Visit ${config.shortName}.`}>Verified public details are separated from information that still needs owner confirmation.</PageHero><section className="section section-tint"><div className="shell contact-grid"><div className="contact-cards">
    <article><span className="eyebrow">Address</span><h2>{config.address}</h2><ButtonLink className="button-secondary" href={config.mapUrl} target="_blank" rel="noreferrer">Open Google Maps</ButtonLink></article>
    <article><span className="eyebrow">Contact</span>{config.phone ? <p>{config.phone}</p> : <p>{config.phoneNote ?? "To be confirmed by the business owner"}</p>}<p>{config.email}</p><small>Displayed for review only — no call or email action is connected.</small>{config.socialLinks.map((link) => <p key={link.url}><a href={link.url} target="_blank" rel="noreferrer">{link.label} <Arrow /></a></p>)}</article>
    <article><span className="eyebrow">Hours</span>{config.hours.map((line) => <p key={line}>{line}</p>)}<StatusPill tone={config.hoursStatus === "confirmed" ? "good" : "warn"}>{config.hoursStatus === "confirmed" ? "Official source" : "Owner confirmation needed"}</StatusPill></article>
  </div><form className="demo-form" onSubmit={submit}><span className="eyebrow">Form preview</span><h2>Send an enquiry</h2><p>This form is deliberately disconnected and stores no data.</p><label>Name<input name="name" required /></label><label>Email<input name="email" type="email" required /></label><label>Message<textarea name="message" rows={4} required /></label><Button className="button-primary" type="submit">Preview form response</Button>{sent && <div className="form-result" role="status">Demo only — your message has not been sent or stored.</div>}</form></div></section></main>;
}

function CartPage({ config }: { config: BusinessConfig }) {
  const cart = useCart();
  const items = cart.lines.map((line) => ({ line, item: config.menu.find((item) => item.id === line.id) })).filter((entry): entry is { line: CartLine; item: MenuItem } => Boolean(entry.item));
  const total = items.reduce((sum, entry) => sum + (entry.item.price ?? 0) * entry.line.quantity, 0);
  return <main id="main"><PageHero kicker="Demo cart" title="Your preview order.">Stored only in this browser. It is never sent to the business.</PageHero><section className="section section-tint"><div className="shell cart-layout"><div className="cart-list">{items.length === 0 ? <div className="empty-cart"><h2>Your demo cart is empty.</h2><ButtonLink className="button-primary" href="/menu">Browse menu</ButtonLink></div> : items.map(({ item, line }) => <article className="cart-line" key={item.id}><div><StatusPill tone={item.verified ? "good" : "warn"}>{item.category}</StatusPill><h3>{item.name}</h3><button type="button" onClick={() => cart.remove(item.id)}>Remove</button></div><div className="quantity"><button type="button" onClick={() => cart.change(item.id, line.quantity - 1)} aria-label={`Decrease ${item.name}`}>−</button><span>{line.quantity}</span><button type="button" onClick={() => cart.change(item.id, line.quantity + 1)} aria-label={`Increase ${item.name}`}>+</button></div><strong>{item.price === null ? "Price TBC" : `€${(item.price * line.quantity).toFixed(2)}`}</strong></article>)}</div><aside className="summary-card"><span className="eyebrow">Demo summary</span><h2>{items.length} {items.length === 1 ? "item" : "items"}</h2><div className="summary-row"><span>Priced-item subtotal</span><strong>€{total.toFixed(2)}</strong></div><p>Delivery, collection and payment are not connected. Unpriced sample items are excluded from the total.</p><ButtonLink className="button-primary full" href="/checkout">Continue to demo checkout</ButtonLink>{items.length > 0 && <button className="clear-link" type="button" onClick={cart.clear}>Clear demo cart</button>}</aside></div></section></main>;
}

function Checkout() {
  const cart = useCart();
  const [message, setMessage] = useState(false);
  return <main id="main"><PageHero kicker="Demo checkout" title="Collection or delivery — preview only.">No order destination, payment provider or customer database is connected.</PageHero><section className="section section-tint"><div className="shell checkout-card"><div className="checkout-options"><span className="eyebrow">Fulfilment preview</span><h2>How would you like it?</h2><label><input type="radio" name="method" defaultChecked /> Collection <small>Timing to be configured by the owner</small></label><label><input type="radio" name="method" /> Delivery <small>Area and fees to be configured by the owner</small></label></div><div className="checkout-action"><StatusPill tone="warn">Demo mode</StatusPill><h2>{cart.count} items in preview</h2><p>No personal details are requested and no payment form is present.</p><Button className="button-primary full" type="button" onClick={() => setMessage(true)}>Complete demo checkout</Button>{message && <div className="form-result" role="status">{CHECKOUT_NOTICE}</div>}</div></div></section></main>;
}

function MobileDock({ count }: { count: number }) {
  return <nav className="mobile-dock" aria-label="Quick navigation"><a href="/menu">Menu</a><a className="dock-primary" href="/cart">Demo bag · {count}</a><a href="/contact">Visit</a></nav>;
}

function SiteBody({ config, path }: { config: BusinessConfig; path: string }) {
  const cart = useCart();
  let page: ReactNode;
  switch (path) {
    case "/menu": page = <MenuPage config={config} />; break;
    case "/about": page = <About config={config} />; break;
    case "/gallery": page = <Gallery config={config} />; break;
    case "/contact": page = <Contact config={config} />; break;
    case "/cart": page = <CartPage config={config} />; break;
    case "/checkout": page = <Checkout />; break;
    default: page = <Home config={config} />;
  }
  return <div className={`demo-site variant-${config.variant}`}><a className="skip-link" href="#main">Skip to content</a><Header config={config} path={path} />{page}<Footer config={config} /><MobileDock count={cart.count} /></div>;
}

export function DemoSite({ config, path }: { config: BusinessConfig; path: string }) {
  return <CartProvider storageKey={`locallift-${config.slug}-demo-cart-v1`}><SiteBody config={config} path={path} /></CartProvider>;
}
