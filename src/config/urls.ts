/**
 * Dynamic configuration for portal and service URLs based on the active API environment.
 *
 * Automatically detects whether the build/runtime environment is pointing to
 * production (api.dicra.org) or pre-production (api.dicra-pre-prod.dev2prod.co).
 */

const API_URL = (import.meta.env.VITE_REACT_API_URL as string | undefined) || '';

// If VITE_REACT_API_URL points to pre-prod or dev2prod domain, switch all portals and APIs to pre-prod
export const IS_PRE_PROD =
  API_URL.includes('pre-prod') ||
  API_URL.includes('dev2prod.co');

export const BASE_DOMAIN = IS_PRE_PROD
  ? 'dicra-pre-prod.dev2prod.co'
  : 'dicra.org';

// Single-domain deployment: set VITE_REACT_PORTAL_BASE to the path prefix root
// ("/" for the same origin) and every portal becomes a path under it.
const PORTAL_BASE_RAW = import.meta.env.VITE_REACT_PORTAL_BASE as string | undefined;
export const SINGLE_DOMAIN = typeof PORTAL_BASE_RAW === 'string' && PORTAL_BASE_RAW.length > 0;
const PORTAL_BASE = SINGLE_DOMAIN ? PORTAL_BASE_RAW!.replace(/\/$/, '') : '';
// Services without a path on the single domain keep their own host.
const EXTERNAL_DOMAIN = (import.meta.env.VITE_REACT_EXTERNAL_DOMAIN as string | undefined) || BASE_DOMAIN;

export const PORTAL_URLS = SINGLE_DOMAIN
  ? {
      geospatial: `${PORTAL_BASE}/geospatial`,
      climate: `${PORTAL_BASE}/climate`,
      weather: `${PORTAL_BASE}/weather`,
      livestock: `${PORTAL_BASE}/livestock`,
      cropyield: `${PORTAL_BASE}/cropyield`,
      plp: `https://plp.${EXTERNAL_DOMAIN}`,
      stac: `${PORTAL_BASE}/stac`,
      docs: `${PORTAL_BASE}/docs`,
      forum: `https://forum.${EXTERNAL_DOMAIN}`,
      api: `${PORTAL_BASE}/api`,
      apiPlp: `https://api-plp.${EXTERNAL_DOMAIN}`,
      apiStac: `${PORTAL_BASE}/api-stac`,
    }
  : {
  // Application portals
  geospatial: `https://geospatial.${BASE_DOMAIN}`,
  climate: `https://climate.${BASE_DOMAIN}`,
  weather: `https://weather.${BASE_DOMAIN}`,
  livestock: `https://livestock.${BASE_DOMAIN}`,
  cropyield: `https://cropyield.${BASE_DOMAIN}`,
  plp: `https://plp.${BASE_DOMAIN}`,
  stac: `https://stac.${BASE_DOMAIN}`,
  docs: `https://docs.${BASE_DOMAIN}`,
  forum: `https://forum.${BASE_DOMAIN}`,

  // API endpoints
  api: `https://api.${BASE_DOMAIN}`,
  apiPlp: `https://api-plp.${BASE_DOMAIN}`,
  apiStac: `https://api-stac.${BASE_DOMAIN}`,
};

export const PORTAL_LINKS = {
  // Main thematic portal links
  geospatial: `${PORTAL_URLS.geospatial}/`,
  geospatialGujarat: `${PORTAL_URLS.geospatial}/gujarat`,
  climate: `${PORTAL_URLS.climate}/`,
  climateMap: `${PORTAL_URLS.climate}/map`,
  cropYield: `${PORTAL_URLS.cropyield}/`,
  weather: `${PORTAL_URLS.weather}/`,
  livestock: `${PORTAL_URLS.livestock}/`,
  plp: `${PORTAL_URLS.plp}/login?redirect=%2F`,

  // STAC & Catalogue links
  stacBrowser: `${PORTAL_URLS.stac}/`,
  // The browser shows a collection at its API path with the origin stripped: on the single
  // domain that is /stac/api-stac/collections/<id>; on separate hosts the API is the browser's own catalogue root.
  stacCollections: SINGLE_DOMAIN ? `${PORTAL_URLS.stac}/api-stac/collections` : `${PORTAL_URLS.stac}/collections`,
  stacApiCollections: `${PORTAL_URLS.apiStac}/collections`,
  stacApi: `${PORTAL_URLS.apiStac}`,
  stacApiDocs: `${PORTAL_URLS.apiStac}/api.html`,

  // API services
  api: `${PORTAL_URLS.api}/`,
  apiPlp: `${PORTAL_URLS.apiPlp}/`,
  apiStacBase: `${PORTAL_URLS.apiStac}/`,

  // Documentation and Forum links
  docs: `${PORTAL_URLS.docs}/`,
  docsDatasetsUsed: `${PORTAL_URLS.docs}/docs/technology/datasets-used/`,
  forum: `${PORTAL_URLS.forum}/`,
} as const;
