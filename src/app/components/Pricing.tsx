import { Check, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import NumberFlow from "@number-flow/react";
import { cn } from "./ui/utils";

const plans = [
  {
    name: "Starter",
    monthlyPrice: 5999,
    wasPrice: null,
    popular: false,
    badge: null as string | null,
    description: "Perfect for small hotels & guesthouses",
    features: [
      "Up to 20 rooms",
      "Up to 100 bookings / month",
      "Email notifications (all guest + staff alerts)",
      "Receptionist dashboard",
      "Basic admin dashboard",
      "Default guest booking portal",
      "In-app notifications with sound",
      "Email support (48hr response)",
    ],
  },
  {
    name: "Pro",
    monthlyPrice: 11999,
    wasPrice: null,
    popular: false,
    badge: null as string | null,
    description: "Best for growing hotels & resorts",
    features: [
      "Up to 75 rooms",
      "Unlimited bookings",
      "Email + WhatsApp notifications",
      "All dashboards + staff management",
      "Custom guest portal design",
      "Inventory + damage management",
      "Daily + weekly email reports",
      "In-app notifications with sound",
      "Priority support (24hr response)",
    ],
  },
  {
    name: "Business",
    monthlyPrice: 22999,
    wasPrice: null,
    popular: true,
    badge: "Most Popular" as string | null,
    description: "For large properties & multi-site chains",
    features: [
      "Up to 200 rooms",
      "Unlimited everything",
      "Email + WhatsApp notifications",
      "Fully custom branded hotel website",
      "Up to 3 properties",
      "OTA sync (Booking.com / Airbnb)",
      "Dynamic pricing engine",
      "Dedicated account manager",
      "Monthly strategy call",
      "SLA: 99.9% uptime",
      "12hr priority support",
    ],
  },
  {
    name: "Enterprise",
    monthlyPrice: 49999,
    wasPrice: null,
    popular: false,
    badge: null as string | null,
    description: "Unlimited rooms, white-label & custom everything",
    features: [
      "Unlimited rooms + properties",
      "White-label option",
      "Custom integrations",
      "AI chatbot for guests",
      "Loyalty points system",
      "On-premise deployment option",
      "Custom SLA",
      "Dedicated engineer support",
      "Custom contract",
    ],
  },
] as const;

type Period = "monthly" | "yearly";

type PricingLocale = {
  countryCode: string;
  countryName: string;
  currency: string;
  rateFromInr: number;
  multiplier: number;
  isLoading: boolean;
};

const defaultPricingLocale: PricingLocale = {
  countryCode: "IN",
  countryName: "Global",
  currency: "INR",
  rateFromInr: 1,
  multiplier: 1,
  isLoading: true,
};

const fallbackCountryCurrencies: Record<string, string> = {
  AD: "EUR",
  AE: "AED",
  AF: "AFN",
  AG: "XCD",
  AI: "XCD",
  AL: "ALL",
  AM: "AMD",
  AO: "AOA",
  AR: "ARS",
  AT: "EUR",
  AU: "AUD",
  AW: "AWG",
  AZ: "AZN",
  BA: "BAM",
  BB: "BBD",
  BD: "BDT",
  BE: "EUR",
  BF: "XOF",
  BG: "BGN",
  BH: "BHD",
  BI: "BIF",
  BJ: "XOF",
  BM: "BMD",
  BN: "BND",
  BO: "BOB",
  BR: "BRL",
  BS: "BSD",
  BT: "BTN",
  BW: "BWP",
  BY: "BYN",
  BZ: "BZD",
  CA: "CAD",
  CD: "CDF",
  CF: "XAF",
  CG: "XAF",
  CH: "CHF",
  CI: "XOF",
  CL: "CLP",
  CM: "XAF",
  CN: "CNY",
  CO: "COP",
  CR: "CRC",
  CV: "CVE",
  CY: "EUR",
  CZ: "CZK",
  DE: "EUR",
  DJ: "DJF",
  DK: "DKK",
  DM: "XCD",
  DO: "DOP",
  DZ: "DZD",
  EC: "USD",
  EE: "EUR",
  EG: "EGP",
  ER: "ERN",
  ES: "EUR",
  ET: "ETB",
  FI: "EUR",
  FJ: "FJD",
  FK: "FKP",
  FR: "EUR",
  GA: "XAF",
  GB: "GBP",
  GD: "XCD",
  GE: "GEL",
  GH: "GHS",
  GI: "GIP",
  GM: "GMD",
  GN: "GNF",
  GQ: "XAF",
  GR: "EUR",
  GT: "GTQ",
  GY: "GYD",
  HK: "HKD",
  HN: "HNL",
  HR: "EUR",
  HT: "HTG",
  HU: "HUF",
  ID: "IDR",
  IE: "EUR",
  IL: "ILS",
  IN: "INR",
  IQ: "IQD",
  IS: "ISK",
  IT: "EUR",
  JM: "JMD",
  JO: "JOD",
  JP: "JPY",
  KE: "KES",
  KG: "KGS",
  KH: "KHR",
  KM: "KMF",
  KN: "XCD",
  KR: "KRW",
  KW: "KWD",
  KY: "KYD",
  KZ: "KZT",
  LA: "LAK",
  LB: "LBP",
  LC: "XCD",
  LK: "LKR",
  LR: "LRD",
  LS: "LSL",
  LT: "EUR",
  LU: "EUR",
  LV: "EUR",
  MA: "MAD",
  MC: "EUR",
  MD: "MDL",
  ME: "EUR",
  MG: "MGA",
  MK: "MKD",
  ML: "XOF",
  MM: "MMK",
  MN: "MNT",
  MO: "MOP",
  MR: "MRU",
  MT: "EUR",
  MU: "MUR",
  MV: "MVR",
  MW: "MWK",
  MX: "MXN",
  MY: "MYR",
  MZ: "MZN",
  NA: "NAD",
  NE: "XOF",
  NG: "NGN",
  NI: "NIO",
  NL: "EUR",
  NO: "NOK",
  NP: "NPR",
  NZ: "NZD",
  OM: "OMR",
  PA: "PAB",
  PE: "PEN",
  PG: "PGK",
  PH: "PHP",
  PK: "PKR",
  PL: "PLN",
  PT: "EUR",
  PY: "PYG",
  QA: "QAR",
  RO: "RON",
  RS: "RSD",
  RW: "RWF",
  SA: "SAR",
  SB: "SBD",
  SC: "SCR",
  SE: "SEK",
  SG: "SGD",
  SI: "EUR",
  SK: "EUR",
  SL: "SLE",
  SN: "XOF",
  SR: "SRD",
  ST: "STN",
  SV: "USD",
  SZ: "SZL",
  TD: "XAF",
  TG: "XOF",
  TH: "THB",
  TJ: "TJS",
  TN: "TND",
  TO: "TOP",
  TR: "TRY",
  TT: "TTD",
  TW: "TWD",
  TZ: "TZS",
  UA: "UAH",
  UG: "UGX",
  US: "USD",
  UY: "UYU",
  UZ: "UZS",
  VC: "XCD",
  VE: "VES",
  VN: "VND",
  VU: "VUV",
  WS: "WST",
  ZA: "ZAR",
  ZM: "ZMW",
};

const zeroDecimalCurrencies = new Set(["BIF", "CLP", "DJF", "GNF", "ISK", "JPY", "KMF", "KRW", "PYG", "RWF", "UGX", "VND", "VUV", "XAF", "XOF", "XPF"]);

const fallbackRatesFromInr: Record<string, number> = {
  AED: 0.044,
  AUD: 0.018,
  BDT: 1.43,
  CAD: 0.016,
  CHF: 0.0098,
  CNY: 0.085,
  EUR: 0.01,
  GBP: 0.0088,
  HKD: 0.092,
  IDR: 195,
  JPY: 1.82,
  KES: 1.52,
  KRW: 16.9,
  LKR: 3.56,
  MYR: 0.049,
  NPR: 1.6,
  NZD: 0.02,
  PHP: 0.67,
  PKR: 3.34,
  SAR: 0.045,
  SGD: 0.015,
  THB: 0.38,
  USD: 0.012,
  ZAR: 0.21,
};

function getCurrencyFractionDigits(currency: string) {
  return zeroDecimalCurrencies.has(currency) ? 0 : 2;
}

function getFallbackRateFromInr(currency: string) {
  if (currency === "INR") return 1;
  return fallbackRatesFromInr[currency] || fallbackRatesFromInr.USD;
}

function roundLocalizedPrice(price: number, currency: string) {
  if (price < 100 && !zeroDecimalCurrencies.has(currency)) return Math.round(price * 100) / 100;
  if (price < 1000) return Math.round(price);
  return Math.round(price / 10) * 10;
}

async function detectCountry() {
  const response = await fetch("https://ipwho.is/");
  if (!response.ok) throw new Error("Unable to detect country");

  const data = await response.json();
  if (data?.success === false) throw new Error("Geo lookup failed");

  return {
    countryCode: String(data?.country_code || "IN").toUpperCase(),
    countryName: String(data?.country || "Global"),
  };
}

async function getCountryCurrency(countryCode: string) {
  const fallbackCurrency = fallbackCountryCurrencies[countryCode];
  if (fallbackCurrency) return fallbackCurrency;

  try {
    const response = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}?fields=currencies`);
    if (!response.ok) throw new Error("Unable to detect currency");

    const data = await response.json();
    const currencies = Array.isArray(data) ? data[0]?.currencies : data?.currencies;
    const [currency] = Object.keys(currencies || {});

    return currency || fallbackCountryCurrencies[countryCode] || "USD";
  } catch {
    return fallbackCountryCurrencies[countryCode] || "USD";
  }
}

async function getRateFromInr(currency: string) {
  if (currency === "INR") return 1;

  const rateLoaders = [
    async () => {
      const response = await fetch("https://open.er-api.com/v6/latest/INR");
      if (!response.ok) throw new Error("Unable to load exchange rates");

      const data = await response.json();
      return Number(data?.rates?.[currency]);
    },
    async () => {
      const response = await fetch("https://api.exchangerate-api.com/v4/latest/INR");
      if (!response.ok) throw new Error("Unable to load backup exchange rates");

      const data = await response.json();
      return Number(data?.rates?.[currency]);
    },
    async () => {
      const response = await fetch("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/inr.json");
      if (!response.ok) throw new Error("Unable to load currency-api rates");

      const data = await response.json();
      return Number(data?.inr?.[currency.toLowerCase()]);
    },
  ];

  for (const loadRate of rateLoaders) {
    try {
      const rate = await loadRate();
      if (Number.isFinite(rate) && rate > 0) return rate;
    } catch {
      // Try the next exchange-rate provider before falling back.
    }
  }

  return getFallbackRateFromInr(currency);
}

function getInternationalMultiplier(countryCode: string) {
  return countryCode === "IN" ? 1 : 2;
}

function useGeoPricing() {
  const [locale, setLocale] = useState<PricingLocale>(defaultPricingLocale);

  useEffect(() => {
    let isMounted = true;

    async function loadGeoPricing() {
      try {
        const detectedCountry = await detectCountry();
        const isIndia = detectedCountry.countryCode === "IN";
        const currency = isIndia ? "INR" : "USD";
        const rateFromInr = await getRateFromInr(currency);

        if (!isMounted) return;

        setLocale({
          ...detectedCountry,
          currency,
          rateFromInr,
          multiplier: getInternationalMultiplier(detectedCountry.countryCode),
          isLoading: false,
        });
      } catch {
        if (!isMounted) return;
        setLocale({ ...defaultPricingLocale, isLoading: false });
      }
    }

    loadGeoPricing();

    return () => {
      isMounted = false;
    };
  }, []);

  return locale;
}

function PricingSwitch({ value, onChange }: { value: Period; onChange: (v: Period) => void }) {
  return (
    <div className="flex justify-center">
      <div className="flex w-fit rounded-full bg-neutral-50 border border-neutral-200 p-1">
        {(["monthly", "yearly"] as Period[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            className={cn(
              "relative h-9 rounded-full px-5 text-sm font-medium transition-colors",
              value === p ? "text-black" : "text-neutral-400 hover:text-black",
            )}
          >
            {value === p && (
              <motion.span
                layoutId="pricing-switch"
                className="absolute inset-0 rounded-full border border-neutral-300 bg-gradient-to-b from-neutral-200 to-neutral-100 shadow-sm"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              {p === "monthly" ? (
                "Monthly"
              ) : (
                <>
                  Yearly
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    Save 2 months
                  </span>
                </>
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Pricing() {
  const [period, setPeriod] = useState<Period>("monthly");
  const pricingLocale = useGeoPricing();
  const fractionDigits = getCurrencyFractionDigits(pricingLocale.currency);
  const priceFormat = useMemo(
    () => ({
      style: "currency" as const,
      currency: pricingLocale.currency,
      currencyDisplay: "narrowSymbol" as const,
      useGrouping: true,
      maximumFractionDigits: fractionDigits,
    }),
    [fractionDigits, pricingLocale.currency],
  );

  const displayPlans = useMemo(
    () =>
      plans.map((p) => ({
        ...p,
        price:
          p.monthlyPrice == null
            ? null
            : period === "yearly"
              ? p.monthlyPrice * 10
              : p.monthlyPrice,
        perLabel: p.monthlyPrice == null ? "" : period === "yearly" ? "/yr" : "/mo",
      })),
    [period],
  );

  const getLocalizedPrice = (inrPrice: number) =>
    roundLocalizedPrice(
      inrPrice * pricingLocale.multiplier * pricingLocale.rateFromInr,
      pricingLocale.currency,
    );

  return (
    <section id="pricing" className="px-4 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-14">
          <div>
            <div className="inline-block rounded-full border border-neutral-200/80 bg-neutral-100/60 px-4 py-1 text-xs uppercase tracking-[0.4em] text-neutral-500 mb-5">
              Pricing
            </div>
            <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-neutral-950 leading-tight mb-3">
              Simple, transparent pricing
            </h2>
            <p className="text-neutral-500 text-base">
              {pricingLocale.isLoading
                ? "Detecting local pricing..."
                : `${pricingLocale.countryCode === "IN" ? "Local" : pricingLocale.countryName} pricing · ${pricingLocale.currency} · Powered by Razorpay`}
            </p>
          </div>
          <PricingSwitch value={period} onChange={setPeriod} />
        </div>

        {/* Cards — 2 col on md, 4 col on xl */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5 items-start">
          {displayPlans.map((plan) => {
            const isEnterprise = plan.name === "Enterprise";
            const isPro = plan.popular;

            return (
              <div
                key={plan.name}
                className={cn(
                  "relative flex flex-col rounded-2xl border p-7 transition-all",
                  isPro
                    ? "bg-neutral-950 border-neutral-800 text-white shadow-2xl xl:-translate-y-4"
                    : isEnterprise
                      ? "bg-neutral-50 border-neutral-200 border-dashed text-neutral-950"
                      : "bg-white border-neutral-200 text-neutral-950 shadow-sm",
                )}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white border border-neutral-200 px-3 py-1 text-xs font-semibold text-neutral-900 shadow-sm">
                      <Zap className="w-3 h-3 fill-amber-400 text-amber-400" />
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Plan name + description */}
                <div className="mb-5">
                  <h3 className="text-base font-semibold mb-1 uppercase tracking-[0.15em]">
                    {plan.name}
                  </h3>
                  <p className={cn("text-xs leading-relaxed", isPro ? "text-neutral-400" : "text-neutral-500")}>
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-6 pb-6 border-b border-current/10">
                  {isEnterprise ? (
                    <>
                      <div className="text-sm text-neutral-500 mb-1">Starting at</div>
                      <div className="flex items-baseline gap-1 mb-1">
                        <span className="text-3xl font-semibold">
                          <NumberFlow
                            key={`${pricingLocale.currency}-${plan.name}`}
                            value={getLocalizedPrice(plan.price ?? 0)}
                            format={priceFormat}
                            className="text-3xl font-semibold"
                          />
                        </span>
                        <span className="text-sm text-neutral-500">{plan.perLabel}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-baseline gap-1 mb-1">
                        <span className="text-3xl font-semibold">
                          <NumberFlow
                            key={`${pricingLocale.currency}-${plan.name}`}
                            value={getLocalizedPrice(plan.price ?? 0)}
                            format={priceFormat}
                            className="text-3xl font-semibold"
                          />
                        </span>
                        <span className={cn("text-sm", isPro ? "text-neutral-400" : "text-neutral-500")}>
                          {plan.perLabel}
                        </span>
                      </div>
                      {period === "yearly" && (
                        <p className={cn("text-xs", isPro ? "text-neutral-500" : "text-neutral-400")}>
                          Billed annually · 2 months free
                        </p>
                      )}
                    </>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f: string) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                          isPro
                            ? "bg-neutral-700 text-white"
                            : isEnterprise
                              ? "bg-neutral-200 text-neutral-700"
                              : "bg-neutral-100 border border-neutral-200 text-neutral-700",
                        )}
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      <span className={cn("text-xs leading-relaxed", isPro ? "text-neutral-300" : "text-neutral-600")}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  disabled
                  className={cn(
                    "w-full rounded-xl py-3 text-sm font-semibold cursor-not-allowed opacity-50 transition-all duration-200",
                    isPro ? "bg-white text-neutral-900" : "bg-neutral-950 text-white",
                  )}
                >
                  Coming Soon
                </button>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-neutral-400 mt-10">
          Launching soon · All plans include 14-day free trial · Auto-renews via Razorpay · Cancel anytime
        </p>
      </div>
    </section>
  );
}
