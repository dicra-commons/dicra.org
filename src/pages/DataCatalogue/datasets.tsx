import type { ReactElement } from 'react';
import { getAllLayersConfig } from '../../api/ApiService';
import { PORTAL_LINKS } from '@/config/urls';

export type Theme =
  | 'vegetation'
  | 'crops'
  | 'soil'
  | 'water'
  | 'climate'
  | 'air'
  | 'demographics'
  | 'infrastructure'
  | 'dppd'
  | 'landcover';

export type Dataset = {
  id: number;
  layerId: string;
  layerName: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  source: string | null;
  unit: string | null;
  vectorType: string | null;
  hasRaster: boolean;
  hasVector: boolean;
  isAvailable: boolean;
  theme: Theme;
  citation: string | null;
  standards: string | null;
};

export function hrefFor(d: Dataset): string {
  return `${PORTAL_LINKS.stacCollections}/${d.layerId}`;
}

const themeFromCategory: Record<number, Theme> = {
  1: 'vegetation',
  2: 'crops',
  3: 'soil',
  4: 'water',
  5: 'climate',
  6: 'air',
  7: 'demographics',
  8: 'infrastructure',
  9: 'dppd',
  10: 'landcover',
};

export const themes: { id: Theme | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'vegetation', label: 'Vegetation' },
  { id: 'crops', label: 'Crops' },
  { id: 'soil', label: 'Soil' },
  { id: 'water', label: 'Water' },
  { id: 'climate', label: 'Climate' },
  { id: 'air', label: 'Air Quality' },
  { id: 'landcover', label: 'Land Cover' },
  { id: 'demographics', label: 'Demographics' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'dppd', label: 'DPPD' },
];

export const themeLabels: Record<Theme, string> = {
  vegetation: 'Vegetation',
  crops: 'Crops',
  soil: 'Soil',
  water: 'Water',
  climate: 'Climate',
  air: 'Air',
  demographics: 'Demographics',
  infrastructure: 'Infra',
  dppd: 'DPPD',
  landcover: 'Land Cover',
};

// Shared stroke-based icons per category, keeps the catalogue visually consistent
const Icons: Record<Theme, ReactElement> = {
  vegetation: (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 26 C 6 14, 14 6, 26 6 C 26 18, 18 26, 6 26 Z" />
      <path d="M6 26 L18 14" />
    </svg>
  ),
  crops: (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M16 28 V8" />
      <path d="M16 10 C 12 10, 10 7, 10 4 C 14 4, 16 7, 16 10" />
      <path d="M16 14 C 12 14, 10 11, 10 8 C 14 8, 16 11, 16 14" />
      <path d="M16 18 C 12 18, 10 15, 10 12 C 14 12, 16 15, 16 18" />
      <path d="M16 10 C 20 10, 22 7, 22 4 C 18 4, 16 7, 16 10" />
      <path d="M16 14 C 20 14, 22 11, 22 8 C 18 8, 16 11, 16 14" />
      <path d="M16 18 C 20 18, 22 15, 22 12 C 18 12, 16 15, 16 18" />
    </svg>
  ),
  soil: (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M4 10 H28" />
      <path d="M4 16 H28" />
      <path d="M4 22 H28" />
      <circle cx="9" cy="13" r="0.8" fill="currentColor" />
      <circle cx="20" cy="13" r="0.8" fill="currentColor" />
      <circle cx="14" cy="19" r="0.8" fill="currentColor" />
      <circle cx="24" cy="19" r="0.8" fill="currentColor" />
      <circle cx="10" cy="25" r="0.8" fill="currentColor" />
      <circle cx="22" cy="25" r="0.8" fill="currentColor" />
    </svg>
  ),
  water: (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M2 18 Q 8 13, 16 18 T 30 18" />
      <path d="M2 24 Q 8 19, 16 24 T 30 24" />
      <path d="M16 4 C 11 11, 11 16, 16 16 C 21 16, 21 11, 16 4 Z" />
    </svg>
  ),
  climate: (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="22" cy="10" r="4" />
      <path d="M22 2 V4 M22 16 V18 M14 10 H16 M28 10 H30 M16 4 L17 5 M27 15 L28 16 M16 16 L17 15 M27 5 L28 4" />
      <path d="M10 6 V22 A 4 4 0 1 0 14 22 V6 A 2 2 0 0 0 10 6 Z" />
    </svg>
  ),
  air: (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M2 12 H20 A 4 4 0 0 0 20 4" />
      <path d="M2 18 H24 A 4 4 0 0 1 24 26" />
      <path d="M2 24 H14" />
    </svg>
  ),
  demographics: (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <circle cx="11" cy="10" r="4" />
      <circle cx="22" cy="12" r="3" />
      <path d="M4 26 C 4 20, 8 17, 11 17 C 14 17, 18 20, 18 26" />
      <path d="M18 26 C 18 22, 20 20, 22 20 C 24 20, 26 22, 28 26" />
    </svg>
  ),
  infrastructure: (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 28 V14 L16 6 L28 14 V28" />
      <path d="M4 28 H28" />
      <rect x="10" y="18" width="4" height="6" />
      <rect x="18" y="18" width="4" height="6" />
    </svg>
  ),
  dppd: (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 24 L11 14 L17 19 L22 10 L28 16" />
      <circle cx="11" cy="14" r="1.5" fill="currentColor" />
      <circle cx="17" cy="19" r="1.5" fill="currentColor" />
      <circle cx="22" cy="10" r="1.5" fill="currentColor" />
      <path d="M4 28 H28" />
    </svg>
  ),
  landcover: (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="4" y="4" width="11" height="11" />
      <rect x="17" y="4" width="11" height="11" />
      <rect x="4" y="17" width="11" height="11" />
      <rect x="17" y="17" width="11" height="11" />
      <path
        d="M4 9.5 H15 M17 9.5 H28 M9.5 4 V15 M22.5 4 V15 M4 22.5 H15 M17 22.5 H28 M9.5 17 V28 M22.5 17 V28"
        strokeWidth="0.6"
      />
    </svg>
  ),
};

export function iconFor(theme: Theme): ReactElement {
  return Icons[theme];
}

type Raw = {
  id: number;
  layer_id: string;
  layer_name: string;
  display_name: string;
  short_description: string;
  long_description: string;
  source: string | null;
  unit: string | null;
  vector_type: string | null;
  vector_status: boolean;
  raster_status: boolean;
  isavailable: boolean;
  category_id: number;
  citation: string | null;
  standards: string | null;
};

export async function fetchDatasets(): Promise<Dataset[]> {
  try {
    const res = await getAllLayersConfig(undefined);
    if (res && res.data) {
      const rawData: Raw[] = Array.isArray(res.data)
        ? res.data
        : res.data.value && Array.isArray(res.data.value)
          ? res.data.value
          : [];
      return rawData.map((r) => ({
        id: r.id,
        layerId: r.layer_id,
        layerName: r.layer_name,
        name: r.display_name,
        shortDescription: r.short_description,
        longDescription: r.long_description,
        source: r.source,
        unit: r.unit,
        vectorType: r.layer_id === 'warehouse' ? 'Point' : r.vector_type,
        hasRaster: r.raster_status,
        hasVector: r.layer_id === 'warehouse' ? true : r.vector_status,
        isAvailable: r.isavailable,
        theme: themeFromCategory[r.category_id] ?? 'landcover',
        citation: r.citation,
        standards: r.standards,
      }));
    }
  } catch (error) {
    console.error('Error fetching datasets:', error);
  }
  return [];
}

export function dataTypeLabel(d: Dataset): string {
  const parts: string[] = [];
  if (d.hasRaster) parts.push('Raster');
  if (d.hasVector && d.vectorType) parts.push(`Vector · ${d.vectorType}`);
  else if (d.hasVector) parts.push('Vector');
  return parts.join(' + ') || '-';
}
