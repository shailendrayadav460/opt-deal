// ============================================================================
// API BASE CONFIGURATION

import { base_url } from "./api";

// ============================================================================
const VENDOR_API_BASE_URL = "https://opt2dealapi.opt2deal.com";

const API_CONFIG = {
  // Base URL
  VENDOR_API_BASE_URL,

  // Matching & Request APIs
  MATCHING_API_URL: `${VENDOR_API_BASE_URL}/api/matching/customer-requests/all`,

  // Get vendors for a specific matching request
  GET_VENDORS_FOR_MATCH: (matchId) =>
    `${VENDOR_API_BASE_URL}/api/matching/customer-requests/${matchId}/vendors`,

  // RFQ Responses API
  RFQ_API_URL: `${VENDOR_API_BASE_URL}/api/rfq/responses`,

  // N8N Webhook URLs
  N8N_WEBHOOK_URL:
    "https://n8n.avertisystems.com/webhook/send-vendor-rfq",

  N8N_CUSTOMER_OFFER_URL:
    "https://n8n.avertisystems.com/webhook/send-customer-offer",

  // Pagination
  ITEMS_PER_PAGE: 50,

  // Vendor Search
  // Full URL example:
  // https://opt2dealapi.opt2deal.com/api/matching/search?itemDescription=...
  VENDOR_SEARCH_ENDPOINT: "/api/matching/search",

  // Product / CRM APIs
  API_ENDPOINTS: {
    ALL_PRODUCTS: `${VENDOR_API_BASE_URL}/api/products/all`,
    UPLOAD_CSV: `${VENDOR_API_BASE_URL}/api/products/upload-csv`,
  },

  rfq_response: `${base_url}`
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

// Safely handle null / undefined / empty values
export const safeValue = (value) => {
  if (value === null || value === undefined) return "—";
  if (typeof value === "string" && value.trim() === "") return "—";
  return value;
};

// Safely get vendor field value using multiple possible keys
export const getFieldValue = (vendor, ...keys) => {
  for (const key of keys) {
    if (
      vendor?.[key] !== undefined &&
      vendor?.[key] !== null &&
      vendor?.[key] !== ""
    ) {
      return vendor[key];
    }
  }
  return "N/A";
};

export default API_CONFIG;
