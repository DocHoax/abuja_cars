// Google Analytics 4 Integration
// Requires NEXT_PUBLIC_GA_MEASUREMENT_ID environment variable

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";

// Check if GA is configured
export const isGAConfigured = (): boolean => Boolean(GA_MEASUREMENT_ID);

// Initialize GA4 (call in layout or _app)
export const initGA = (): string | null => {
  if (!isGAConfigured()) return null;
  return GA_MEASUREMENT_ID;
};

// Track page views
export const trackPageView = (path: string): void => {
  if (typeof window === "undefined" || !window.gtag || !isGAConfigured()) return;
  window.gtag("config", GA_MEASUREMENT_ID, { page_path: path });
};

// Custom event tracking
type GAEvent =
  | { action: "page_view"; category: "engagement"; label?: string; value?: number }
  | { action: "vehicle_view"; category: "inventory"; label: string }
  | { action: "inventory_search"; category: "inventory"; label: string }
  | { action: "inquiry_submit"; category: "conversion"; label: string }
  | { action: "form_submit_success"; category: "conversion"; label: string }
  | { action: "inspection_request"; category: "conversion"; label: string }
  | { action: "financing_inquiry"; category: "conversion" }
  | { action: "sell_car_request"; category: "conversion" }
  | { action: "whatsapp_click"; category: "engagement" }
  | { action: "phone_click"; category: "engagement" }
  | { action: "directions_click"; category: "engagement" };

export const trackEvent = (event: GAEvent): void => {
  if (typeof window === "undefined" || !window.gtag || !isGAConfigured()) return;
  window.gtag("event", event.action, {
    event_category: event.category,
    event_label: "label" in event ? event.label : undefined,
    value: "value" in event ? event.value : undefined,
  });
};

// Convenience tracking functions
export const analytics = {
  vehicleView: (vehicleName: string) =>
    trackEvent({ action: "vehicle_view", category: "inventory", label: vehicleName }),

  inventorySearch: (query: string) =>
    trackEvent({ action: "inventory_search", category: "inventory", label: query }),

  inquirySubmit: (type: string) =>
    trackEvent({ action: "inquiry_submit", category: "conversion", label: type }),

  formSuccess: (formType: string) =>
    trackEvent({ action: "form_submit_success", category: "conversion", label: formType }),

  inspectionRequest: (vehicleName: string) =>
    trackEvent({ action: "inspection_request", category: "conversion", label: vehicleName }),

  financingInquiry: () =>
    trackEvent({ action: "financing_inquiry", category: "conversion" }),

  sellCarRequest: () =>
    trackEvent({ action: "sell_car_request", category: "conversion" }),

  whatsappClick: () =>
    trackEvent({ action: "whatsapp_click", category: "engagement" }),

  phoneClick: () =>
    trackEvent({ action: "phone_click", category: "engagement" }),

  directionsClick: () =>
    trackEvent({ action: "directions_click", category: "engagement" }),
};
