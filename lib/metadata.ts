import { Metadata } from "next";
import { config } from "@/lib/config";

export const siteMetadata: Metadata = {
  metadataBase: new URL(config.brand.url || "https://abujacars.com"),
  title: {
    default: "AbujaCars | Premium Cars for Sale in Abuja, Nigeria",
    template: "%s | AbujaCars",
  },
  description:
    "Explore exceptional cars in Abuja, from reliable everyday vehicles to premium luxury SUVs and sedans. Quality vehicles, transparent pricing, and trusted service.",
  keywords: [
    "cars for sale in Abuja",
    "car dealership Abuja",
    "buy cars Nigeria",
    "luxury cars Abuja",
    "used cars Abuja",
    "foreign used cars Nigeria",
    "SUV Abuja",
    "sedan Abuja",
    "AbujaCars",
  ],
  authors: [{ name: config.brand.name }],
  creator: config.brand.name,
  publisher: config.brand.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: config.brand.url,
    siteName: config.brand.name,
    title: "AbujaCars | Premium Cars for Sale in Abuja, Nigeria",
    description:
      "Explore exceptional cars in Abuja, from reliable everyday vehicles to premium luxury SUVs and sedans.",
    images: [
      {
        url: "/og-image.jpg", // Add actual OG image
        width: 1200,
        height: 630,
        alt: "AbujaCars - Premium Automotive Dealership",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AbujaCars | Premium Cars for Sale in Abuja, Nigeria",
    description:
      "Explore exceptional cars in Abuja, from reliable everyday vehicles to premium luxury SUVs and sedans.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add verification codes when available
    google: "",
  },
};

export const pageMetadata = {
  home: {
    title: "AbujaCars | Premium Cars for Sale in Abuja, Nigeria",
    description:
      "Explore exceptional cars in Abuja, from reliable everyday vehicles to premium luxury SUVs and sedans. Quality vehicles, transparent pricing, and trusted service at AbujaCars.",
  },
  inventory: {
    title: "Cars for Sale in Abuja | Browse Inventory",
    description:
      "Browse our selection of quality vehicles in Abuja. From reliable sedans to luxury SUVs, find your perfect car with verified provenance and transparent pricing.",
  },
  about: {
    title: "About AbujaCars | Automotive Dealership in Abuja",
    description:
      "Learn about AbujaCars, your trusted automotive dealership in Abuja, Nigeria. Committed to quality vehicles and exceptional customer service.",
  },
  contact: {
    title: "Contact AbujaCars | Car Dealership in Abuja",
    description:
      "Contact AbujaCars for inquiries about vehicles, financing, inspections, and more. Visit our showroom or reach out online.",
  },
  financing: {
    title: "Car Financing Inquiries in Abuja",
    description:
      "Explore flexible car financing options at AbujaCars. We help you find payment structures that work for your budget.",
  },
  sellYourCar: {
    title: "Sell Your Car in Abuja | AbujaCars",
    description:
      "Sell or trade in your vehicle at AbujaCars. Get a fair evaluation and seamless process for your car sale.",
  },
  privacy: {
    title: "Privacy Policy | AbujaCars",
    description:
      "Read AbujaCars' privacy policy. Learn how we collect, use, and protect your personal information.",
  },
  faq: {
    title: "Frequently Asked Questions | AbujaCars",
    description:
      "Find answers to common questions about buying cars in Abuja, vehicle inspections, financing, and more at AbujaCars.",
  },
  thankYou: {
    title: "Thank You | AbujaCars",
    description: "Your inquiry has been received. Our team will review your request and get back to you.",
    robots: { index: false, follow: true },
  },
};
