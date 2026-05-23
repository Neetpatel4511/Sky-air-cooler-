import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import {
  AirVent,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  CircuitBoard,
  Clock3,
  Factory,
  Fan,
  FileDown,
  Gauge,
  Grid3X3,
  Headphones,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Star,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import "./styles.css";

gsap.registerPlugin(ScrollTrigger);

const phone = "+91 98765 43210";
const email = "info@skyaircoolerpunjab.com";
const whatsapp = "https://wa.me/919876543210?text=Hello%20SKY%20AIR%20COOLER%2C%20I%20need%20an%20industrial%20cooling%20quote.";
const whatsappNumber = "919876543210";

const leadMessageUrl = (message) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
const emailLeadUrl = (subject, body) => `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const productWhatsappUrl = (productName) => leadMessageUrl(`Hello SKY AIR COOLER, I am interested in ${productName}. Please share price, availability, installation support, and best recommendation for my site.`);
const leadSheetEndpoint = import.meta.env.VITE_GOOGLE_SHEETS_WEB_APP_URL || "";
const leadColumns = ["timestamp", "source", "name", "phone", "email", "product", "quantity", "industry", "area", "requirementType", "budget", "requirement", "details", "pageUrl", "whatsappMessage"];

function makeLeadPayload(source, values) {
  const base = {
    timestamp: new Date().toISOString(),
    source,
    pageUrl: window.location.href,
  };
  return leadColumns.reduce((payload, key) => {
    payload[key] = values[key] ?? base[key] ?? "";
    return payload;
  }, {});
}

async function saveLeadToSheet(payload) {
  if (!leadSheetEndpoint) {
    return { ok: false, message: "Google Sheet endpoint not connected yet." };
  }
  await fetch(leadSheetEndpoint, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
  return { ok: true, message: "Lead sent to Google Sheet CRM." };
}

const routes = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/products", label: "Products" },
  { path: "/cooling-calculator", label: "Cooling Calculator" },
  { path: "/industries", label: "Industries" },
  { path: "/installations", label: "Our Installation" },
  { path: "/blog", label: "Blog" },
  { path: "/customer-care", label: "Customer Care" },
  { path: "/testimonials", label: "Reviews" },
  { path: "/contact", label: "Contact Us" },
];

const categories = [
  "Industrial Air Coolers",
  "Industrial Exhaust Fans",
  "Duct Air Coolers",
  "Portable Air Coolers",
  "Commercial Cooling Systems",
  "Ventilation Systems",
];

const productImages = {
  cooler02: "/products/cooler-02.webp",
  cooler67: "/products/cooler-67.webp",
  earth: "/products/earth-air-cooler.webp",
  exhaust1460: "/products/exhaust-fan-1460-nylon.webp",
  cooler002: "/products/cooler-002.webp",
};

const blogImages = {
  factoryCooling: "/blog/factory-cooling-guide.webp",
  exhaustVentilation: "/blog/exhaust-ventilation-guide.webp",
  coolerVsExhaust: "/blog/cooler-vs-exhaust.webp",
  cmhCalculator: "/blog/cmh-calculator-selection.webp",
  warehouseCooling: "/blog/warehouse-cooling.webp",
  exhaustPlacement: "/blog/exhaust-placement.webp",
  maintenance: "/blog/cooler-maintenance.webp",
  energySaving: "/blog/energy-saving-cooling.webp",
  ductCooling: "/blog/duct-cooling-planning.webp",
  nylonVsMetal: "/blog/nylon-vs-metal-exhaust.webp",
};

const coolerAdvantages = ["High efficiency and low power consumption", "Strong air delivery for industrial spaces", "Robust body with easy service access", "Honeycomb cooling media", "Suitable for factories, warehouses, halls, and workshops"];
const exhaustAdvantages = ["High speed ventilation", "Durable nylon blade assembly", "Heavy air exhaust for heat and fumes", "Low maintenance frame", "Suitable for industrial sheds and plants"];

const legacyProducts = [
  {
    id: "mercury-top-discharge",
    name: "Mercury Top Discharge Air Cooler",
    category: "Industrial Air Coolers",
    model: "Mercury",
    capacity: "30000 CMH",
    airflow: 30000,
    area: "Up to 3000 sq.ft.",
    power: "1.1 KW",
    discharge: "Top Discharge",
    image: productImages.cooler002,
    short: "Industrial top discharge cooler for wide-area fresh air cooling in factories, warehouses, and large halls.",
    features: coolerAdvantages,
    applications: ["Factories", "Warehouses", "Industrial sheds", "Workshops"],
    specs: [
      ["Brand", "Sky Air Cooler"],
      ["Model", "Mercury"],
      ["Airflow", "30000 CMH"],
      ["Power", "1.1 KW"],
      ["Tank Capacity", "180 Ltr"],
      ["Fan Type", "Axial Fan"],
      ["Cooling Media", "Honeycomb Pad"],
      ["Discharge", "Top Discharge"],
      ["Cooling Area", "Up to 3000 sq.ft."],
      ["Warranty", "1 Year"],
    ],
  },
  {
    id: "mercury-bottom-discharge",
    name: "Mercury Bottom Discharge Air Cooler",
    category: "Duct Air Coolers",
    model: "Mercury",
    capacity: "30000 CMH",
    airflow: 30000,
    area: "Up to 3000 sq.ft.",
    power: "1.1 KW",
    discharge: "Bottom Discharge",
    image: productImages.cooler002,
    short: "Bottom discharge cooling unit designed for duct-based airflow planning and roof-mounted industrial installations.",
    features: coolerAdvantages,
    applications: ["Duct cooling", "Manufacturing floors", "Assembly lines", "Commercial spaces"],
    specs: [
      ["Brand", "Sky Air Cooler"],
      ["Model", "Mercury"],
      ["Airflow", "30000 CMH"],
      ["Power", "1.1 KW"],
      ["Tank Capacity", "180 Ltr"],
      ["Fan Type", "Axial Fan"],
      ["Cooling Media", "Honeycomb Pad"],
      ["Discharge", "Bottom Discharge"],
      ["Cooling Area", "Up to 3000 sq.ft."],
      ["Warranty", "1 Year"],
    ],
  },
  {
    id: "earth-18000",
    name: "Earth 18000 CMH Commercial Air Cooler",
    category: "Commercial Cooling Systems",
    model: "Earth",
    capacity: "18000 CMH",
    airflow: 18000,
    area: "Up to 1800 sq.ft.",
    power: "0.55 KW",
    discharge: "Front Discharge",
    image: productImages.earth,
    short: "Compact commercial cooler for showrooms, commercial halls, institutes, and mid-sized working areas.",
    features: coolerAdvantages,
    applications: ["Showrooms", "Commercial halls", "Institutes", "Workshops"],
    specs: [
      ["Brand", "Sky Air Cooler"],
      ["Model", "Earth"],
      ["Airflow", "18000 CMH"],
      ["Power", "0.55 KW"],
      ["Tank Capacity", "90 Ltr"],
      ["Fan Type", "Axial Fan"],
      ["Cooling Media", "Honeycomb Pad"],
      ["Discharge", "Front Discharge"],
      ["Cooling Area", "Up to 1800 sq.ft."],
      ["Warranty", "1 Year"],
    ],
  },
  {
    id: "venus-top-discharge",
    name: "Venus Top Discharge Air Cooler",
    category: "Industrial Air Coolers",
    model: "Venus",
    capacity: "25000 CMH",
    airflow: 25000,
    area: "Up to 2500 sq.ft.",
    power: "1.1 KW",
    discharge: "Top Discharge",
    image: productImages.cooler02,
    short: "Heavy duty top discharge air cooler for reliable fresh air cooling in demanding industrial areas.",
    features: coolerAdvantages,
    applications: ["Factories", "Warehouses", "Textile units", "Industrial plants"],
    specs: [
      ["Brand", "Sky Air Cooler"],
      ["Model", "Venus"],
      ["Airflow", "25000 CMH"],
      ["Power", "1.1 KW"],
      ["Tank Capacity", "150 Ltr"],
      ["Fan Type", "Axial Fan"],
      ["Cooling Media", "Honeycomb Pad"],
      ["Discharge", "Top Discharge"],
      ["Cooling Area", "Up to 2500 sq.ft."],
      ["Warranty", "1 Year"],
    ],
  },
  {
    id: "venus-portable",
    name: "Venus Portable Air Cooler",
    category: "Portable Air Coolers",
    model: "Venus Portable",
    capacity: "25000 CMH",
    airflow: 25000,
    area: "Spot and zone cooling",
    power: "1.1 KW",
    discharge: "Front Discharge",
    image: productImages.cooler67,
    short: "Portable industrial cooler with caster mobility for flexible spot cooling and temporary cooling zones.",
    features: ["Portable trolley design", "High air delivery", "Large water tank", "Honeycomb cooling media", "Easy movement for changing work zones"],
    applications: ["Work bays", "Events", "Temporary lines", "Workshop cooling"],
    specs: [
      ["Brand", "Sky Air Cooler"],
      ["Model", "Venus Portable"],
      ["Airflow", "25000 CMH"],
      ["Power", "1.1 KW"],
      ["Fan Type", "Axial Fan"],
      ["Cooling Media", "Honeycomb Pad"],
      ["Discharge", "Front Discharge"],
      ["Mobility", "Caster Wheels"],
      ["Application", "Spot Cooling"],
      ["Warranty", "1 Year"],
    ],
  },
  {
    id: "skyex-nylon-1460",
    name: "Skyex Exhaust Fan 1460 Nylon",
    category: "Industrial Exhaust Fans",
    model: "Skyex 1460 Nylon",
    capacity: "54000 CMH",
    airflow: 54000,
    area: "Heat extraction zones",
    power: "1.5 KW",
    discharge: "Wall Mounted",
    image: productImages.exhaust1460,
    short: "Industrial exhaust fan for fast heat extraction, ventilation balance, and air exchange in large spaces.",
    features: exhaustAdvantages,
    applications: ["Manufacturing units", "Agri sheds", "Industrial plants"],
    specs: [
      ["Brand", "Sky Air Cooler"],
      ["Model", "Skyex 1460 Nylon"],
      ["Size", "1460 mm"],
      ["Airflow", "54000 CMH"],
      ["Power", "1.5 KW"],
      ["Blade", "Nylon"],
      ["Fan Type", "Exhaust Fan"],
      ["Mounting", "Wall Mounted"],
      ["Application", "Industrial Ventilation"],
      ["Warranty", "1 Year"],
    ],
  },
];

const productCatalog = [
  ["mercury-top-discharge", "Mercury Top Discharge Air Cooler", "Industrial Air Coolers", "Mercury", "30000 CMH", 30000, "Up to 3000 sq.ft.", "1.1 KW", "Top Discharge", productImages.cooler002, "Industrial top discharge cooler for wide-area fresh air cooling in factories, warehouses, and large halls."],
  ["mercury-bottom-discharge", "Mercury Bottom Discharge Air Cooler", "Duct Air Coolers", "Mercury", "30000 CMH", 30000, "Up to 3000 sq.ft.", "1.1 KW", "Bottom Discharge", productImages.cooler002, "Bottom discharge cooling unit designed for duct-based airflow planning and roof-mounted industrial installations."],
  ["mercury-front-discharge", "Mercury Front Discharge Air Cooler", "Industrial Air Coolers", "Mercury", "30000 CMH", 30000, "Up to 3000 sq.ft.", "1.1 KW", "Front Discharge", productImages.cooler002, "Front discharge industrial cooler for direct air throw and easy shopfloor placement."],
  ["pluto-top-discharge", "Pluto Top Discharge Air Cooler", "Industrial Air Coolers", "Pluto", "25000 CMH", 25000, "Up to 2500 sq.ft.", "1.1 KW", "Top Discharge", productImages.cooler02, "Heavy duty top discharge cooler for reliable fresh air cooling in production and storage areas."],
  ["pluto-bottom-discharge", "Pluto Bottom Discharge Air Cooler", "Duct Air Coolers", "Pluto", "25000 CMH", 25000, "Up to 2500 sq.ft.", "1.1 KW", "Bottom Discharge", productImages.cooler02, "Duct-ready bottom discharge model for controlled airflow across industrial zones."],
  ["pluto-front-discharge", "Pluto Front Discharge Air Cooler", "Industrial Air Coolers", "Pluto", "25000 CMH", 25000, "Up to 2500 sq.ft.", "1.1 KW", "Front Discharge", productImages.cooler02, "Direct throw industrial cooler for factories, workshops, and commercial utility spaces."],
  ["venus-top-discharge", "Venus Top Discharge Air Cooler", "Industrial Air Coolers", "Venus", "25000 CMH", 25000, "Up to 2500 sq.ft.", "1.1 KW", "Top Discharge", productImages.cooler02, "Industrial top discharge model for strong fresh-air cooling and high summer duty cycles."],
  ["venus-bottom-discharge", "Venus Bottom Discharge Air Cooler", "Duct Air Coolers", "Venus", "25000 CMH", 25000, "Up to 2500 sq.ft.", "1.1 KW", "Bottom Discharge", productImages.cooler02, "Bottom discharge cooler for ducting, roof openings, and planned air distribution."],
  ["venus-front-discharge", "Venus Front Discharge Air Cooler", "Industrial Air Coolers", "Venus", "25000 CMH", 25000, "Up to 2500 sq.ft.", "1.1 KW", "Front Discharge", productImages.cooler02, "Front discharge cooler for easy installation and high air throw into active work areas."],
  ["venus-portable", "Venus Portable Air Cooler", "Portable Air Coolers", "Venus Portable", "25000 CMH", 25000, "Spot and zone cooling", "1.1 KW", "Front Discharge", productImages.cooler67, "Portable industrial cooler with caster mobility for flexible spot cooling and temporary cooling zones."],
  ["earth-18000", "Earth 18000 CMH Commercial Air Cooler", "Commercial Cooling Systems", "Earth", "18000 CMH", 18000, "Up to 1800 sq.ft.", "0.55 KW", "Front Discharge", productImages.earth, "Compact commercial cooler for showrooms, commercial halls, institutes, and mid-sized working areas."],
  ["earth-22000", "Earth 22000 CMH Commercial Air Cooler", "Commercial Cooling Systems", "Earth", "22000 CMH", 22000, "Up to 2200 sq.ft.", "0.75 KW", "Front Discharge", productImages.earth, "Higher airflow commercial cooler for halls, workshops, retail spaces, and semi-industrial zones."],
  ["skyex-metal-650", "Skyex Exhaust Fan 650 Metal", "Industrial Exhaust Fans", "Skyex 650 Metal", "12000 CMH", 12000, "Small ventilation zones", "0.37 KW", "Wall Mounted", productImages.exhaust1460, "Compact industrial exhaust fan for heat removal, fresh air exchange, and utility ventilation."],
  ["skyex-nylon-650", "Skyex Exhaust Fan 650 Nylon", "Industrial Exhaust Fans", "Skyex 650 Nylon", "12000 CMH", 12000, "Small ventilation zones", "0.37 KW", "Wall Mounted", productImages.exhaust1460, "Nylon blade exhaust fan for compact ventilation points and heat extraction."],
  ["skyex-metal-1060", "Skyex Exhaust Fan 1060 Metal", "Industrial Exhaust Fans", "Skyex 1060 Metal", "30000 CMH", 30000, "Medium ventilation zones", "0.75 KW", "Wall Mounted", productImages.exhaust1460, "Industrial metal blade exhaust fan for sustained air exchange in sheds and production areas."],
  ["skyex-nylon-1060", "Skyex Exhaust Fan 1060 Nylon", "Industrial Exhaust Fans", "Skyex 1060 Nylon", "30000 CMH", 30000, "Medium ventilation zones", "0.75 KW", "Wall Mounted", productImages.exhaust1460, "Nylon blade 1060 exhaust fan for balanced ventilation and heat removal."],
  ["skyex-nylon-1460", "Skyex Exhaust Fan 1460 Nylon", "Industrial Exhaust Fans", "Skyex 1460 Nylon", "54000 CMH", 54000, "Heat extraction zones", "1.5 KW", "Wall Mounted", productImages.exhaust1460, "Industrial exhaust fan for fast heat extraction, ventilation balance, and air exchange in large spaces."],
];

const generatedProducts = productCatalog.map(([id, name, category, model, capacity, airflow, area, power, discharge, image, short]) => {
  const isExhaust = category === "Industrial Exhaust Fans";
  return {
    id,
    name,
    category,
    model,
    capacity,
    airflow,
    area,
    power,
    discharge,
    image,
    short,
    features: isExhaust ? exhaustAdvantages : coolerAdvantages,
    applications: isExhaust ? ["Factories", "Warehouses", "Manufacturing units", "Industrial plants"] : ["Factories", "Warehouses", "Industrial sheds", "Workshops"],
    specs: isExhaust
      ? [
          ["Brand", "Sky Air Cooler"],
          ["Model", model],
          ["Airflow", capacity],
          ["Power", power],
          ["Blade Type", name.includes("Metal") ? "Metal" : "Nylon"],
          ["Fan Type", "Exhaust Fan"],
          ["Mounting", "Wall Mounted"],
          ["Application", "Industrial Ventilation"],
          ["Warranty", "1 Year"],
        ]
      : [
          ["Brand", "Sky Air Cooler"],
          ["Model", model],
          ["Airflow", capacity],
          ["Power", power],
          ["Tank Capacity", airflow >= 30000 ? "180 Ltr" : airflow >= 25000 ? "150 Ltr" : airflow >= 22000 ? "120 Ltr" : "90 Ltr"],
          ["Fan Type", "Axial Fan"],
          ["Cooling Media", "Honeycomb Pad"],
          ["Discharge", discharge],
          ["Cooling Area", area],
          ["Warranty", "1 Year"],
        ],
  };
});

const industrialSpecs = ({ model, airflow, area, discharge, power, pressure, blade, rpm = "1400 RPM", tank = "35 Ltr.", weight = "68 Kg.", size = "1111 x 1111 x 1011 mm" }) => [
  ["Brand", "SKY AIR COOLER"],
  ["Model", model],
  ["Air Delivery", airflow],
  ["Cooling Area", area],
  ["Air Pressure", pressure],
  ["Discharge", discharge],
  ["Power", power],
  ["Voltage", "220V / 50Hz | 415V / 50Hz"],
  ["Phase", "Single / Three Phase"],
  ["Speed", "Single Speed"],
  ["Fan Type", `${blade} Axial Fan`],
  ["RPM", rpm],
  ["Noise", "< 75 dB"],
  ["Water Tank", tank],
  ["Net Weight", weight],
  ["Dimension", size],
  ["Dust Filter", "Yes"],
];

const exhaustSpecs = ({ model, size, airflow, power, blade }) => [
  ["Brand", "SKY AIR COOLER"],
  ["Model", model],
  ["Size", size],
  ["Air Delivery", airflow],
  ["Power", power],
  ["Blade Type", blade],
  ["Fan Type", "Industrial Exhaust Fan"],
  ["Mounting", "Wall Mounted"],
  ["Application", "Industrial Ventilation"],
  ["Body", "Heavy Duty Industrial Frame"],
];

const productsBase = [
  {
    id: "mercury-top-discharge-air-cooler",
    name: "Mercury Top Discharge Air Cooler",
    category: "Industrial Air Coolers",
    model: "Mercury",
    capacity: "18000 CMH",
    airflow: 18000,
    area: "1500-1800 sq.ft.",
    power: "1.1 KW",
    discharge: "Top Discharge",
    image: productImages.cooler002,
    short: "Mercury top discharge evaporative air cooler for industrial fresh-air cooling.",
    features: coolerAdvantages,
    applications: ["Factories", "Warehouses", "Industrial sheds", "Workshops"],
    specs: industrialSpecs({ model: "Mercury", airflow: "18000 CMH", area: "1500-1800 sq.ft.", discharge: "Top Discharge", power: "1.1 KW", pressure: "180 Pa", blade: "3 Blade" }),
  },
  {
    id: "mercury-bottom-discharge-air-cooler",
    name: "Mercury Bottom Discharge Air Cooler",
    category: "Duct Air Coolers",
    model: "Mercury",
    capacity: "18000 CMH",
    airflow: 18000,
    area: "1500-1800 sq.ft.",
    power: "1.1 KW",
    discharge: "Bottom Discharge",
    image: productImages.cooler002,
    short: "Mercury bottom discharge cooler for ducted and roof-mounted air distribution.",
    features: coolerAdvantages,
    applications: ["Duct cooling", "Manufacturing floors", "Assembly lines", "Commercial spaces"],
    specs: industrialSpecs({ model: "Mercury", airflow: "18000 CMH", area: "1500-1800 sq.ft.", discharge: "Bottom Discharge", power: "1.1 KW", pressure: "180 Pa", blade: "3 Blade" }),
  },
  {
    id: "pluto-top-discharge-air-cooler",
    name: "Pluto Top Discharge Air Cooler",
    category: "Industrial Air Coolers",
    model: "Pluto",
    capacity: "22000 CMH",
    airflow: 22000,
    area: "2000-2200 sq.ft.",
    power: "1.5 KW",
    discharge: "Top Discharge",
    image: productImages.cooler02,
    short: "Pluto top discharge air cooler with higher airflow for industrial sheds and production areas.",
    features: coolerAdvantages,
    applications: ["Factories", "Warehouses", "Industrial sheds", "Workshops"],
    specs: industrialSpecs({ model: "Pluto", airflow: "22000 CMH", area: "2000-2200 sq.ft.", discharge: "Top Discharge", power: "1.5 KW", pressure: "240 Pa", blade: "4 Blade" }),
  },
  {
    id: "pluto-bottom-discharge-air-cooler",
    name: "Pluto Bottom Discharge Air Cooler",
    category: "Duct Air Coolers",
    model: "Pluto",
    capacity: "22000 CMH",
    airflow: 22000,
    area: "2000-2200 sq.ft.",
    power: "1.5 KW",
    discharge: "Bottom Discharge",
    image: productImages.cooler02,
    short: "Pluto bottom discharge cooler for planned duct airflow and roof applications.",
    features: coolerAdvantages,
    applications: ["Duct cooling", "Manufacturing floors", "Assembly lines", "Commercial spaces"],
    specs: industrialSpecs({ model: "Pluto", airflow: "22000 CMH", area: "2000-2200 sq.ft.", discharge: "Bottom Discharge", power: "1.5 KW", pressure: "240 Pa", blade: "4 Blade" }),
  },
  {
    id: "jupiter-discharge-air-cooler",
    name: "Jupiter Discharge Air Cooler",
    category: "Industrial Air Coolers",
    model: "Jupiter",
    capacity: "16000 CMH",
    airflow: 16000,
    area: "1200-1500 sq.ft.",
    power: "1.1 KW",
    discharge: "Top / Bottom Discharge",
    image: productImages.cooler002,
    short: "Jupiter discharge air cooler for compact industrial and commercial cooling requirements.",
    features: coolerAdvantages,
    applications: ["Workshops", "Commercial halls", "Small factories", "Storage areas"],
    specs: industrialSpecs({ model: "Jupiter", airflow: "16000 CMH", area: "1200-1500 sq.ft.", discharge: "Top / Bottom Discharge", power: "1.1 KW", pressure: "180 Pa", blade: "3 Blade", weight: "62 Kg." }),
  },
  {
    id: "uranus-top-discharge-air-cooler",
    name: "Uranus Top Discharge Air Cooler",
    category: "Industrial Air Coolers",
    model: "Uranus",
    capacity: "18000 CMH",
    airflow: 18000,
    area: "1500-1800 sq.ft.",
    power: "1.1 KW",
    discharge: "Top Discharge",
    image: productImages.cooler02,
    short: "Uranus long duct top discharge air cooler for industrial duct cooling layouts.",
    features: coolerAdvantages,
    applications: ["Duct cooling", "Factories", "Warehouses", "Industrial halls"],
    specs: industrialSpecs({ model: "Uranus", airflow: "18000 CMH", area: "1500-1800 sq.ft.", discharge: "Top Discharge", power: "1.1 KW", pressure: "180 Pa", blade: "3 Blade", weight: "77 Kg.", size: "1111 x 1111 x 1702 mm" }),
  },
  {
    id: "uranus-bottom-discharge-air-cooler",
    name: "Uranus Bottom Discharge Air Cooler",
    category: "Duct Air Coolers",
    model: "Uranus",
    capacity: "18000 CMH",
    airflow: 18000,
    area: "1500-1800 sq.ft.",
    power: "1.1 KW",
    discharge: "Bottom Discharge",
    image: productImages.cooler02,
    short: "Uranus bottom discharge cooler for ducted air movement across industrial areas.",
    features: coolerAdvantages,
    applications: ["Duct cooling", "Factories", "Warehouses", "Industrial halls"],
    specs: industrialSpecs({ model: "Uranus", airflow: "18000 CMH", area: "1500-1800 sq.ft.", discharge: "Bottom Discharge", power: "1.1 KW", pressure: "180 Pa", blade: "3 Blade", weight: "77 Kg.", size: "1111 x 1111 x 1702 mm" }),
  },
  {
    id: "venus-top-discharge-air-cooler",
    name: "Venus Top Discharge Air Cooler",
    category: "Industrial Air Coolers",
    model: "Venus",
    capacity: "30000 CMH",
    airflow: 30000,
    area: "2500-2800 sq.ft.",
    power: "3 KW",
    discharge: "Top Discharge",
    image: productImages.cooler67,
    short: "Venus top discharge air cooler for high-volume industrial cooling requirements.",
    features: coolerAdvantages,
    applications: ["Large factories", "Warehouses", "Textile units", "Industrial plants"],
    specs: industrialSpecs({ model: "Venus", airflow: "30000 CMH", area: "2500-2800 sq.ft.", discharge: "Top Discharge", power: "3 KW", pressure: "350 Pa", blade: "6 Blade", rpm: "1440 RPM", weight: "140 Kg.", size: "1640 x 1640 x 1345 mm" }),
  },
  {
    id: "venus-bottom-discharge-air-cooler",
    name: "Venus Bottom Discharge Air Cooler",
    category: "Duct Air Coolers",
    model: "Venus",
    capacity: "30000 CMH",
    airflow: 30000,
    area: "2500-2800 sq.ft.",
    power: "3 KW",
    discharge: "Bottom Discharge",
    image: productImages.cooler67,
    short: "Venus bottom discharge model for high-volume duct cooling in large facilities.",
    features: coolerAdvantages,
    applications: ["Large factories", "Warehouses", "Textile units", "Industrial plants"],
    specs: industrialSpecs({ model: "Venus", airflow: "30000 CMH", area: "2500-2800 sq.ft.", discharge: "Bottom Discharge", power: "3 KW", pressure: "350 Pa", blade: "6 Blade", rpm: "1440 RPM", weight: "140 Kg.", size: "1640 x 1640 x 1345 mm" }),
  },
  {
    id: "neptune-top-discharge-air-cooler",
    name: "Neptune Top Discharge Air Cooler",
    category: "Industrial Air Coolers",
    model: "Neptune",
    capacity: "40000 CMH",
    airflow: 40000,
    area: "3000-3200 sq.ft.",
    power: "3.7 KW",
    discharge: "Top Discharge",
    image: productImages.cooler67,
    short: "Neptune top discharge air cooler for large industrial spaces requiring maximum airflow.",
    features: coolerAdvantages,
    applications: ["Large industrial halls", "Warehouses", "Manufacturing units", "Industrial plants"],
    specs: industrialSpecs({ model: "Neptune", airflow: "40000 CMH", area: "3000-3200 sq.ft.", discharge: "Top Discharge", power: "3.7 KW", pressure: "400 Pa", blade: "8 Blade", rpm: "1440 RPM", weight: "145 Kg.", size: "1640 x 1640 x 1345 mm" }),
  },
  {
    id: "neptune-bottom-discharge-air-cooler",
    name: "Neptune Bottom Discharge Air Cooler",
    category: "Duct Air Coolers",
    model: "Neptune",
    capacity: "40000 CMH",
    airflow: 40000,
    area: "3000-3200 sq.ft.",
    power: "3.7 KW",
    discharge: "Bottom Discharge",
    image: productImages.cooler67,
    short: "Neptune bottom discharge cooler for maximum airflow duct distribution.",
    features: coolerAdvantages,
    applications: ["Large industrial halls", "Warehouses", "Manufacturing units", "Industrial plants"],
    specs: industrialSpecs({ model: "Neptune", airflow: "40000 CMH", area: "3000-3200 sq.ft.", discharge: "Bottom Discharge", power: "3.7 KW", pressure: "400 Pa", blade: "8 Blade", rpm: "1440 RPM", weight: "145 Kg.", size: "1640 x 1640 x 1345 mm" }),
  },
  {
    id: "earth-18000-cmh-commercial-air-cooler",
    name: "Earth 18000 CMH Commercial Air Cooler",
    category: "Commercial Cooling Systems",
    model: "Earth 18000",
    capacity: "18000 CMH",
    airflow: 18000,
    area: "Commercial cooling",
    power: "0.55 KW",
    discharge: "Front Discharge",
    image: productImages.earth,
    short: "Earth 18000 CMH commercial air cooler for showrooms, halls, institutes, and utility spaces.",
    features: coolerAdvantages,
    applications: ["Showrooms", "Commercial halls", "Institutes", "Workshops"],
    specs: industrialSpecs({ model: "Earth 18000", airflow: "18000 CMH", area: "Commercial cooling", discharge: "Front Discharge", power: "0.55 KW", pressure: "180 Pa", blade: "Axial", weight: "Commercial Grade" }),
  },
  {
    id: "earth-22000-cmh-commercial-air-cooler",
    name: "Earth 22000 CMH Commercial Air Cooler",
    category: "Commercial Cooling Systems",
    model: "Earth 22000",
    capacity: "22000 CMH",
    airflow: 22000,
    area: "Commercial cooling",
    power: "0.75 KW",
    discharge: "Front Discharge",
    image: productImages.earth,
    short: "Earth 22000 CMH commercial air cooler for larger halls and commercial cooling zones.",
    features: coolerAdvantages,
    applications: ["Showrooms", "Commercial halls", "Institutes", "Workshops"],
    specs: industrialSpecs({ model: "Earth 22000", airflow: "22000 CMH", area: "Commercial cooling", discharge: "Front Discharge", power: "0.75 KW", pressure: "240 Pa", blade: "Axial", weight: "Commercial Grade" }),
  },
  {
    id: "skyex-650-exhaust-fan",
    name: "Skyex 650 Exhaust Fan",
    category: "Industrial Exhaust Fans",
    model: "Skyex 650",
    capacity: "12000 CMH",
    airflow: 12000,
    area: "Small ventilation zones",
    power: "0.37 KW",
    discharge: "Wall Mounted",
    image: productImages.exhaust1460,
    short: "Skyex 650 exhaust fan for compact industrial ventilation and heat extraction.",
    features: exhaustAdvantages,
    applications: ["Factories", "Warehouses", "Manufacturing units", "Industrial plants"],
    specs: exhaustSpecs({ model: "Skyex 650", size: "650 mm", airflow: "12000 CMH", power: "0.37 KW", blade: "Industrial Blade" }),
  },
  {
    id: "skyex-850-exhaust-fan",
    name: "Skyex 850 Exhaust Fan",
    category: "Industrial Exhaust Fans",
    model: "Skyex 850",
    capacity: "18000 CMH",
    airflow: 18000,
    area: "Medium ventilation zones",
    power: "0.55 KW",
    discharge: "Wall Mounted",
    image: productImages.exhaust1460,
    short: "Skyex 850 exhaust fan for medium industrial ventilation and air exchange.",
    features: exhaustAdvantages,
    applications: ["Factories", "Warehouses", "Manufacturing units", "Industrial plants"],
    specs: exhaustSpecs({ model: "Skyex 850", size: "850 mm", airflow: "18000 CMH", power: "0.55 KW", blade: "Industrial Blade" }),
  },
  {
    id: "skyex-1060-exhaust-fan",
    name: "Skyex 1060 Exhaust Fan",
    category: "Industrial Exhaust Fans",
    model: "Skyex 1060",
    capacity: "30000 CMH",
    airflow: 30000,
    area: "Medium ventilation zones",
    power: "0.75 KW",
    discharge: "Wall Mounted",
    image: productImages.exhaust1460,
    short: "Skyex 1060 exhaust fan for sustained industrial air exchange.",
    features: exhaustAdvantages,
    applications: ["Factories", "Warehouses", "Manufacturing units", "Industrial plants"],
    specs: exhaustSpecs({ model: "Skyex 1060", size: "1060 mm", airflow: "30000 CMH", power: "0.75 KW", blade: "Industrial Blade" }),
  },
  {
    id: "skyex-1460-exhaust-fan",
    name: "Skyex 1460 Exhaust Fan",
    category: "Industrial Exhaust Fans",
    model: "Skyex 1460",
    capacity: "54000 CMH",
    airflow: 54000,
    area: "Large ventilation zones",
    power: "1.5 KW",
    discharge: "Wall Mounted",
    image: productImages.exhaust1460,
    short: "Skyex 1460 exhaust fan for heavy industrial ventilation and heat removal.",
    features: exhaustAdvantages,
    applications: ["Factories", "Warehouses", "Manufacturing units", "Industrial plants"],
    specs: exhaustSpecs({ model: "Skyex 1460", size: "1460 mm", airflow: "54000 CMH", power: "1.5 KW", blade: "Industrial Blade" }),
  },
  {
    id: "skyex-nylon-1460-exhaust-fan",
    name: "Skyex Nylon 1460 Exhaust Fan",
    category: "Industrial Exhaust Fans",
    model: "Skyex Nylon 1460",
    capacity: "54000 CMH",
    airflow: 54000,
    area: "Large ventilation zones",
    power: "1.5 KW",
    discharge: "Wall Mounted",
    image: productImages.exhaust1460,
    short: "Skyex Nylon 1460 exhaust fan with nylon blade assembly for high-volume industrial ventilation.",
    features: exhaustAdvantages,
    applications: ["Factories", "Warehouses", "Manufacturing units", "Industrial plants"],
    specs: exhaustSpecs({ model: "Skyex Nylon 1460", size: "1460 mm", airflow: "54000 CMH", power: "1.5 KW", blade: "Nylon Blade" }),
  },
];

const applicationsByCategory = {
  "Industrial Air Coolers": [
    "Factory floor cooling for workers and machinery zones",
    "Warehouse fresh-air cooling for storage and loading areas",
    "Textile and garment production cooling",
    "Engineering workshop and fabrication bay cooling",
    "Assembly line comfort cooling",
    "Packaging and dispatch area cooling",
    "Industrial shed cooling with open-air ventilation",
    "Manufacturing plant heat reduction",
  ],
  "Duct Air Coolers": [
    "Roof-mounted duct cooling for factories",
    "Ducted airflow distribution in large halls",
    "Production line cooling with planned air throw",
    "Warehouse aisle and bay cooling",
    "Commercial hall fresh-air cooling",
    "Assembly unit spot-zone cooling",
    "Industrial shed duct ventilation",
    "Process-area cooling support",
  ],
  "Commercial Cooling Systems": [
    "Showrooms and retail spaces",
    "Offices and reception areas",
    "Shops and commercial counters",
    "Restaurants and semi-open seating areas",
    "Schools, institutes, and coaching centers",
    "Event spaces and temporary cooling zones",
    "Small workshops and service centers",
    "Outdoor utility and spot cooling areas",
  ],
  "Industrial Exhaust Fans": [
    "Factory heat extraction",
    "Warehouse air exchange",
    "Manufacturing unit ventilation",
    "Textile industry humidity and air movement support",
    "Agriculture shed ventilation",
    "Industrial plant fume and warm-air exhaust",
    "Workshop ventilation",
    "Commercial building exhaust support",
  ],
};

const industrialAdvantages = [
  ["10+ Years Cabinet Life", "High-quality engineering plastic cabinet designed for durable long service life."],
  ["Plastic Injection Molding Body", "UV-resistant cabinet material built for outdoor industrial temperature exposure."],
  ["High Torque Motor", "Dust and moisture-resistant motor engineered for continuous industrial operation."],
  ["5090 Honeycomb Pads", "Cellulose wet pads designed for efficient evaporation and longer cooling media life."],
  ["4D Technology", "Top and bottom discharge options support movable and ductable cooling layouts."],
  ["Turbo Axial Fan", "Powerful axial airflow with low noise for large industrial spaces."],
];

const commercialAdvantages = [
  ["Portable Design", "Easy movement from one place to another for flexible cooling needs."],
  ["Energy Efficient", "Designed to consume less electricity while delivering strong cooling performance."],
  ["No Installation Required", "Ready to use without complicated setup or ductwork installation."],
  ["Cost-Effective Cooling", "Economical alternative for commercial and spot cooling requirements."],
  ["Adjustable Airflow", "Fan speed and airflow direction can be adjusted for cooling comfort."],
  ["Water-Efficient Technology", "Evaporative cooling approach helps reduce power use while managing water consumption."],
  ["Low Maintenance", "Designed for easy cleaning and maintenance in daily use."],
  ["Durable & Sturdy", "Built for reliable performance across varied working environments."],
  ["Silent Operation", "Quiet operation helps keep work and customer spaces comfortable."],
  ["Versatile Applications", "Useful for homes, offices, shops, outdoor events, and spot cooling areas."],
];

const exhaustProductAdvantages = [
  ["High Air Exhaust", "Large-volume air movement helps remove heat, fumes, and stale air from industrial spaces."],
  ["Heavy Duty Body", "Industrial frame supports long operating hours in demanding ventilation zones."],
  ["Balanced Blade Assembly", "Blade design supports stable airflow and dependable exhaust performance."],
  ["Low Maintenance", "Simple construction helps make inspection and maintenance easier."],
  ["Energy Conscious Operation", "Designed for strong ventilation with practical power consumption."],
  ["Wide Industrial Use", "Suitable for sheds, plants, warehouses, workshops, and agriculture units."],
];

const products = productsBase.map((product) => ({
  ...product,
  advantages: product.category === "Commercial Cooling Systems"
    ? commercialAdvantages
    : product.category === "Industrial Exhaust Fans"
      ? exhaustProductAdvantages
      : industrialAdvantages,
  applications: applicationsByCategory[product.category] || product.applications,
}));

const industries = [
  ["Textile Industry", Grid3X3],
  ["Engineering Industry", Wrench],
  ["School & Colleges", Building2],
  ["Plastic Industry", CircuitBoard],
  ["Printing Industry", FileDown],
  ["Automobile Industry", Gauge],
  ["Rubber Industry", ShieldCheck],
  ["Electronic Industry", CircuitBoard],
  ["Hospitals", Plus],
  ["Warehouse", Building2],
  ["Hotels & Restaurant", Headphones],
  ["Paper Industry", FileDown],
  ["Machine Tool Factory", Wrench],
  ["Steel & MS Plant", Factory],
  ["Temple, Mosque & Church", Sparkles],
  ["Open Garden", AirVent],
];

const services = [
  ["Installation Services", "Precision mounting, electrical readiness, airflow balancing, and commissioning support.", Wrench],
  ["Maintenance Support", "Planned checks for pads, pumps, fans, belts, filters, motors, and water distribution.", ShieldCheck],
  ["Site Inspection", "Heat load, roof line, open area, air path, and process-zone study before recommendations.", Search],
  ["Cooling Consultation", "Practical product selection for Punjab industrial heat, dust, shift timing, and floor density.", Headphones],
  ["Ventilation Planning", "Fresh air inlet, exhaust, duct, and negative pressure planning for stable shopfloor comfort.", AirVent],
  ["Technical Assistance", "Guidance for operating modes, seasonal care, and future capacity expansion.", BadgeCheck],
  ["AMC Support", "Annual care options built around uptime, seasonal startup, and preventive replacement cycles.", Clock3],
];

const faqs = [
  ["Which cooling system suits a factory in Punjab?", "It depends on heat load, roof height, ventilation, worker density, and process heat. Evaporative cooling is often ideal for semi-open industrial spaces, while ducted or exhaust combinations work better for targeted zones."],
  ["Can SKY AIR COOLER systems reduce electricity cost?", "Yes. Evaporative systems are designed for high airflow with significantly lower power draw than conventional air conditioning in large industrial areas."],
  ["Do you support installation and maintenance?", "Yes. The service flow can include site inspection, product selection, installation guidance, startup support, and preventive maintenance planning."],
  ["Can I request a quote for multiple locations?", "Yes. The quote form accepts product, quantity, area dimensions, requirements, and file upload readiness for site layouts or plant drawings."],
  ["Are exhaust fans and cooling systems planned together?", "For many industrial facilities, yes. Balanced airflow planning improves cooling comfort and prevents heat pockets."],
  ["Which industries can use these systems?", "Factories, warehouses, textile units, workshops, agri units, commercial buildings, manufacturing lines, and industrial plants can all benefit from engineered airflow planning."],
];

const testimonials = [
  ["Amandeep Singh", "Textile Unit, Ludhiana", "The airflow planning changed our shopfloor comfort within days. The recommendation was practical and the installation team stayed focused on uptime."],
  ["Harpreet Kaur", "Warehouse, Mohali", "We needed cooling without heavy power bills. SKY AIR COOLER products gave us strong air movement and a cleaner working environment."],
  ["Gurpreet Gill", "Manufacturing Unit, Jalandhar", "Clear technical guidance, good product finish, and responsive support. The system has handled peak summer shifts confidently."],
  ["Manpreet Sandhu", "Workshop, Amritsar", "The portable and exhaust combination solved a very specific heat zone. The quote process was simple and professional."],
];

const posts = [
  {
    slug: "industrial-air-cooler-factory-cooling-guide",
    title: "Industrial Air Cooler for Factory Cooling: Complete Punjab Buying Guide",
    text: "Choose the right industrial air cooler for factory sheds, warehouses, workshops, and production floors using airflow, roof height, heat load, and worker density.",
    tag: "Industrial Air Cooler",
    image: blogImages.factoryCooling,
    points: ["Measure floor area, roof height, worker density, and process heat before choosing cooler capacity.", "Prioritize fresh-air movement in semi-open spaces rather than sealed-room cooling logic.", "Plan exhaust balance so cool air does not stagnate around heat pockets."],
  },
  {
    slug: "industrial-exhaust-fan-factory-ventilation",
    title: "Industrial Exhaust Fan for Factory Ventilation: CMH, Size, and Placement",
    text: "Understand exhaust fan CMH, blade size, wall mounting, inlet planning, and heat extraction for cleaner industrial ventilation.",
    tag: "Industrial Exhaust Fan",
    image: blogImages.exhaustVentilation,
    points: ["Use CMH rating to match air exchange needs with room volume and heat load.", "Place exhaust fans opposite fresh-air entry points for stronger cross-ventilation.", "Keep blades, grills, and shutters clean for reliable air movement."],
  },
  {
    slug: "air-cooler-vs-exhaust-fan-industrial-shed",
    title: "Air Cooler vs Exhaust Fan for Industrial Shed Cooling",
    text: "Compare industrial air coolers and exhaust fans so factories can decide when to cool, when to ventilate, and when to use both systems together.",
    tag: "Cooling Comparison",
    image: blogImages.coolerVsExhaust,
    points: ["Air coolers supply fresh cooled air; exhaust fans remove hot and stale air.", "Large sheds often need both systems to maintain balanced airflow.", "Choose based on heat source, opening size, humidity, and worker comfort need."],
  },
  {
    slug: "calculate-cmh-industrial-air-cooler-selection",
    title: "How to Calculate CMH for Industrial Air Cooler Selection",
    text: "Learn the basic airflow calculation for industrial air cooler sizing using floor area, roof height, process heat, and occupancy.",
    tag: "CMH Calculator",
    image: blogImages.cmhCalculator,
    points: ["Start with length, width, and roof height to estimate volume.", "Add safety for process heat, machine heat, and worker density.", "Use the result as a planning estimate before site-specific selection."],
  },
  {
    slug: "best-industrial-air-cooler-warehouse-cooling",
    title: "Best Industrial Air Cooler for Warehouse Cooling and Fresh Air Comfort",
    text: "A warehouse-focused guide to evaporative cooling, fresh air movement, energy saving, and practical cooler placement.",
    tag: "Warehouse Cooling",
    image: blogImages.warehouseCooling,
    points: ["Warehouses need long-throw airflow and clear air paths between racks or bays.", "Fresh air helps reduce trapped heat near roof and loading areas.", "Model selection should consider working zones, openings, and operating hours."],
  },
  {
    slug: "industrial-exhaust-fan-placement-mistakes",
    title: "Industrial Exhaust Fan Placement Mistakes That Reduce Ventilation",
    text: "Avoid short-circuit airflow, dead heat zones, poor inlet balance, and incorrect exhaust fan height in factories and sheds.",
    tag: "Ventilation Planning",
    image: blogImages.exhaustPlacement,
    points: ["Do not place exhaust too close to fresh-air entry unless the air path is planned.", "Avoid leaving hot corners without extraction points.", "Match fan size and quantity to volume, heat source, and opening area."],
  },
  {
    slug: "evaporative-industrial-air-cooler-maintenance-checklist",
    title: "Evaporative Industrial Air Cooler Maintenance Checklist for Summer",
    text: "Keep pads, pumps, motors, filters, water flow, and electrical connections ready before peak summer operation.",
    tag: "Cooler Maintenance",
    image: blogImages.maintenance,
    points: ["Clean honeycomb pads and water tank before heavy summer use.", "Inspect pump flow, fan motor, wiring, and water distribution.", "Schedule seasonal maintenance before peak heat begins."],
  },
  {
    slug: "energy-saving-industrial-cooling-solutions",
    title: "Energy Saving Industrial Cooling Solutions for Factories",
    text: "See how evaporative air coolers and planned ventilation can reduce power load compared with heavy refrigeration in large spaces.",
    tag: "Energy Saving",
    image: blogImages.energySaving,
    points: ["Evaporative systems use fresh air and water evaporation for lower power demand.", "Balanced ventilation prevents cooled air from being wasted.", "Zoned cooling can focus comfort where workers actually operate."],
  },
  {
    slug: "duct-air-cooler-roof-mounted-industrial-cooling",
    title: "Duct Air Cooler Planning for Roof Mounted Industrial Cooling",
    text: "Plan duct routes, discharge direction, air pressure, outlet spacing, and service access for roof-mounted industrial air coolers.",
    tag: "Duct Air Cooler",
    image: blogImages.ductCooling,
    points: ["Roof-mounted systems need planned ducts and balanced outlet locations.", "Check air pressure, discharge direction, and maintenance access.", "Avoid long duct runs without accounting for pressure loss."],
  },
  {
    slug: "nylon-exhaust-fan-vs-metal-exhaust-fan",
    title: "Nylon Exhaust Fan vs Metal Exhaust Fan for Industrial Ventilation",
    text: "Compare nylon blade and metal blade exhaust fans for airflow, durability, maintenance, corrosion resistance, and factory use cases.",
    tag: "Exhaust Fan Guide",
    image: blogImages.nylonVsMetal,
    points: ["Nylon blades can be useful where corrosion resistance and lower maintenance matter.", "Metal blade fans suit heavy-duty industrial ventilation needs.", "Final choice depends on heat, dust, humidity, and required CMH."],
  },
];

function blogParagraphs(post) {
  const content = {
    "industrial-air-cooler-factory-cooling-guide": [
      "An industrial air cooler for factory cooling should never be selected only by looking at floor area. A proper recommendation starts with roof height, machine heat, worker density, entry points, exhaust points, and the number of operating hours during peak summer.",
      "For Punjab factories, evaporative cooling is often practical because many sheds are semi-open and need continuous fresh air. The cooler supplies high-volume air through honeycomb pads, helping reduce heat stress without the power load of heavy refrigeration.",
      "The right cooler capacity depends on CMH, discharge direction, and placement. Top discharge, bottom discharge, and front discharge models solve different site problems, especially when ducting or roof mounting is involved.",
      "Before finalizing a model, map the fresh-air path and exhaust path together. Balanced airflow helps avoid heat pockets and gives workers more consistent comfort across the shopfloor.",
    ],
    "industrial-exhaust-fan-factory-ventilation": [
      "An industrial exhaust fan removes hot, stale, smoky, or humid air from a factory. The correct CMH rating helps the fan exchange air fast enough for the room volume and heat source.",
      "Placement matters as much as fan size. Exhaust fans should usually work opposite fresh-air entry points so air crosses the working zone instead of escaping immediately through the nearest opening.",
      "Blade size, motor power, mounting height, and shutter design all affect performance. A large fan with poor inlet planning can still leave dead zones in the shed.",
      "For best results, exhaust fans and air coolers should be planned as one ventilation system, especially in warehouses, workshops, textile units, and manufacturing plants.",
    ],
    "air-cooler-vs-exhaust-fan-industrial-shed": [
      "An industrial air cooler and an exhaust fan solve different problems. The air cooler brings cooled fresh air into the space, while the exhaust fan removes hot and stale air from the space.",
      "If the shed has worker comfort issues, evaporative cooling is usually needed. If the problem is trapped heat, fumes, humidity, or stale air, exhaust ventilation becomes the priority.",
      "Many industrial sheds need both. The cooler creates fresh-air comfort and the exhaust fan maintains air balance by pulling heat out from the opposite side.",
      "The best setup depends on process heat, roof height, side openings, humidity, and where people work inside the building.",
    ],
    "calculate-cmh-industrial-air-cooler-selection": [
      "CMH means cubic meters per hour, and it tells how much air a cooler or fan can move. For industrial cooling, CMH is one of the most important numbers in product selection.",
      "A basic calculation starts with length, width, and roof height. This gives the air volume of the space, which can then be adjusted for heat intensity and worker load.",
      "Factories with high process heat or dense occupancy need more air changes than simple storage areas. That is why two spaces with the same square footage can need different cooling systems.",
      "Use a calculator for an initial estimate, then confirm with a site inspection before deciding quantity, model, discharge type, and duct layout.",
    ],
    "best-industrial-air-cooler-warehouse-cooling": [
      "Warehouse cooling needs strong air throw, reliable fresh-air movement, and practical operating cost. Products should be selected around storage layout, loading areas, roof height, and working zones.",
      "Industrial air coolers can reduce discomfort in large semi-open warehouses by pushing high-volume cooled air into the active zones. This is especially useful near packing, loading, and dispatch areas.",
      "Airflow should not be blocked by racks, partitions, or stacked material. Cooler placement should follow the aisle plan and expected worker movement.",
      "For bigger warehouses, exhaust fans may be added to pull trapped heat out and keep fresh air moving through the whole building.",
    ],
    "industrial-exhaust-fan-placement-mistakes": [
      "A common mistake is placing exhaust fans without planning fresh-air entry. If air enters and exits too quickly, the working zone receives little benefit.",
      "Another mistake is leaving high-heat corners without extraction. Heat pockets can remain even when the total installed fan capacity looks sufficient on paper.",
      "Fan height, wall location, and distance from machines should be checked before installation. The fan should remove hot air while encouraging fresh air to pass through occupied areas.",
      "A good exhaust plan balances inlet area, fan CMH, building volume, and heat source location instead of simply adding more fans.",
    ],
    "evaporative-industrial-air-cooler-maintenance-checklist": [
      "Evaporative industrial air coolers perform best when pads, pump, tank, and fan assembly are clean. Dust and mineral deposits can reduce cooling efficiency and airflow.",
      "Before summer, inspect honeycomb pads, water distribution, pump flow, motor condition, wiring, and filter cleanliness. These checks help prevent breakdowns during peak operating hours.",
      "Water quality is important. Hard water can create deposits on pads and inside the tank, so regular draining and cleaning improves both cooling and service life.",
      "Seasonal maintenance should be planned before heat rises, especially for factories that run long shifts or depend on worker comfort for productivity.",
    ],
    "energy-saving-industrial-cooling-solutions": [
      "Energy saving industrial cooling starts with choosing a system that matches the building. Large semi-open spaces often do not need sealed-room refrigeration.",
      "Evaporative coolers use fresh air and water evaporation to deliver high airflow with lower power consumption. This makes them practical for many factories, warehouses, and workshops.",
      "The system saves more energy when airflow is planned correctly. Poor exhaust balance, blocked air paths, and wrong placement can waste cooling performance.",
      "A combination of air coolers, exhaust fans, and zone planning can reduce heat while keeping power load more manageable.",
    ],
    "duct-air-cooler-roof-mounted-industrial-cooling": [
      "Duct air coolers are useful when fresh cooled air must be delivered to specific zones from a roof-mounted position. They help organize airflow in larger industrial spaces.",
      "A duct plan should consider discharge direction, duct length, pressure loss, outlet spacing, and service access. These details affect how much air reaches each working area.",
      "Roof-mounted cooling is especially helpful when floor space is limited or direct front-discharge placement is not practical. It also keeps equipment away from busy production movement.",
      "Final selection should match CMH, pressure, roof opening, electrical readiness, and maintenance access before installation begins.",
    ],
    "nylon-exhaust-fan-vs-metal-exhaust-fan": [
      "Nylon and metal exhaust fans can both support industrial ventilation, but their best use cases are different. The decision should consider heat, dust, humidity, corrosion, and maintenance needs.",
      "Nylon blade exhaust fans are often preferred where corrosion resistance and lighter blade assembly are useful. They can be practical for many sheds, warehouses, and agriculture-related spaces.",
      "Metal blade exhaust fans are commonly chosen for heavy-duty industrial environments where rugged construction is a priority. The frame and mounting must match the operating conditions.",
      "The right fan is the one that delivers the required CMH reliably while fitting the site environment, wall opening, maintenance plan, and budget.",
    ],
  };
  return content[post.slug] || [post.text, ...post.points];
}

const customerCareSections = [
  {
    title: "Maintenance",
    subtitle: "Keep airflow strong through pad, tank, and seasonal care.",
    Icon: Wrench,
    points: [
      "Clean honeycomb pads based on local air and water conditions. Mineral-heavy water can leave deposits that reduce airflow.",
      "Drain and refill the water tank regularly with fresh water, especially before restarting a cooler after a long gap.",
      "Before off-season storage, drain water, clean the cooler, and let components dry fully. Exhaust fans should receive a deep clean at least once a year.",
    ],
  },
  {
    title: "Warranty",
    subtitle: "Clear coverage for cabinet life, motor, and electrical components.",
    Icon: ShieldCheck,
    points: [
      "Cooler cabinets are planned for long service life, with coverage focused on structural integrity and manufacturing defects.",
      "Motor, wiring, controls, and electronic components are covered against manufacturing defects for the warranty period.",
      "Normal wear, misuse, unauthorized repairs, power surges, water-quality damage, accidents, and cosmetic marks are outside standard coverage.",
    ],
  },
  {
    title: "Trouble Shooting",
    subtitle: "Quick checks before requesting technical service.",
    Icon: Search,
    points: [
      "If cooling feels weak, check water level, pump flow, pad cleanliness, inlet air, and exhaust balance.",
      "If the fan is noisy or airflow drops, inspect dust buildup, blade obstruction, loose mounting, and electrical supply.",
      "If the cooler does not start, confirm power supply, switch condition, wiring, motor protection, and service readiness.",
    ],
  },
  {
    title: "FAQ",
    subtitle: "Simple answers about air coolers, exhaust fans, and combined systems.",
    Icon: MessageCircle,
    points: [
      "Air coolers use water evaporation through cooling pads to reduce air temperature and need fresh-air ventilation for best results.",
      "Exhaust fans remove hot, stale, smoky, or humid air and support a healthier industrial environment.",
      "Using industrial air coolers with exhaust fans improves cross-ventilation: cool fresh air enters while hot air exits.",
    ],
  },
];

const installations = [
  { title: "Rooftop exhaust line", category: "Rooftop", image: "/installations/installation-01-rooftop-exhaust-row.webp", text: "Multiple SKY exhaust units aligned across a metal roof for high-volume heat removal." },
  { title: "Institution wall cooler setup", category: "Commercial", image: "/installations/installation-02-school-coolers.webp", text: "Wall mounted coolers installed with outdoor brackets for classroom and hall ventilation." },
  { title: "Workshop interior cooling", category: "Industrial Air Coolers", image: "/installations/installation-03-workshop-interior.webp", text: "Indoor discharge points planned around a service bay and daily working zones." },
  { title: "Single wall cooler with duct", category: "Industrial Air Coolers", image: "/installations/installation-04-wall-cooler.webp", text: "Outdoor cooler placement with direct duct entry and service access." },
  { title: "Side wall cooler bank", category: "Industrial Air Coolers", image: "/installations/installation-05-side-wall-coolers.webp", text: "Repeated wall mounted units positioned for consistent airflow across the shed length." },
  { title: "Blue shed cooling row", category: "Industrial Air Coolers", image: "/installations/installation-06-blue-wall-coolers.webp", text: "Multiple heavy-duty coolers installed on industrial cladding with fabricated supports." },
  { title: "Roof duct installation", category: "Duct Installation", image: "/installations/installation-07-roof-duct-line.webp", text: "Rooftop duct mouths arranged for planned air supply into large covered zones." },
  { title: "Wall exhaust fan row", category: "Exhaust Fans", image: "/installations/installation-08-wall-exhaust-fans.webp", text: "Axial exhaust fans placed high on the facade to pull hot air out of the building." },
  { title: "Factory facade cooler series", category: "Industrial Air Coolers", image: "/installations/installation-09-blue-factory-coolers.webp", text: "A complete cooler line with ducts and brackets across a tall factory wall." },
  { title: "Rain-ready facade fans", category: "Exhaust Fans", image: "/installations/installation-10-rainy-facade-fans.webp", text: "External fan placement designed around weather exposure and upper wall openings." },
  { title: "Glass facade ventilation", category: "Exhaust Fans", image: "/installations/installation-11-glass-facade-exhaust.webp", text: "Exhaust fans installed across a long glazed industrial frontage for air exchange." },
  { title: "Branded wall cooler pair", category: "Industrial Air Coolers", image: "/installations/installation-12-branded-wall-coolers.webp", text: "Visible SKY branded duct covers and cooler boxes mounted on an outdoor wall." },
  { title: "Long wall axial fan line", category: "Exhaust Fans", image: "/installations/installation-13-long-wall-fans.webp", text: "Large axial fans repeated across the building length for balanced ventilation." },
  { title: "Blue shed exterior coolers", category: "Industrial Air Coolers", image: "/installations/installation-14-blue-shed-coolers.webp", text: "Coolers set on reinforced brackets for high wall installation and direct air entry." },
  { title: "Duct cooler production line", category: "Duct Installation", image: "/installations/installation-15-duct-cooler-line.webp", text: "A long ducted cooler installation with multiple delivery points and service clearance." },
  { title: "Asia Bricks exhaust installation", category: "Exhaust Fans", image: "/installations/installation-16-asia-bricks-exhaust.webp", text: "High-capacity exhaust fan installation for heat extraction on an industrial wall." },
];

function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const navigate = (to) => {
    window.history.pushState({}, "", to);
    setPath(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return [path, navigate];
}

function App() {
  const [path, navigate] = usePath();
  const [loading, setLoading] = useState(true);
  useLenis();
  useEffect(() => {
    document.title = `SKY AIR COOLER | ${titleForPath(path)}`;
    updateSeo(path);
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer);
  }, [path]);
  const page = path.startsWith("/product/")
    ? <ProductDetail id={path.split("/").pop()} navigate={navigate} />
    : path.startsWith("/blog/")
      ? <BlogDetail slug={path.split("/").pop()} navigate={navigate} />
    : path.startsWith("/compare/")
      ? <ProductComparePage ids={path.replace("/compare/", "").split("-vs-")} navigate={navigate} />
      : pageFor(path, navigate);
  return (
    <div className="min-h-screen overflow-x-hidden bg-frost text-ink">
      <AmbientBackground />
      <Header path={path} navigate={navigate} />
      <AnimatePresence>{loading && <PageLoader key={`loader-${path}`} />}</AnimatePresence>
      <AnimatePresence mode="wait">
        <motion.main
          key={path}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {page}
        </motion.main>
      </AnimatePresence>
      <Footer navigate={navigate} />
      <FloatingActions />
    </div>
  );
}

function PageLoader() {
  return (
    <motion.div className="page-loader" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
      <div className="loader-core">
        <div className="loader-air loader-air-one" />
        <div className="loader-air loader-air-two" />
        <div className="loader-fan"><Fan /></div>
        <div className="loader-waves"><span /><span /><span /><span /></div>
        <strong>Cooling airflow...</strong>
      </div>
    </motion.div>
  );
}

function titleForPath(path) {
  if (path === "/") return "Industrial Cooling Solutions Punjab";
  if (path === "/installations" || path === "/gallery") return "Our Installation";
  if (path.startsWith("/product/")) return "Product Detail";
  if (path.startsWith("/blog/")) return "Blog Detail";
  if (path.startsWith("/compare/")) return "Product Comparison";
  return path.slice(1).split("-").map((w) => w[0]?.toUpperCase() + w.slice(1)).join(" ");
}

function setMetaTag(name, content, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(property ? "property" : "name", name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function updateSeo(path) {
  const blog = path.startsWith("/blog/") ? posts.find((post) => post.slug === path.split("/").pop()) : null;
  const title = blog ? `${blog.title} | SKY AIR COOLER Blog` : `SKY AIR COOLER | ${titleForPath(path)}`;
  const description = blog ? blog.text : "SKY AIR COOLER Punjab provides industrial air coolers, industrial exhaust fans, duct cooling, ventilation planning, and cooling consultation.";
  document.title = title;
  setMetaTag("description", description);
  setMetaTag("og:title", title, true);
  setMetaTag("og:description", description, true);
  if (blog) setMetaTag("og:image", blog.image, true);

  document.querySelectorAll("script[data-seo-schema]").forEach((node) => node.remove());
  if (blog) {
    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.dataset.seoSchema = "true";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: blog.title,
      description: blog.text,
      image: blog.image,
      author: { "@type": "Organization", name: "SKY AIR COOLER" },
      publisher: { "@type": "Organization", name: "SKY AIR COOLER" },
      mainEntityOfPage: window.location.href,
    });
    document.head.appendChild(schema);
  }
}

function pageFor(path, navigate) {
  switch (path) {
    case "/": return <Home navigate={navigate} />;
    case "/about": return <About />;
    case "/products": return <Products navigate={navigate} />;
    case "/cooling-calculator": return <CoolingCalculator navigate={navigate} />;
    case "/industries": return <Industries />;
    case "/installations": return <Installations />;
    case "/gallery": return <Installations />;
    case "/services": return <Services />;
    case "/blog": return <Insights navigate={navigate} />;
    case "/customer-care": return <CustomerCare />;
    case "/contact": return <Contact />;
    case "/quote": return <Quote />;
    case "/insights": return <Insights navigate={navigate} />;
    case "/faq": return <FAQPage />;
    case "/testimonials": return <TestimonialsPage />;
    default: return <NotFound navigate={navigate} />;
  }
}

function useLenis() {
  useEffect(() => {
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (coarsePointer || window.innerWidth < 768) return undefined;
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}

function useGsapReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-reveal]", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 78%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return ref;
}

function navigateClick(navigate, to) {
  return (event) => {
    event.preventDefault();
    navigate(to);
  };
}

function Header({ path, navigate }) {
  const [open, setOpen] = useState(false);
  const isDark = path === "/" || path === "/about";
  return (
    <header className={`fixed left-0 right-0 top-0 z-50 transition ${isDark ? "text-white" : "text-ink"}`}>
      <div className="mx-auto mt-3 flex w-[min(1520px,calc(100%-24px))] items-center justify-between rounded-full border border-white/20 bg-white/75 px-4 py-3 shadow-metal backdrop-blur-2xl lg:px-6">
        <a href="/" onClick={navigateClick(navigate, "/")} className="group flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-cyan shadow-glow"><Fan className="h-5 w-5 animate-spin-slow" /></span>
          <span className="leading-none text-ink">
            <strong className="block font-display text-sm tracking-[0.18em] md:text-base">SKY AIR</strong>
            <span className="text-xs font-semibold tracking-[0.3em] text-cyan-dark">COOLER</span>
          </span>
        </a>
        <nav className="hidden items-center gap-0 xl:flex">
          {routes.filter((item) => ["/", "/about", "/products", "/cooling-calculator", "/industries", "/installations", "/blog", "/customer-care", "/contact"].includes(item.path)).map((item) => (
            <div key={item.path} className="relative">
              <a
                href={item.path}
                onClick={navigateClick(navigate, item.path)}
                className={`rounded-full px-3 py-2 text-[13px] font-semibold text-ink/75 transition hover:bg-ink hover:text-white ${path === item.path ? "bg-ink text-white" : ""}`}
              >
                {item.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${phone.replaceAll(" ", "")}`} className="rounded-full border border-ink/10 px-4 py-2 text-sm font-bold text-ink hover:border-cyan hover:text-cyan-dark">Call</a>
          <a href="/quote" onClick={navigateClick(navigate, "/quote")} className="rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white shadow-glow hover:bg-cyan hover:text-ink">Get Quote</a>
        </div>
        <button className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white xl:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <motion.div initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} className="mx-3 mt-2 rounded-3xl bg-ink p-4 text-white shadow-glow xl:hidden">
          <div className="grid gap-1">
            {[...routes, { path: "/quote", label: "Request Quote" }].map((item) => (
              <a key={item.path} href={item.path} onClick={(e) => { setOpen(false); navigateClick(navigate, item.path)(e); }} className="rounded-2xl px-4 py-3 font-semibold hover:bg-white/10">
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}

function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(52,213,246,.18),transparent_34%),linear-gradient(135deg,rgba(255,255,255,.8),rgba(234,247,251,.9))]" />
      <div className="airflow airflow-one" />
      <div className="airflow airflow-two" />
    </div>
  );
}

function Shell({ children, className = "" }) {
  return <section className={`relative z-10 mx-auto w-[min(1520px,calc(100%-28px))] ${className}`}>{children}</section>;
}

function SectionIntro({ eyebrow, title, text, align = "center" }) {
  return (
    <div className={`mx-auto mb-10 max-w-3xl ${align === "center" ? "text-center" : ""}`}>
      <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-cyan-dark">{eyebrow}</p>
      <h2 className="font-display text-3xl font-black tracking-tight text-ink md:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-8 text-ink/65 md:text-lg">{text}</p>}
    </div>
  );
}

function Home({ navigate }) {
  return (
    <>
      <Hero navigate={navigate} />
      <FeatureStrip />
      <Stats />
      <ProductShowcase navigate={navigate} />
      <PunjabCoverage />
      <WhyChoose />
      <Comparison />
      <VideoSection />
      <Testimonials />
      <FAQCompact />
      <InquiryBanner navigate={navigate} />
    </>
  );
}

function Hero({ navigate }) {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".hero-grid", { yPercent: 8, scrollTrigger: { trigger: ref.current, scrub: 1 } });
      gsap.from(".hero-word", { y: 80, opacity: 0, duration: 1, stagger: 0.07, ease: "power4.out" });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} className="relative z-10 min-h-screen overflow-hidden bg-[linear-gradient(135deg,#f8fdff_0%,#ddf7ff_46%,#effcf3_100%)] text-ink">
      <div className="hero-grid absolute inset-0 bg-grid bg-[length:54px_54px] opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(52,213,246,.34),transparent_30%),radial-gradient(circle_at_18%_78%,rgba(16,185,129,.18),transparent_30%)]" />
      <div className="absolute right-[-10vw] top-[10vh] h-[62vw] max-h-[760px] w-[62vw] max-w-[760px] rounded-full border border-cyan/30 bg-white/35 blur-sm" />
      <Shell className="grid min-h-screen items-center gap-10 pt-28 lg:grid-cols-[1.05fr_.95fr]">
        <div className="hero-copy max-w-4xl pb-12">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-white/70 px-4 py-2 text-sm font-semibold text-cyan-dark shadow-metal backdrop-blur">
            <Sparkles className="h-4 w-4" /> Punjab industrial cooling command center
          </div>
          <h1 className="home-hero-title font-display text-[clamp(3rem,8vw,8.8rem)] font-black leading-[0.88] tracking-tight">
            {["Powerful", "Industrial", "Cooling", "Solutions"].map((word) => <span key={word} className="hero-word block">{word}</span>)}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ink/70 md:text-xl">
            Efficient cooling systems for industries, factories, warehouses, workshops, commercial spaces, and manufacturing units across Punjab.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="/products" onClick={navigateClick(navigate, "/products")} className="group inline-flex items-center justify-center gap-3 rounded-full bg-cyan px-7 py-4 font-black text-ink shadow-glow">
              Explore Products <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
            <a href="/quote" onClick={navigateClick(navigate, "/quote")} className="inline-flex items-center justify-center gap-3 rounded-full border border-cyan/30 bg-white/70 px-7 py-4 font-black text-ink shadow-metal backdrop-blur hover:bg-ink hover:text-white">
              Get Quote <Send className="h-5 w-5" />
            </a>
          </div>
        </div>
        <div className="relative min-h-[520px]">
          <ProductRender />
          <div className="absolute bottom-16 left-0 max-w-xs rounded-3xl border border-cyan/20 bg-white/80 p-5 text-ink shadow-metal backdrop-blur-xl">
            <p className="text-sm text-ink/60">Featured range</p>
            <strong className="mt-1 block text-xl">18000 to 54000 CMH airflow systems</strong>
          </div>
        </div>
      </Shell>
    </section>
  );
}

function ProductRender() {
  return (
    <div className="product-render absolute inset-0 grid place-items-center">
      <div className="relative h-[520px] w-[430px] max-w-[88vw] rotate-[-2deg] rounded-[42px] border border-sky-100 bg-white p-4 shadow-[0_42px_110px_rgba(14,116,144,.22)]">
        <div className="absolute -right-8 top-16 h-72 w-12 rounded-full bg-sky-300/60 blur-2xl" />
        <div className="h-full rounded-[32px] bg-gradient-to-br from-white via-sky-50 to-emerald-50 p-5">
          <div className="mb-2 flex items-center justify-between text-ink">
            <span className="font-display font-black tracking-[0.2em]">SKY AIR COOLER</span>
            <Fan className="h-7 w-7 animate-spin-slow text-cyan-dark" />
          </div>
          <img src={productImages.cooler002} alt="SKY AIR COOLER product" className="h-[420px] w-full object-contain drop-shadow-2xl" />
        </div>
      </div>
      <div className="cooling-wave" />
      <div className="cooling-wave delay" />
    </div>
  );
}

function FeatureStrip() {
  const items = [["Energy Efficient", Zap], ["Heavy Duty Build", ShieldCheck], ["High Air Throw", AirVent], ["Low Maintenance", Wrench], ["Industrial Grade Performance", Gauge]];
  return (
    <Shell className="feature-strip grid gap-4 py-24 md:grid-cols-5">
      {items.map(([label, Icon]) => (
        <motion.div whileHover={{ y: -8 }} key={label} className="feature-tile rounded-3xl border border-white/60 bg-white/80 p-5 shadow-metal backdrop-blur-xl">
          <Icon className="mb-5 h-8 w-8 text-cyan-dark" />
          <strong className="font-display text-lg">{label}</strong>
        </motion.div>
      ))}
    </Shell>
  );
}

function Stats() {
  return (
    <Shell className="py-20">
      <div className="grid overflow-hidden rounded-[2rem] bg-ink text-white md:grid-cols-4">
        {[["10+", "Years application insight"], ["54K", "CMH ventilation range"], ["80%", "Lower energy potential"], ["360", "Degree project support"]].map(([num, label]) => (
          <Counter key={label} num={num} label={label} />
        ))}
      </div>
    </Shell>
  );
}

function Counter({ num, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="border-b border-white/10 p-8 md:border-b-0 md:border-r">
      <motion.strong initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="font-display text-5xl font-black text-cyan">{num}</motion.strong>
      <p className="mt-3 text-white/65">{label}</p>
    </div>
  );
}

function ProductShowcase({ navigate, embedded = false }) {
  return (
    <Shell className={`product-showcase-section ${embedded ? "product-showcase-embedded" : ""} py-20`}>
      <SectionIntro eyebrow="Product Systems" title="Engineered cooling lines for every industrial air path" text="Explore high airflow coolers, duct cooling units, exhaust fans, portable spot systems, and ventilation plans tailored for Punjab facilities." />
      <Swiper modules={[Autoplay, Pagination]} autoplay={{ delay: 2600 }} pagination={{ clickable: true }} spaceBetween={18} breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}>
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} navigate={navigate} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Shell>
  );
}

function ProductCard({ product, navigate, compare, setCompare }) {
  const selected = compare?.includes(product.id);
  return (
    <motion.article whileHover={{ y: -6 }} className="group product-list-card">
      <div className="product-list-image">
        <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-contain p-5 transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/70 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-cyan px-3 py-1 text-xs font-black text-ink">{product.capacity}</span>
      </div>
      <div className="product-list-body">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-cyan-dark">{product.category}</p>
            <h3 className="mt-2 font-display text-2xl font-black">{product.name}</h3>
          </div>
          <span className="product-model-badge rounded-full bg-sky-50 px-3 py-2 text-xs font-black text-ink/60">{product.model}</span>
        </div>
        <p className="mt-3 line-clamp-2 leading-7 text-ink/60">{product.short}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <Spec label="Airflow" value={product.capacity} />
          <Spec label="Area" value={product.area} />
          <Spec label="Power" value={product.power} />
          <Spec label="Discharge" value={product.discharge} />
        </div>
        <div className="mt-6 flex gap-2">
          <button onClick={() => navigate(`/product/${product.id}`)} className="flex-1 rounded-full bg-ink px-4 py-3 text-sm font-black text-white hover:bg-cyan hover:text-ink">View Product</button>
          {setCompare && <button onClick={() => setCompare(product.id)} className={`rounded-full border px-4 py-3 text-sm font-black ${selected ? "border-cyan bg-cyan text-ink" : "border-ink/10"}`}>Compare</button>}
        </div>
      </div>
    </motion.article>
  );
}

function Spec({ label, value }) {
  return <div className="rounded-2xl bg-slate-100 p-3"><span className="block text-xs font-bold uppercase tracking-wider text-ink/45">{label}</span><strong className="text-sm">{value}</strong></div>;
}

function PunjabCoverage() {
  return (
    <Shell className="py-20">
      <div className="grid items-center gap-10 rounded-[2.5rem] bg-white p-6 shadow-metal lg:grid-cols-[.9fr_1.1fr] lg:p-10">
        <div>
          <SectionIntro align="left" eyebrow="Punjab Coverage" title="Fast project support across key industrial belts" text="Serving Ludhiana, Mohali, Jalandhar, Amritsar, Patiala, Bathinda, Mandi Gobindgarh, and surrounding manufacturing clusters with practical cooling guidance." />
          <a href={`tel:${phone.replaceAll(" ", "")}`} className="inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 font-black text-white"><Phone className="h-5 w-5" /> Plan a site visit</a>
        </div>
        <div className="coverage-product-map">
          <img src={productImages.cooler002} alt="SKY AIR COOLER Punjab coverage product" />
          <div className="coverage-orbit">
            {Array.from({ length: 9 }).map((_, i) => <span key={i} style={{ "--i": i }} />)}
          </div>
        </div>
      </div>
    </Shell>
  );
}

function WhyChoose() {
  const ref = useGsapReveal();
  const items = [
    ["Fresh Air Cooling", "Natural evaporative cooling for high-volume spaces."],
    ["Built for Indian Heat", "Heavy duty components for long operating hours."],
    ["Lower Running Cost", "Strong airflow with practical energy consumption."],
    ["Application Guidance", "Product selection based on real site conditions."],
    ["Service Commitment", "Responsive support for installation and seasonal care."],
    ["Scalable Systems", "From single zones to complete ventilation layouts."],
  ];
  return (
    <div ref={ref}>
      <Shell className="py-20">
        <SectionIntro eyebrow="Why Choose SKY AIR COOLER" title="Premium industrial cooling without unnecessary complexity" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map(([title, text]) => (
            <div data-reveal key={title} className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-metal backdrop-blur">
              <Check className="mb-5 h-8 w-8 text-cyan-dark" />
              <h3 className="font-display text-xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-ink/65">{text}</p>
            </div>
          ))}
        </div>
      </Shell>
    </div>
  );
}

function Comparison() {
  const systems = [
    {
      name: "Evaporative Air Cooler",
      text: "Fresh air cooling for large semi-open industrial spaces.",
      verdict: "Best for industrial sheds",
      Icon: AirVent,
      best: true,
      facts: ["Low", "Excellent", "Continuous fresh air", "Factories, warehouses, sheds"],
    },
    {
      name: "Refrigerated AC",
      text: "Closed cooling for sealed rooms and controlled interiors.",
      verdict: "Best for sealed rooms",
      Icon: Snowflake,
      facts: ["High", "Limited", "Mostly recirculated", "Offices and sealed cabins"],
    },
    {
      name: "Fan Only",
      text: "Air movement without temperature drop or fresh cooling media.",
      verdict: "Basic air movement",
      Icon: Fan,
      facts: ["Low", "Moderate", "No cooling media", "Basic ventilation"],
    },
  ];
  const criteria = ["Energy Use", "Open Area Result", "Air Quality", "Best Fit"];
  return (
    <Shell className="py-20">
      <SectionIntro
        eyebrow="Compare"
        title="Choose the system that matches the site, not just the temperature"
        text="A factory floor, warehouse, sealed office, and open shed do not need the same cooling logic. Use this matrix to see where each option performs best."
      />
      <div className="compare-showcase" aria-label="Cooling system comparison">
        <div className="compare-table">
          <div className="compare-corner">
            <span>Decision Matrix</span>
            <strong>Site fit at a glance</strong>
          </div>
          {systems.map(({ name, text, verdict, Icon, best }) => (
            <article key={name} className={`compare-head ${best ? "is-best" : ""}`}>
              {best && <span className="compare-badge">Recommended</span>}
              <div className="compare-icon"><Icon /></div>
              <h3>{name}</h3>
              <p>{text}</p>
              <strong>{verdict}</strong>
            </article>
          ))}

          {criteria.map((label, rowIndex) => (
            <React.Fragment key={label}>
              <div className="compare-row-label">{label}</div>
              {systems.map(({ name, best, facts }) => (
                <div key={`${name}-${label}`} className={`compare-cell ${best ? "is-best" : ""}`}>
                  <span>{facts[rowIndex]}</span>
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </Shell>
  );
}

function VideoSection() {
  return (
    <Shell className="py-20">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ink p-6 text-white shadow-glow md:p-10">
        <div className="absolute inset-0 bg-grid bg-[length:42px_42px] opacity-20" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_.8fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan">Airflow Story</p>
            <h2 className="mt-4 font-display text-4xl font-black md:text-6xl">From heat pockets to controlled air movement</h2>
            <p className="mt-5 max-w-2xl text-white/65">A cinematic product film section placeholder, ready for a factory walkthrough, installation reel, or product explainer video.</p>
          </div>
          <div className="aspect-video rounded-[2rem] border border-white/10 bg-white/10 p-4 backdrop-blur">
            <div className="grid h-full place-items-center rounded-[1.5rem] bg-white/20">
              <button className="grid h-20 w-20 place-items-center rounded-full bg-cyan font-black text-ink shadow-glow">PLAY</button>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

function Testimonials() {
  return (
    <Shell className="py-20">
      <SectionIntro eyebrow="Client Voice" title="Trusted by industrial teams that value uptime" />
      <Swiper modules={[Autoplay, Pagination]} autoplay={{ delay: 3200 }} pagination={{ clickable: true }} spaceBetween={18} breakpoints={{ 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}>
        {testimonials.map(([name, role, quote]) => (
          <SwiperSlide key={name}>
            <ReviewCard name={name} role={role} quote={quote} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Shell>
  );
}

function ReviewCard({ name, role, quote }) {
  return (
    <article className="h-full rounded-3xl border border-white/70 bg-white p-6 shadow-metal">
      <div className="mb-5 flex gap-1 text-cyan-dark">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}</div>
      <p className="leading-8 text-ink/70">"{quote}"</p>
      <div className="mt-7 border-t border-slate-100 pt-5"><strong>{name}</strong><span className="block text-sm text-ink/50">{role}</span></div>
    </article>
  );
}

function FAQCompact() {
  return (
    <Shell className="py-20">
      <SectionIntro eyebrow="FAQ" title="Clear answers before the first site visit" />
      <div className="mx-auto max-w-4xl"><Accordion items={faqs.slice(0, 5)} /></div>
    </Shell>
  );
}

function InquiryBanner({ navigate }) {
  return (
    <Shell className="py-20">
      <div className="overflow-hidden rounded-[2.5rem] bg-cyan p-8 text-ink shadow-glow md:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div><h2 className="font-display text-4xl font-black md:text-6xl">Need a cooling plan for your facility?</h2><p className="mt-4 max-w-2xl text-ink/70">Share your floor area, heat source, product interest, and timeline. We will shape a practical system recommendation.</p></div>
          <a href="/quote" onClick={navigateClick(navigate, "/quote")} className="inline-flex items-center justify-center gap-3 rounded-full bg-ink px-8 py-4 font-black text-white">Request Quote <ArrowRight /></a>
        </div>
      </div>
    </Shell>
  );
}

function About() {
  return (
    <>
      <PageHero eyebrow="About SKY AIR COOLER" title="Industrial cooling expertise for Punjab's fastest moving facilities" text="We bring SKY AIR COOLER product systems, practical application knowledge, and responsive service commitment to factories, warehouses, workshops, and commercial cooling projects." />
      <AboutContent />
    </>
  );
}

function AboutContent() {
  return (
    <>
      <Shell className="grid gap-8 py-20 lg:grid-cols-2">
        <InfoBlock title="Company Introduction" text="SKY AIR COOLER is presented in Punjab as a strong industrial cooling solutions business focused on airflow performance, energy efficiency, and dependable project execution." />
        <InfoBlock title="Vision & Mission" text="Our vision is cleaner, cooler, more productive industrial workspaces. Our mission is to recommend the right cooling and ventilation system with clarity, speed, and long-term service thinking." />
        <InfoBlock title="Infrastructure" text="From site study to installation readiness, our workflow supports product selection, technical coordination, logistics, and after-care for demanding industrial environments." />
        <InfoBlock title="Quality Standards" text="Every recommendation prioritizes airflow, durability, service access, water distribution, motor performance, and easy maintenance." />
      </Shell>
      <Shell className="pb-20">
        <div className="about-signature">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-dark">Cooling Intelligence</p>
            <h2 className="mt-3 font-display text-4xl font-black md:text-6xl">A site-first cooling approach, not a one-size product pitch.</h2>
            <p className="mt-5 text-lg leading-8 text-ink/65">Every industrial space behaves differently. Roof height, worker density, process heat, air openings, water quality, and operating hours all affect the final recommendation. The workflow is built to study these conditions before selecting the right cooler, duct plan, or exhaust configuration.</p>
          </div>
          <div className="about-metrics">
            {[["Heat Load", "Process and roof temperature study"], ["Air Path", "Fresh air inlet and exhaust balance"], ["CMH Match", "Air delivery aligned to floor volume"], ["Care Plan", "Seasonal service and maintenance readiness"]].map(([title, text]) => <article key={title}><strong>{title}</strong><span>{text}</span></article>)}
          </div>
        </div>
      </Shell>
      <Shell className="pb-20">
        <div className="about-capability-grid">
          {[
            ["Industrial Product Guidance", "Model selection based on airflow, discharge type, site opening, and application area."],
            ["Ventilation Planning", "Exhaust fan and cooler placement designed to reduce heat pockets and stale air."],
            ["Installation Coordination", "Support for mounting, ducting, water line, electrical readiness, and commissioning."],
            ["Long-Term Reliability", "Maintenance planning for pads, pumps, motors, filters, and seasonal startup."],
            ["Punjab Market Response", "Practical support for Ludhiana, Mohali, Jalandhar, Amritsar, Patiala, and nearby industrial belts."],
            ["Energy Saving Focus", "Fresh-air evaporative systems planned to reduce power load compared with heavy refrigeration in large spaces."],
          ].map(([title, text]) => <article key={title}><Check /><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </Shell>
      <Timeline />
    </>
  );
}

function InfoBlock({ title, text }) {
  return <div className="rounded-[2rem] bg-white p-8 shadow-metal"><h2 className="font-display text-3xl font-black">{title}</h2><p className="mt-4 leading-8 text-ink/65">{text}</p></div>;
}

function Timeline() {
  const steps = [["Inspect", "Site airflow, dimensions, heat source, and process need."], ["Recommend", "Product capacity, quantity, placement, and expected coverage."], ["Install", "Mounting, electrical readiness, ducting, drainage, and startup support."], ["Maintain", "Seasonal checks and uptime-focused care."]];
  return (
    <Shell className="pb-24">
      <SectionIntro eyebrow="Process Timeline" title="A clean project path from heat study to running system" />
      <div className="grid gap-4 md:grid-cols-4">{steps.map(([t, d], i) => <div key={t} className="rounded-3xl bg-ink p-6 text-white shadow-glow"><span className="text-5xl font-black text-cyan">0{i + 1}</span><h3 className="mt-6 font-display text-2xl font-black">{t}</h3><p className="mt-3 text-white/65">{d}</p></div>)}</div>
    </Shell>
  );
}

function PageHero({ eyebrow, title, text }) {
  return (
    <section className="relative z-10 overflow-hidden bg-[linear-gradient(135deg,#ffffff_0%,#dff7ff_48%,#f0fff6_100%)] pt-36 text-ink">
      <div className="absolute inset-0 bg-grid bg-[length:48px_48px] opacity-35" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_15%,rgba(52,213,246,.28),transparent_28%)]" />
      <Shell className="pb-20 pt-10">
        <p className="text-sm font-black uppercase tracking-[0.3em] text-cyan-dark">{eyebrow}</p>
        <h1 className="page-hero-title mt-5 max-w-5xl font-display text-5xl font-black leading-tight md:text-7xl">{title}</h1>
        {text && <p className="mt-6 max-w-3xl text-lg leading-8 text-ink/65">{text}</p>}
      </Shell>
    </section>
  );
}

function Products({ navigate }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [minAir, setMinAir] = useState(0);
  const [compare, setCompareState] = useState([]);
  const [quick, setQuick] = useState(null);
  const filtered = products.filter((p) => (category === "All" || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()) && p.airflow >= minAir);
  const toggleCompare = (id) => setCompareState((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev.slice(-1), id]);
  return (
    <>
      <PageHero eyebrow="Products" title="SKY AIR COOLER product range" text="Explore industrial evaporative air coolers, commercial coolers, and Skyex exhaust fans with model-wise specifications." />
      <Shell className="py-16">
        <div className="product-catalog-head">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-dark">Catalog Control</p>
            <h2 className="mt-3 font-display text-4xl font-black md:text-5xl">{filtered.length} products matched</h2>
            <p className="mt-3 max-w-2xl leading-7 text-ink/60">Use category, airflow, and search filters to compare official SKY AIR COOLER product models before opening a full product page.</p>
          </div>
          <div className="product-category-pills">
            {["All", ...categories].map((item) => <button key={item} onClick={() => setCategory(item)} className={category === item ? "active" : ""}>{item}</button>)}
          </div>
        </div>
        <div className="mb-8 grid gap-3 rounded-[2rem] bg-white/85 p-4 shadow-metal backdrop-blur lg:grid-cols-[1fr_auto]">
          <label className="flex items-center gap-3 rounded-2xl bg-sky-50 px-4 ring-1 ring-sky-100"><Search className="h-5 w-5 text-cyan-dark" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by model or product name" className="w-full bg-transparent py-4 outline-none" /></label>
          <label className="product-airflow-filter flex items-center gap-3 rounded-2xl bg-sky-50 px-4 py-3 text-sm font-bold ring-1 ring-sky-100"><SlidersHorizontal className="h-5 w-5 text-cyan-dark" /> Min airflow <input type="range" min="0" max="54000" step="6000" value={minAir} onChange={(e) => setMinAir(Number(e.target.value))} /> {minAir} CMH</label>
        </div>
        <div className="product-catalog-grid">{filtered.map((product) => <div key={product.id} onDoubleClick={() => setQuick(product)}><ProductCard product={product} navigate={navigate} compare={compare} setCompare={toggleCompare} /></div>)}</div>
        {compare.length > 0 && <CompareBar ids={compare} navigate={navigate} />}
      </Shell>
      {quick && <QuickModal product={quick} onClose={() => setQuick(null)} navigate={navigate} />}
    </>
  );
}

function CompareBar({ ids, navigate }) {
  const selected = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  const ready = selected.length === 2;
  return (
    <div className="compare-dock sticky bottom-5 z-30 mx-auto mt-8 max-w-5xl">
      <div>
        <span>{ready ? selected.map((p) => p.name).join(" vs ") : `${selected.length}/2 product selected for comparison`}</span>
        <button
          disabled={!ready}
          onClick={() => ready && navigate(`/compare/${selected[0].id}-vs-${selected[1].id}`)}
        >
          Open Comparison
        </button>
      </div>
    </div>
  );
}

function ProductComparePage({ ids, navigate }) {
  const selected = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean).slice(0, 2);
  const [left, right] = selected.length === 2 ? selected : products.slice(0, 2);
  const specValue = (product, label) => product.specs.find(([name]) => name === label)?.[1] || "-";
  const baseRows = [
    ["Category", left.category, right.category],
    ["Model", left.model, right.model],
    ["Air Delivery", left.capacity || specValue(left, "Air Delivery"), right.capacity || specValue(right, "Air Delivery")],
    ["Cooling / Ventilation Area", left.area, right.area],
    ["Power", left.power, right.power],
    ["Discharge / Mounting", left.discharge, right.discharge],
    ["Best Applications", left.applications.slice(0, 3).join(", "), right.applications.slice(0, 3).join(", ")],
  ];
  const specLabels = Array.from(new Set([...left.specs, ...right.specs].map(([label]) => label)));
  const specRows = specLabels
    .filter((label) => !["Brand", "Model", "Air Delivery", "Power", "Discharge", "Cooling Area"].includes(label))
    .map((label) => [label, specValue(left, label), specValue(right, label)]);
  const rows = [...baseRows, ...specRows];
  const higherAirflow = left.airflow === right.airflow ? "Both products deliver the same airflow rating." : left.airflow > right.airflow ? `${left.name} has higher air delivery.` : `${right.name} has higher air delivery.`;
  const sameCategory = left.category === right.category;

  return (
    <>
      <PageHero
        eyebrow="Product Comparison"
        title={`${left.name} vs ${right.name}`}
        text="Review airflow, power, mounting, use case, specifications, advantages, and site fit in one clean comparison before selecting a model."
      />
      <Shell className="py-16">
        <section className="product-compare-hero">
          {[left, right].map((product) => (
            <article key={product.id}>
              <img src={product.image} alt={product.name} />
              <p>{product.category}</p>
              <h2>{product.name}</h2>
              <div>
                <span><small>Airflow</small>{product.capacity}</span>
                <span><small>Power</small>{product.power}</span>
                <span><small>Fit</small>{product.area}</span>
              </div>
              <button onClick={() => navigate(`/product/${product.id}`)}>View Product <ArrowRight /></button>
            </article>
          ))}
        </section>

        <section className="compare-insights">
          <article><BarChart3 /><strong>{higherAirflow}</strong><span>Useful when the site needs more air exchange or larger zone coverage.</span></article>
          <article><Gauge /><strong>{sameCategory ? "Same product category." : "Different product category."}</strong><span>{sameCategory ? "Compare capacity, size, and power closely." : "Choose based on cooling need versus ventilation/exhaust need."}</span></article>
          <article><ShieldCheck /><strong>Final selection depends on site condition.</strong><span>Opening size, roof heat, dust, humidity, ducting, and worker density can change the recommendation.</span></article>
        </section>

        <section className="product-compare-table" aria-label="Detailed product comparison">
          <div className="compare-table-head">
            <span>Comparison Point</span>
            <strong>{left.name}</strong>
            <strong>{right.name}</strong>
          </div>
          {rows.map(([label, leftValue, rightValue]) => (
            <div key={label} className={leftValue !== rightValue ? "has-difference" : ""}>
              <span>{label}</span>
              <strong>{leftValue}</strong>
              <strong>{rightValue}</strong>
            </div>
          ))}
        </section>

        <section className="compare-advantage-grid">
          {[left, right].map((product) => (
            <article key={product.id}>
              <p>Why choose {product.model}</p>
              <h3>{product.name}</h3>
              <div>
                {product.advantages.slice(0, 6).map(([title, text]) => (
                  <span key={title}><Check /> <strong>{title}</strong><small>{text}</small></span>
                ))}
              </div>
            </article>
          ))}
        </section>
      </Shell>
    </>
  );
}

function QuickModal({ product, onClose, navigate }) {
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/70 p-4 backdrop-blur">
      <motion.div initial={{ scale: .94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-h-[92vh] w-full max-w-4xl overflow-auto rounded-[2rem] bg-white p-5 shadow-glow">
        <button onClick={onClose} className="float-right grid h-10 w-10 place-items-center rounded-full bg-ink text-white"><X /></button>
        <div className="grid gap-6 lg:grid-cols-2">
          <img src={product.image} alt={product.name} className="h-80 w-full rounded-3xl bg-gradient-to-br from-white via-sky-50 to-emerald-50 object-contain p-5" />
          <div><p className="font-bold text-cyan-dark">{product.category}</p><h2 className="mt-2 font-display text-4xl font-black">{product.name}</h2><p className="mt-4 text-ink/65">{product.short}</p><div className="mt-5 grid grid-cols-2 gap-3"><Spec label="Airflow" value={product.capacity} /><Spec label="Power" value={product.power} /></div><button onClick={() => navigate(`/product/${product.id}`)} className="mt-6 rounded-full bg-ink px-6 py-3 font-black text-white">Open Full Page</button></div>
        </div>
      </motion.div>
    </div>
  );
}

function SpecTable() {
  return (
    <div className="mt-14 overflow-hidden rounded-[2rem] bg-white shadow-metal">
      <div className="grid grid-cols-5 bg-ink p-4 text-sm font-black text-white"><span>Model</span><span>Category</span><span>Airflow</span><span>Power</span><span>Discharge</span></div>
      {products.map((p) => <div key={p.id} className="grid grid-cols-5 border-t border-slate-100 p-4 text-sm"><span className="font-bold">{p.name}</span><span>{p.category}</span><span>{p.capacity}</span><span>{p.power}</span><span>{p.discharge}</span></div>)}
    </div>
  );
}

function ProductDetail({ id, navigate }) {
  const product = products.find((p) => p.id === id) || products[0];
  const [tab, setTab] = useState("Specs");
  return (
    <>
      <PageHero eyebrow={product.category} title={product.name} text={product.short} />
      <Shell className="product-detail-layout grid gap-8 py-16 xl:grid-cols-[minmax(0,1fr)_390px]">
        <div className="product-detail-main">
          <div className="product-detail-stage">
            <div className="product-thumb-rail">{[product.image, ...products.filter((p) => p.id !== product.id).slice(0, 4).map((p) => p.image)].map((img, index) => <img key={`${img}-${index}`} src={img} alt="" loading="lazy" decoding="async" />)}</div>
            <div className="zoom-card"><img src={product.image} alt={product.name} loading="eager" decoding="async" /><div className="viewer360"><Fan className="animate-spin-slow" /> Full product view</div></div>
          </div>
          <div className="product-info-tabs mt-8 rounded-[2rem] bg-white p-5 shadow-metal">
            <div className="mb-5 flex flex-wrap gap-2">{["Specs", "Advantages", "Applications", "Support"].map((t) => <button key={t} onClick={() => setTab(t)} className={`rounded-full px-5 py-3 font-black ${tab === t ? "bg-ink text-white" : "bg-slate-100"}`}>{t}</button>)}</div>
            <AnimatePresence mode="wait"><motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{tabContent(tab, product)}</motion.div></AnimatePresence>
          </div>
          <ProductAdvantages product={product} />
          <ProductApplications product={product} />
          <ProductShowcase navigate={navigate} embedded />
        </div>
        <aside className="sticky top-28 h-fit rounded-[2rem] bg-[linear-gradient(135deg,#123C69,#0f88a7)] p-6 text-white shadow-glow">
          <h3 className="font-display text-2xl font-black">Inquiry Form</h3>
          <MiniForm product={product.name} />
          <a href={productWhatsappUrl(product.name)} target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 rounded-full bg-cyan px-5 py-3 font-black text-ink"><MessageCircle /> WhatsApp Inquiry</a>
          <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 font-black"><FileDown /> Download Brochure</button>
        </aside>
      </Shell>
    </>
  );
}

function tabContent(tab, product) {
  if (tab === "Specs") return <div className="product-spec-table overflow-hidden rounded-3xl border border-sky-100 bg-white">{product.specs.map(([label, value]) => <div key={label} className="product-spec-row grid grid-cols-[.85fr_1.15fr] border-b border-sky-50 p-4 text-sm last:border-b-0 md:text-base"><span className="font-black uppercase tracking-wider text-ink/45">{label}</span><strong>{value}</strong></div>)}</div>;
  if (tab === "Advantages") return <ul className="grid gap-3 md:grid-cols-2">{product.advantages.map(([title, text]) => <li key={title} className="rounded-2xl bg-slate-100 p-4"><strong className="block text-ink">{title}</strong><span className="mt-2 block leading-7 text-ink/60">{text}</span></li>)}</ul>;
  if (tab === "Applications") return <ul className="grid gap-3 md:grid-cols-2">{product.applications.map((item) => <li key={item} className="rounded-2xl bg-sky-50 p-4 font-bold text-ink/75"><Check className="mr-2 inline h-5 w-5 text-cyan-dark" />{item}</li>)}</ul>;
  return <ProductSupport product={product} />;
}

function ProductSupport({ product }) {
  const isExhaust = product.category === "Industrial Exhaust Fans";
  const supportItems = isExhaust
    ? [
      ["Mounting Check", "Wall opening, frame grip, shutter clearance, and vibration control are checked before startup.", Wrench],
      ["Air Balance", "Fresh-air inlet path and exhaust direction are reviewed so heat does not remain trapped.", AirVent],
      ["Motor Care", "Electrical supply, blade rotation, grill cleaning, and motor load are part of service guidance.", Gauge],
      ["Service Follow-up", "Share fan size, installation photo, running sound, and site city for faster support.", Headphones],
    ]
    : [
      ["Placement Planning", `${product.discharge} layout, air throw, duct entry, and service access are reviewed for ${product.model}.`, MapPin],
      ["Water System", "Tank, pump, float valve, distribution pipe, and pad wetting pattern are checked during service.", Wrench],
      ["Seasonal Startup", "Pads, motor, fan, wiring, drain, and water quality are inspected before peak summer use.", ShieldCheck],
      ["Service Follow-up", "Share model name, purchase detail, issue photo, and site city for quick customer care response.", Headphones],
    ];

  return (
    <div className="product-support-grid">
      {supportItems.map(([title, text, Icon]) => (
        <article key={title}>
          <Icon />
          <strong>{title}</strong>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}

function ProductAdvantages({ product }) {
  const IconSet = [BadgeCheck, Grid3X3, Gauge, CircuitBoard, AirVent, Fan, Zap, ShieldCheck, Wrench, Sparkles];
  return (
    <section className="product-advantages-section">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-dark">Advantages</p>
        <h2 className="mt-3 font-display text-4xl font-black md:text-5xl">Advantages of <span className="text-cyan-dark">{product.name}</span></h2>
        <div className="mt-8 grid gap-5">
          {product.advantages.map(([title, text], index) => {
            const Icon = IconSet[index % IconSet.length];
            return (
              <article key={title} className="advantage-line">
                <span><Icon /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div className="advantage-product-panel">
        <img src={product.image} alt={product.name} />
        <div className="advantage-stats">
          <strong>{product.capacity}<span>CMH</span></strong>
          <strong>{product.area}<span>cooling area</span></strong>
          <strong>{product.power}<span>unit power</span></strong>
        </div>
      </div>
    </section>
  );
}

function ProductApplications({ product }) {
  return (
    <section className="product-applications-section">
      <div className="application-label">Applications</div>
      <div className="application-list">
        {product.applications.map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</div>)}
      </div>
    </section>
  );
}

function Industries() {
  return (
    <>
      <PageHero eyebrow="Industries We Serve" title="Industrial cooling for every high-heat application" text="Fresh-air cooling, exhaust ventilation, and air movement planning for production, public, commercial, religious, and open-area spaces." />
      <Shell className="industries-grid py-16">
        {industries.map(([name, Icon], index) => (
          <motion.article whileHover={{ y: -8 }} key={name} className="industry-card">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <Icon />
            <h2>{name}</h2>
            <p>Air cooler and exhaust fan planning for heat removal, fresh air comfort, and reliable daily operation.</p>
          </motion.article>
        ))}
      </Shell>
    </>
  );
}

function Installations() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const cats = ["All", ...new Set(installations.map((item) => item.category))];
  const items = installations.filter((item) => filter === "All" || item.category === filter);
  const featured = installations.slice(0, 3);
  return (
    <>
      <PageHero eyebrow="Our Installation" title="Real installations from factory walls, rooftops, and commercial sites" text="See SKY AIR COOLER air coolers, duct lines, and exhaust fans installed on working buildings with proper mounting, coverage, and service access." />
      <Shell className="installation-page py-16">
        <div className="installation-feature-grid">
          <button onClick={() => setLightbox(featured[0])} className="installation-feature-card is-large">
            <img src={featured[0].image} alt={featured[0].title} loading="eager" decoding="async" />
            <span><small>{featured[0].category}</small><strong>{featured[0].title}</strong>{featured[0].text}</span>
          </button>
          {featured.slice(1).map((item) => (
            <button key={item.title} onClick={() => setLightbox(item)} className="installation-feature-card">
              <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
              <span><small>{item.category}</small><strong>{item.title}</strong>{item.text}</span>
            </button>
          ))}
        </div>

        <div className="installation-toolbar">
          <div>
            <p>Installation Library</p>
            <h2>{items.length} site photos</h2>
          </div>
          <div>{cats.map((c) => <button key={c} onClick={() => setFilter(c)} className={filter === c ? "active" : ""}>{c}</button>)}</div>
        </div>

        <div className="installation-board">
          {items.map((item, index) => (
            <motion.button
              whileHover={{ y: -6 }}
              key={item.title}
              onClick={() => setLightbox(item)}
              className={`installation-card ${index % 7 === 0 ? "wide" : ""} ${index % 5 === 0 ? "tall" : ""}`}
            >
              <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
              <span><small>{item.category}</small><strong>{item.title}</strong></span>
            </motion.button>
          ))}
        </div>
      </Shell>
      {lightbox && (
        <div onClick={() => setLightbox(null)} className="installation-lightbox fixed inset-0 z-[70] grid place-items-center bg-sky-950/70 p-4 backdrop-blur">
          <div onClick={(event) => event.stopPropagation()}>
            <button onClick={() => setLightbox(null)} aria-label="Close installation photo"><X /></button>
            <img src={lightbox.image} alt={lightbox.title} />
            <div><strong>{lightbox.title}</strong><span>{lightbox.category}</span></div>
          </div>
        </div>
      )}
    </>
  );
}

function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Complete support for cooling, ventilation, and long-term uptime" />
      <Shell className="grid gap-5 py-16 md:grid-cols-2 xl:grid-cols-3">{services.map(([name, text, Icon]) => <motion.article whileHover={{ y: -8 }} key={name} className="rounded-[2rem] bg-white p-7 shadow-metal"><Icon className="mb-6 h-10 w-10 text-cyan-dark" /><h2 className="font-display text-2xl font-black">{name}</h2><p className="mt-3 leading-8 text-ink/65">{text}</p></motion.article>)}</Shell>
    </>
  );
}

function CustomerCare() {
  const quickActions = [
    ["Call Support", phone, `tel:${phone.replaceAll(" ", "")}`, Phone],
    ["WhatsApp Issue", "Send photos and model number", leadMessageUrl("Hello SKY AIR COOLER, I need customer care support. I will share product photos, model number, and issue details."), MessageCircle],
    ["Email Service Desk", email, `mailto:${email}`, Mail],
  ];
  const careFlow = [
    ["Log", "Share model, site, issue, and photos."],
    ["Check", "Team reviews pads, pump, motor, fan, wiring, and airflow symptoms."],
    ["Guide", "Receive quick checks or visit recommendation."],
    ["Resolve", "Service, replacement, maintenance, or warranty direction is planned."],
  ];
  const healthChecks = [
    ["Pads", "Clean media, even water flow, no mineral choking."],
    ["Pump", "Strong circulation, clean tank, stable water level."],
    ["Fan", "No vibration, clean blade, clear grill and shutter."],
    ["Power", "Safe wiring, proper supply, protected motor load."],
  ];
  return (
    <>
      <PageHero eyebrow="Customer Care" title="Service support built around uptime, airflow, and fast diagnosis" text="A focused help desk for industrial air coolers, duct systems, commercial coolers, and exhaust fans after installation." />
      <Shell className="care-desk py-16">
        <section className="care-command">
          <div className="care-command-copy">
            <p>Support Desk</p>
            <h2>Get the right check before the machine stops your working day.</h2>
            <span>Share product model, site photo, running sound, water flow condition, and issue timing for a faster response.</span>
            <div className="care-command-actions">
              {quickActions.map(([label, text, href, Icon], index) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
                  <Icon />
                  <span><small>{String(index + 1).padStart(2, "0")}</small><strong>{label}</strong>{text}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="care-machine-panel">
            <div className="care-fan-ring"><Fan /></div>
            <img src={productImages.cooler002} alt="SKY AIR COOLER customer care product support" />
            <div className="care-machine-status">
              {healthChecks.map(([label, text]) => <span key={label}><strong>{label}</strong>{text}</span>)}
            </div>
          </div>
        </section>

        <section className="care-flow">
          {careFlow.map(([title, text], index) => (
            <article key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{title}</strong>
              <p>{text}</p>
            </article>
          ))}
        </section>

        <section className="care-category-grid">
          {customerCareSections.map(({ title, subtitle, Icon, points }, index) => (
            <article key={title} className="care-category-card">
              <div className="care-card-head">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <Icon />
              </div>
              <h2>{title}</h2>
              <p>{subtitle}</p>
              <div>
                {points.map((point) => <span key={point}><Check />{point}</span>)}
              </div>
            </article>
          ))}
        </section>

        <section className="care-query-panel">
          <div>
            <p>Service Request</p>
            <h2>Submit model, invoice detail, photos note, or site issue for follow-up.</h2>
            <div className="care-query-hints">
              {["Model name", "Site city", "Issue photo", "Purchase detail"].map((item) => <span key={item}><BadgeCheck />{item}</span>)}
            </div>
          </div>
          <MiniForm product="Customer Care Support" />
        </section>
      </Shell>
    </>
  );
}

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Plan an industrial cooling site visit" text="Share the space, heat source, and product interest. SKY AIR COOLER will help shape the right air cooler, exhaust fan, duct cooling, or ventilation recommendation." />
      <Shell className="py-16">
        <div className="contact-experience">
          <div className="contact-form-panel">
            <div className="contact-kicker"><MessageCircle /><span>Fast Inquiry Desk</span></div>
            <h2>Send your factory cooling requirement</h2>
            <p>Use this form for industrial air cooler, duct air cooler, commercial air cooler, exhaust fan, and ventilation planning inquiries across Punjab.</p>
            <MiniForm />
          </div>

          <div className="contact-side-panel">
            <div className="contact-action-grid">
              <ContactTile icon={Phone} title="Call" text={phone} />
              <ContactTile icon={Mail} title="Email" text={email} />
              <ContactTile icon={MapPin} title="Coverage" text="Punjab industrial and commercial regions" />
              <ContactTile icon={Clock3} title="Office Timing" text="Mon-Sat, 9:30 AM to 7:00 PM" />
            </div>
            <div className="contact-route-card">
              <div>
                <MapPin />
                <span>Punjab Service Coverage</span>
                <strong>Ludhiana, Mohali, Jalandhar, Amritsar, Patiala, Bathinda, Mandi Gobindgarh</strong>
              </div>
              <div className="contact-route-line">
                {["Site Study", "Airflow Plan", "Product Quote", "Install Support"].map((step, index) => (
                  <span key={step}><small>{String(index + 1).padStart(2, "0")}</small>{step}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Shell>
    </>
  );
}

function ContactTile({ icon: Icon, title, text }) {
  return <div className="contact-tile"><Icon /><div><strong>{title}</strong><p>{text}</p></div></div>;
}

function Quote() {
  return (
    <>
      <PageHero eyebrow="Request Quote" title="Share your site details for a precise cooling recommendation" />
      <Shell className="py-16"><QuoteForm /></Shell>
    </>
  );
}

function FormCard({ title = "Inquiry form" }) {
  return <div className="form-card"><h2>{title}</h2><MiniForm /></div>;
}

function MiniForm({ product = "" }) {
  const [sent, setSent] = useState(false);
  const [leadLinks, setLeadLinks] = useState(null);
  const [crmStatus, setCrmStatus] = useState(null);
  const submitLead = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const phoneValue = data.get("phone");
    const productValue = data.get("product") || "General inquiry";
    const requirement = data.get("requirement");
    const message = `Hello SKY AIR COOLER, I need help with an industrial cooling inquiry.\nName: ${name}\nPhone: ${phoneValue}\nProduct Interest: ${productValue}\nRequirement: ${requirement}`;
    const payload = makeLeadPayload("Inquiry form", {
      name,
      phone: phoneValue,
      product: productValue,
      requirement,
      whatsappMessage: message,
    });
    setLeadLinks({
      whatsapp: leadMessageUrl(message),
      email: emailLeadUrl(`Cooling inquiry - ${productValue}`, message),
    });
    setCrmStatus({ ok: false, message: "Saving lead to CRM sheet..." });
    saveLeadToSheet(payload).then(setCrmStatus).catch(() => setCrmStatus({ ok: false, message: "CRM sheet sync could not complete." }));
    setSent(true);
    window.open(leadMessageUrl(message), "_blank", "noopener,noreferrer");
  };
  return (
    <form onSubmit={submitLead} className="mt-5 grid gap-3">
      <input required name="name" placeholder="Name" className="field" />
      <input required name="phone" placeholder="Phone" className="field" />
      <input name="product" defaultValue={product} placeholder="Product interest" className="field" />
      <textarea required name="requirement" placeholder="Requirement" className="field min-h-28" />
      <button className="rounded-full bg-cyan px-6 py-4 font-black text-ink">Submit Inquiry</button>
      {sent && <motion.div initial={{ scale: .9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="lead-actions rounded-2xl bg-emerald-50 p-4 font-bold text-emerald-700"><p>Inquiry prepared. Continue through WhatsApp or email.</p>{crmStatus && <small>{crmStatus.message}</small>}{leadLinks && <div><a href={leadLinks.whatsapp} target="_blank" rel="noreferrer">Open WhatsApp</a><a href={leadLinks.email}>Send Email</a></div>}</motion.div>}
    </form>
  );
}

function QuoteForm() {
  const [sent, setSent] = useState(false);
  const [leadLinks, setLeadLinks] = useState(null);
  const [crmStatus, setCrmStatus] = useState(null);
  const productOptions = ["Product selection", ...products.map((p) => p.name)];
  const requirementOptions = ["Cooling requirement", "Full floor cooling", "Spot cooling", "Ventilation plus cooling", "Heat extraction"];
  const budgetOptions = ["Budget range", "Below Rs. 1 lakh", "Rs. 1-3 lakh", "Rs. 3-8 lakh", "Project based"];
  const [quoteChoices, setQuoteChoices] = useState({
    product: productOptions[0],
    requirementType: requirementOptions[0],
    budget: budgetOptions[0],
  });
  const updateChoice = (name, value) => setQuoteChoices((prev) => ({ ...prev, [name]: value }));
  const submitQuote = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Hello SKY AIR COOLER, I need a product quote.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email")}`,
      `Product: ${data.get("product")}`,
      `Quantity: ${data.get("quantity")}`,
      `Industry/Application: ${data.get("industry")}`,
      `Area Dimensions: ${data.get("area")}`,
      `Cooling Requirement: ${data.get("requirementType")}`,
      `Budget Range: ${data.get("budget")}`,
      `Site Details: ${data.get("details")}`,
    ].join("\n");
    const payload = makeLeadPayload("Quote form", {
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      product: data.get("product"),
      quantity: data.get("quantity"),
      industry: data.get("industry"),
      area: data.get("area"),
      requirementType: data.get("requirementType"),
      budget: data.get("budget"),
      details: data.get("details"),
      whatsappMessage: message,
    });
    setLeadLinks({
      whatsapp: leadMessageUrl(message),
      email: emailLeadUrl("Product quote request - SKY AIR COOLER", message),
    });
    setCrmStatus({ ok: false, message: "Saving quote lead to CRM sheet..." });
    saveLeadToSheet(payload).then(setCrmStatus).catch(() => setCrmStatus({ ok: false, message: "CRM sheet sync could not complete." }));
    setSent(true);
    window.open(leadMessageUrl(message), "_blank", "noopener,noreferrer");
  };
  return (
    <form onSubmit={submitQuote} className="quote-form grid gap-4 rounded-[2rem] bg-white p-6 shadow-metal lg:grid-cols-2">
      <input required name="name" className="field" placeholder="Name" />
      <input required name="phone" className="field" placeholder="Phone" />
      <input name="email" className="field lg:col-span-2" type="email" placeholder="Email" />
      <ThemedOptionPicker name="product" label="Product selection" value={quoteChoices.product} options={productOptions} onChange={(value) => updateChoice("product", value)} className="lg:col-span-2" />
      <input name="quantity" className="field" type="number" placeholder="Quantity" />
      <input name="industry" className="field" placeholder="Industry / application" />
      <input name="area" className="field" placeholder="Area dimensions" />
      <ThemedOptionPicker name="requirementType" label="Cooling requirement" value={quoteChoices.requirementType} options={requirementOptions} onChange={(value) => updateChoice("requirementType", value)} />
      <ThemedOptionPicker name="budget" label="Budget range" value={quoteChoices.budget} options={budgetOptions} onChange={(value) => updateChoice("budget", value)} />
      <input className="field lg:col-span-2" type="file" />
      <textarea name="details" className="field min-h-32 lg:col-span-2" placeholder="Describe site heat load, roof height, openings, and timeline" />
      <button className="rounded-full bg-ink px-8 py-4 font-black text-white lg:col-span-2">Send Quote Request</button>
      {sent && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="lead-actions rounded-3xl bg-cyan p-6 text-center font-display text-2xl font-black text-ink lg:col-span-2"><p>Quote request prepared.</p>{crmStatus && <small>{crmStatus.message}</small>}{leadLinks && <div><a href={leadLinks.whatsapp} target="_blank" rel="noreferrer">Open WhatsApp</a><a href={leadLinks.email}>Send Email</a></div>}</motion.div>}
    </form>
  );
}

function ThemedOptionPicker({ name, label, value, options, onChange, className = "" }) {
  const [open, setOpen] = useState(false);
  const selected = value || options[0];
  const isPlaceholder = selected === options[0];
  return (
    <div className={`quote-option-picker ${open ? "is-open" : ""} ${className}`}>
      <input type="hidden" name={name} value={selected} />
      <button type="button" className="quote-option-trigger" onClick={() => setOpen((current) => !current)} aria-expanded={open}>
        <span>
          <small>{label}</small>
          <strong className={isPlaceholder ? "is-placeholder" : ""}>{selected}</strong>
        </span>
        <ChevronDown />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="quote-option-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            {options.map((option, index) => {
              const active = option === selected;
              return (
                <button
                  type="button"
                  key={option}
                  className={active ? "active" : ""}
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{option}</strong>
                  {active && <Check />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CoolingCalculator({ navigate }) {
  const [form, setForm] = useState({ length: 100, width: 60, height: 18, workers: 30, heat: "medium" });
  const heatFactor = { low: 18, medium: 24, high: 32 }[form.heat];
  const length = Number(form.length) || 0;
  const width = Number(form.width) || 0;
  const height = Number(form.height) || 0;
  const workers = Number(form.workers) || 0;
  const area = length * width;
  const volume = area * height;
  const cfm = Math.round((volume * heatFactor) / 60 + workers * 45);
  const cmh = Math.round(cfm * 1.699);
  const suggestedCoolers = Math.max(1, Math.ceil(cmh / 18000));
  const recommendedModels = useMemo(() => {
    const coolerModels = products.filter((product) => product.category !== "Industrial Exhaust Fans" && product.airflow > 0);
    return coolerModels
      .map((product) => {
        const count = Math.max(1, Math.ceil(cmh / product.airflow));
        const totalAirflow = count * product.airflow;
        return { product, count, totalAirflow, spareAirflow: totalAirflow - cmh };
      })
      .sort((a, b) => a.count - b.count || a.spareAirflow - b.spareAirflow || b.product.airflow - a.product.airflow)
      .slice(0, 3);
  }, [cmh]);
  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const fields = [
    ["length", "Length", "ft", 20, 500],
    ["width", "Width", "ft", 20, 300],
    ["height", "Roof Height", "ft", 8, 45],
    ["workers", "Workers", "people", 0, 300],
  ];
  const heatOptions = [
    ["low", "Low", "Storage / light work"],
    ["medium", "Medium", "Regular industrial work"],
    ["high", "High", "Process heat / dense activity"],
  ];
  return (
    <>
      <PageHero eyebrow="Cooling Calculator" title="Calculate Your Cooling Requirement" text="Estimate industrial airflow demand using floor size, roof height, worker load, and heat intensity. This gives visitors a fast starting point before requesting a site-specific quote." />
      <Shell className="py-16">
        <div className="calculator-grid">
          <form className="calculator-panel">
            <div className="calculator-panel-head">
              <span><SlidersHorizontal /></span>
              <div>
                <p>Site Inputs</p>
                <h2>Factory dimensions and heat load</h2>
              </div>
            </div>
            <div className="calculator-fields">
              {fields.map(([key, label, unit, min, max]) => (
                <label key={key} className="calculator-field">
                  <span>{label}<small>{unit}</small></span>
                  <input type="number" min={min} max={max} value={form[key]} onChange={(e) => update(key, e.target.value)} />
                </label>
              ))}
            </div>
            <div className="heat-selector">
              <p>Heat Intensity</p>
              <div>
                {heatOptions.map(([value, label, text]) => (
                  <button key={value} type="button" className={form.heat === value ? "active" : ""} onClick={() => update("heat", value)}>
                    <strong>{label}</strong>
                    <span>{text}</span>
                  </button>
                ))}
              </div>
            </div>
          </form>

          <div className="calculator-result">
            <div className="cooling-visual" aria-hidden="true">
              <div className="cooling-fan"><Fan /></div>
              <div className="cooling-airflow">
                <span />
                <span />
                <span />
                <span />
              </div>
              <img src={productImages.cooler002} alt="" />
            </div>
            <div className="calculator-result-card">
              <div className="calculator-result-title">
                <Calculator />
                <div>
                  <p>Estimated airflow requirement</p>
                  <strong>{cmh.toLocaleString()} CMH</strong>
                </div>
              </div>
              <div className="calculator-stats">
                <span><small>Area</small>{area.toLocaleString()} sq.ft.</span>
                <span><small>Volume</small>{volume.toLocaleString()} cu.ft.</span>
                <span><small>Cooler Count</small>{suggestedCoolers} units*</span>
              </div>
              <div className="calculator-note">
                <Gauge />
                <p>*Indicative only. Final selection depends on openings, humidity, heat source, ducting, and ventilation balance.</p>
              </div>
              <div className="calculator-recommendations">
                <div>
                  <p>Recommended catalog models</p>
                  <strong>Exact model options for {cmh.toLocaleString()} CMH</strong>
                </div>
                {recommendedModels.map(({ product, count, totalAirflow }) => (
                  <article key={product.id}>
                    <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
                    <span>
                      <small>{product.category}</small>
                      <strong>{product.name}</strong>
                      <em>{count} unit{count > 1 ? "s" : ""} = {totalAirflow.toLocaleString()} CMH</em>
                    </span>
                    <button type="button" onClick={() => navigate(`/product/${product.id}`)} aria-label={`View ${product.name}`}><ArrowRight /></button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Shell>
    </>
  );
}

function Insights({ navigate }) {
  return (
    <>
      <PageHero eyebrow="Blog / Insights" title="Industrial cooling knowledge for better decisions" />
      <Shell className="blog-grid py-16">
        {posts.map((post) => (
          <article key={post.slug} className="blog-card">
            <img src={post.image} alt={post.title} loading="lazy" />
            <div>
              <span>{post.tag}</span>
              <h2>{post.title}</h2>
              <p>{post.text}</p>
              <a href={`/blog/${post.slug}`} onClick={navigateClick(navigate, `/blog/${post.slug}`)}>Read insight <ArrowRight /></a>
            </div>
          </article>
        ))}
      </Shell>
    </>
  );
}

function BlogDetail({ slug, navigate }) {
  const post = posts.find((item) => item.slug === slug) || posts[0];
  const paragraphs = blogParagraphs(post);
  return (
    <>
      <PageHero eyebrow={post.tag} title={post.title} text={post.text} />
      <Shell className="py-16">
        <article className="blog-detail">
          <img src={post.image} alt={post.title} />
          <div className="blog-detail-content">
            <div>
              <span>{post.tag}</span>
              <h2>Practical guide for industrial cooling decisions</h2>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="blog-detail-points">
              {post.points.map((point) => <p key={point}><Check />{point}</p>)}
            </div>
            <div className="blog-detail-cta">
              <strong>Need help selecting the right product?</strong>
              <button onClick={() => navigate("/cooling-calculator")}>Use Cooling Calculator</button>
              <button onClick={() => navigate("/quote")}>Request Quote</button>
            </div>
          </div>
        </article>
      </Shell>
    </>
  );
}

function FAQPage() {
  return <><PageHero eyebrow="FAQ" title="Frequently asked questions" /><Shell className="py-16"><Accordion items={faqs} /></Shell></>;
}

function TestimonialsPage() {
  return <><PageHero eyebrow="Testimonials" title="Corporate feedback from industrial customers" /><Shell className="grid gap-5 py-16 md:grid-cols-2">{testimonials.map(([name, role, quote]) => <ReviewCard key={name} name={name} role={role} quote={quote} />)}</Shell></>;
}

function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return <div className="grid gap-3">{items.map(([q, a], i) => <div key={q} className="rounded-3xl bg-white p-5 shadow-metal"><button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 text-left font-display text-xl font-black">{q}{open === i ? <Minus /> : <Plus />}</button><AnimatePresence>{open === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pt-4 leading-8 text-ink/65">{a}</motion.p>}</AnimatePresence></div>)}</div>;
}

function NotFound({ navigate }) {
  return (
    <section className="relative z-10 grid min-h-screen place-items-center bg-ink p-6 text-center text-white">
      <div><Fan className="mx-auto mb-8 h-20 w-20 animate-spin-slow text-cyan" /><h1 className="font-display text-8xl font-black">404</h1><p className="mt-4 text-white/60">This airflow path does not exist.</p><button onClick={() => navigate("/")} className="mt-8 rounded-full bg-cyan px-8 py-4 font-black text-ink">Return Home</button></div>
    </section>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="site-footer relative z-10 overflow-hidden text-ink">
      <div className="footer-air footer-air-one" />
      <div className="footer-air footer-air-two" />
      <Shell className="relative py-16">
        <div className="footer-top-card">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-dark">SKY AIR COOLER Punjab</p>
            <h2 className="mt-3 font-display text-4xl font-black md:text-6xl">Industrial cooling engineered for daily uptime.</h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/65">Explore air coolers, duct cooling systems, exhaust fans, and complete ventilation support for factories, warehouses, workshops, and commercial facilities.</p>
          </div>
          <div className="footer-product-orb">
            <img src={productImages.cooler02} alt="SKY AIR COOLER product" />
          </div>
        </div>

        <div className="footer-main-grid">
          <div className="footer-brand-card">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-cyan text-ink"><Fan className="h-7 w-7 animate-spin-slow" /></span>
              <div>
                <strong className="block font-display text-2xl font-black">SKY AIR COOLER</strong>
                <span className="text-sm font-bold uppercase tracking-[0.24em] text-cyan-dark">Punjab Market</span>
              </div>
            </div>
            <p className="mt-5 leading-8 text-ink/65">Premium industrial cooling and ventilation solutions with fast inquiry handling, product guidance, and service support.</p>
            <div className="mt-6 grid gap-3">
              <FooterContact icon={Phone} label="Call" value={phone} href={`tel:${phone.replaceAll(" ", "")}`} />
              <FooterContact icon={Mail} label="Email" value={email} href={`mailto:${email}`} />
              <FooterContact icon={MessageCircle} label="WhatsApp" value="Send cooling requirement" href={whatsapp} external />
            </div>
          </div>

          <FooterLinks title="Product Range" links={categories.map((c) => [c, "/products"])} navigate={navigate} />
          <FooterLinks title="Company" links={[["About", "/about"], ["Industries", "/industries"], ["Blog", "/blog"], ["Customer Care", "/customer-care"], ["Our Installation", "/installations"], ["Testimonials", "/testimonials"]]} navigate={navigate} />

          <div className="footer-news-card">
            <h3 className="font-display text-2xl font-black">Plan a Cooling Project</h3>
            <p className="mt-3 leading-7 text-ink/60">Get product updates, maintenance reminders, and practical cooling guidance.</p>
            <div className="mt-5 flex rounded-full bg-white p-1 ring-1 ring-sky-100">
              <input placeholder="Email address" className="min-w-0 flex-1 bg-transparent px-4 outline-none" />
              <button className="rounded-full bg-cyan px-5 py-3 font-black text-ink">Join</button>
            </div>
            <div className="footer-coverage-chips">
              {["Ludhiana", "Mohali", "Jalandhar", "Amritsar", "Patiala", "Bathinda"].map((city) => <span key={city}>{city}</span>)}
            </div>
            <a href="/quote" onClick={navigateClick(navigate, "/quote")} className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 font-black text-white">Request Quote <ArrowRight className="h-5 w-5" /></a>
          </div>
        </div>
      </Shell>
      <div className="footer-bottom">
        <span>Copyright 2026 SKY AIR COOLER. All rights reserved.</span>
        <span>Industrial cooling | Ventilation | Installation support</span>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links, navigate }) {
  return <div className="footer-link-card"><h3>{title}</h3><div>{links.map(([label, href]) => <a key={label} href={href} onClick={navigateClick(navigate, href)}>{label}</a>)}</div></div>;
}

function FooterContact({ icon: Icon, label, value, href, external }) {
  return <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="footer-contact-row"><Icon className="h-5 w-5" /><span><small>{label}</small><strong>{value}</strong></span></a>;
}

function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-50 grid gap-3">
      <a href={whatsapp} target="_blank" rel="noreferrer" className="grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-glow" aria-label="WhatsApp"><MessageCircle /></a>
      <a href={`tel:${phone.replaceAll(" ", "")}`} className="grid h-14 w-14 place-items-center rounded-full bg-ink text-cyan shadow-glow" aria-label="Call"><Phone /></a>
    </div>
  );
}

const rootElement = document.getElementById("root");
window.__skyAirCoolerRoot ||= createRoot(rootElement);
window.__skyAirCoolerRoot.render(<App />);
