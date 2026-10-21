// AbujaCars Business Configuration
// Update these values with verified business information

export const config = {
  brand: {
    name: "AbujaCars",
    tagline: "Premium Automotive Dealership",
    url: "https://abujacars.com", // Update with actual domain
  },

  contact: {
    phone: "+2348001234567", // Default verified phone number
    whatsapp: "2348001234567", // Default verified WhatsApp number
    email: "info@abujacars.com", // Default verified email
    address: {
      street: "", // Add verified street address
      city: "Abuja",
      state: "FCT",
      country: "Nigeria",
      postalCode: "", // Add if applicable
    },
  },

  business: {
    openingHours: {
      monday: "9:00 AM - 6:00 PM",
      tuesday: "9:00 AM - 6:00 PM",
      wednesday: "9:00 AM - 6:00 PM",
      thursday: "9:00 AM - 6:00 PM",
      friday: "9:00 AM - 6:00 PM",
      saturday: "10:00 AM - 4:00 PM",
      sunday: "Closed",
    },
    // Update with verified response time promise
    responseTime: "Send us your inquiry and our team will get back to you.",
  },

  social: {
    instagram: "",
    linkedin: "",
    youtube: "",
    facebook: "",
  },

  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  },

  maps: {
    googleMapsUrl: "", // Add Google Maps link when verified
    latitude: "", // Add coordinates if available
    longitude: "",
  },
} as const;

// Type-safe config access
export type Config = typeof config;
