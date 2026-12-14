"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

const testId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
const officialId = "G-T5VPT7ECLC";
const officialHost = "www.cabanasdorio.com.br";
function allowsAnalytics() {
  return location.hostname === officialHost ||
    (["localhost", "127.0.0.1"].includes(location.hostname) && /^G-TEST[A-Z0-9]+$/.test(testId));
}
function measurementId() {
  return location.hostname === officialHost ? officialId : testId;
}
const subscribeHost = () => () => {};
const preferenceKey = "cabanas-analytics-v1";
const panelId = "cabanas-analytics-options";
const settingsEvent = "cabanas:analytics-settings";
const titles: Record<string, string> = { "/": "Início", "/galeria": "Galeria" };
type Choice = "accepted" | "declined";
type AnalyticsWindow = Window & { dataLayer?: unknown[]; [key: `ga-disable-${string}`]: boolean | undefined };
type GoogleTag = (command: string, ...parameters: unknown[]) => void;
let tag: GoogleTag | undefined;

function initialize() {
  if (tag) return tag;
  const id = measurementId();
  const w = window as unknown as AnalyticsWindow;
  w[`ga-disable-${id}`] = false;
  w.dataLayer ||= [];
  tag = function () { w.dataLayer?.push(arguments); };
  tag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  tag("set", "ads_data_redaction", true);
  tag("js", new Date());
  tag("config", id, { send_page_view: false, allow_google_signals: false,
    allow_ad_personalization_signals: false, page_location: "https://www.cabanasdorio.com.br/",
    page_referrer: "", ignore_referrer: true });
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
  return tag;
}

function forgetAnalyticsCookies() {
  const id = measurementId();
  for (const name of ["_ga", `_ga_${id.slice(2)}`]) {
    const expired = `${name}=; Path=/; Max-Age=0`;
    document.cookie = expired;
    for (const domain of [location.hostname, "cabanasdorio.com.br"]) {
      document.cookie = `${expired}; Domain=${domain}`;
    }
  }
}

export function AnalyticsSettingsLink() {
  const allowed = useSyncExternalStore(subscribeHost, allowsAnalytics, () => false);
  if (!allowed) return null;
  return (
    <button type="button" className="analytics-settings-link" aria-controls={panelId}
      onClick={() => window.dispatchEvent(new Event(settingsEvent))}>
      Privacidade e cookies
    </button>
  );
}

export function SiteAnalytics() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<Choice | "undecided" | null>(null);
  const [settings, setSettings] = useState(false);
  const activeLink = useRef<HTMLElement | null>(null);
  const lastPath = useRef<string | null>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!allowsAnalytics()) return;
    const open = () => {
      activeLink.current = document.activeElement as HTMLElement | null;
      setSettings(true);
    };
    window.addEventListener(settingsEvent, open);
    let saved: string | null = null;
    try { saved = localStorage.getItem(preferenceKey); } catch { /* storage unavailable */ }
    queueMicrotask(() => setChoice(saved === "accepted" || saved === "declined" ? saved : "undecided"));
    return () => window.removeEventListener(settingsEvent, open);
  }, []);

  useEffect(() => {
    if (settings) panel.current?.focus();
  }, [settings]);

  useEffect(() => {
    if (!allowsAnalytics() || choice !== "accepted" || !pathname || !Object.hasOwn(titles, pathname) || lastPath.current === pathname) return;
    lastPath.current = pathname;
    initialize()("event", "page_view", {
      page_location: `https://www.cabanasdorio.com.br${pathname}`,
      page_title: titles[pathname],
      page_referrer: "",
      ignore_referrer: true,
    });
  }, [choice, pathname]);

  function save(next: Choice) {
    const id = measurementId();
    let stored = false;
    try {
      localStorage.setItem(preferenceKey, next);
      stored = true;
    } catch { /* preference stays in this page only */ }
    if (next === "declined") {
      (window as unknown as AnalyticsWindow)[`ga-disable-${id}`] = true;
      forgetAnalyticsCookies();
      lastPath.current = null;
      if (tag && stored) { window.location.reload(); return; }
    } else {
      (window as unknown as AnalyticsWindow)[`ga-disable-${id}`] = false;
    }
    setChoice(next);
    setSettings(false);
    activeLink.current?.focus();
  }

  if (choice !== "undecided" && !settings) return null;
  return (
    <section className="analytics-options" id={panelId} ref={panel} tabIndex={-1}
      aria-labelledby="cabanas-analytics-title"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (choice === "undecided") save("declined");
        else { setSettings(false); activeLink.current?.focus(); }
      }}>
      <h2 id="cabanas-analytics-title">Privacidade e cookies</h2>
      <p>Com sua permissão, usamos o Google Analytics para medir visitas à página inicial e à galeria.
        A medição não inclui informações de reserva, contato ou filtros da galeria.
        Você pode recusar ou mudar sua escolha no rodapé. <a href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noreferrer">Privacidade no Google</a>.</p>
      <div className="analytics-actions">
        <button type="button" onClick={() => save("declined")}>Recusar</button>
        <button type="button" onClick={() => save("accepted")}>Aceitar medição</button>
      </div>
    </section>
  );
}
