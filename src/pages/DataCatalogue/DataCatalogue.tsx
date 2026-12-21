import { useEffect, useMemo, useState } from 'react';
import {
  fetchDatasets,
  themes,
  themeLabels,
  iconFor,
  hrefFor,
  dataTypeLabel,
  type Theme,
  type Dataset,
} from './datasets';
import './DataCatalogue.css';
import Header from '@/components/layout/Header';
import SEO from '@/components/layout/SEO';
import { PORTAL_LINKS, PORTAL_URLS } from '@/config/urls';
type FilterTheme = Theme | 'all';

const ENDPOINTS = {
  stac: PORTAL_URLS.apiStac,
  browser: PORTAL_URLS.stac,
  api: PORTAL_LINKS.stacApiDocs,
} as const;

const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path
      d="M5 7H11M11 7L7 3M11 7L7 11"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const ArrowExternal = () => (
  <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
    <path
      d="M3 11L11 3M11 3H5M11 3V9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const ArrowOut = () => (
  <svg
    className="doc-tile-arrow"
    width="18"
    height="18"
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M5 15L15 5M15 5H7M15 5V13"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const COLLAPSED_LIMIT = 9;

export default function DataCatalogue() {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTheme, setActiveTheme] = useState<FilterTheme>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchDatasets().then((data) => {
      setDatasets(data);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return datasets.filter((d) => {
      if (activeTheme !== 'all' && d.theme !== activeTheme) return false;
      if (!q) return true;
      const hay =
        `${d.name} ${d.layerId} ${d.layerName} ${d.source ?? ''} ${d.shortDescription}`.toLowerCase();
      return hay.includes(q);
    });
  }, [activeTheme, searchQuery, datasets]);

  const themeCounts = useMemo(() => {
    const counts = new Map<Theme | 'all', number>();
    counts.set('all', datasets.length);
    for (const d of datasets) {
      counts.set(d.theme, (counts.get(d.theme) ?? 0) + 1);
    }
    return counts;
  }, [datasets]);

  const isBrowsing = activeTheme === 'all' && !searchQuery.trim();
  const shouldCollapse =
    isBrowsing && !showAll && filtered.length > COLLAPSED_LIMIT;
  const visible = shouldCollapse
    ? filtered.slice(0, COLLAPSED_LIMIT)
    : filtered;

  const copy = (key: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    window.setTimeout(
      () => setCopiedKey((prev) => (prev === key ? null : prev)),
      1400,
    );
  };

  const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

  return (
    <div className="dc-page">
      <SEO
        title="Open Geospatial Data Catalogue - DiCRA"
        description="Browse, filter, and download open-access geospatial datasets and SpatioTemporal Asset Catalog (STAC) collections for climate resilient agriculture in India."
        path="/data-catalogue"
        schema={{
          "@context": "https://schema.org",
          "@type": "DataCatalog",
          "name": "DiCRA Open Geospatial Data Catalogue",
          "description": "A SpatioTemporal Asset Catalog (STAC) API for browsing collections, searching items, and downloading cloud-optimised GeoTIFFs (COGs) for agriculture in India.",
          "url": "https://dicra.org/data-catalogue",
          "publisher": {
            "@type": "Organization",
            "name": "DiCRA"
          }
        }}
      />
      {/* <div className="dc-nav"></div> */}
      <Header isSolid={true} />

      <div className="page-header">
        <div className="dc-container">
          <div className="page-header-grid" style={{ marginTop: '60px' }}>
            <div>
              <div className="eyebrow">Data Catalogue · STAC 1.0.0</div>
              <h1>
                Discover &amp; access <em>DiCRA datasets</em>.
              </h1>
              <p className="lede">
                A SpatioTemporal Asset Catalog (STAC) API for browsing
                collections, searching items by space and time, and downloading
                cloud-optimised GeoTIFFs.
              </p>
            </div>

            <div className="endpoint-card">
              <div className="endpoint-card-label">
                <span>STAC Endpoints</span>
              </div>

              <div className="endpoint-row">
                <div className="endpoint-row-text">
                  <span className="endpoint-method">GET</span>
                  <span className="endpoint-url">{ENDPOINTS.stac}</span>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copy('stac', ENDPOINTS.stac)}
                >
                  {copiedKey === 'stac' ? 'Copied ✓' : 'Copy'}
                </button>
              </div>

              <div className="endpoint-comment">Browser UI</div>
              <div className="endpoint-row">
                <div className="endpoint-row-text">
                  <span className="endpoint-url alt">{ENDPOINTS.browser}</span>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copy('browser', ENDPOINTS.browser)}
                >
                  {copiedKey === 'browser' ? 'Copied ✓' : 'Copy'}
                </button>
              </div>

              <div className="endpoint-comment">OpenAPI Specification</div>
              <div className="endpoint-row">
                <div className="endpoint-row-text">
                  <span className="endpoint-url alt">{ENDPOINTS.api}</span>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copy('api', ENDPOINTS.api)}
                >
                  {copiedKey === 'api' ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="dc-container">
        <div className="toolbar">
          <div className="toolbar-stats">
            <div className="toolbar-stat">
              <strong>STAC 1.0.0</strong> compliant
            </div>
            <div className="toolbar-stat">
              <strong>COG</strong> assets
            </div>
            <div className="toolbar-stat">
              <strong>CC-BY 4.0</strong>
            </div>
            <div className="toolbar-stat">
              Catalogue is <strong>continuously updated</strong>
            </div>
          </div>
          <div className="toolbar-spacer" />
          <a href="#access" className="toolbar-link">
            Access ↓
          </a>
          <a href="#datasets" className="toolbar-link">
            Datasets ↓
          </a>
          <a href="#api" className="toolbar-link">
            API examples ↓
          </a>
          <a href="#docs" className="toolbar-link">
            Docs ↓
          </a>
        </div>
      </div>

      <section id="access" className="access">
        <div className="dc-container">
          <div className="section-head">
            <div>
              <div className="section-label">Access methods</div>
              <h2 className="section-title">
                Four ways to <em>get the data</em>.
              </h2>
            </div>
            <div className="section-meta">
              Pick the entry point that fits your workflow
            </div>
          </div>

          <div className="access-grid">
            <a href={ENDPOINTS.browser} className="access-card" {...ext}>
              <div className="access-card-num">01 / Visual</div>
              <div className="access-card-icon">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3a13 13 0 010 18M12 3a13 13 0 000 18" />
                </svg>
              </div>
              <h3>STAC Browser</h3>
              <p>
                Explore the catalogue in your browser. Filter collections,
                preview items on a map, inspect metadata, copy asset URLs.
              </p>
              <span className="access-card-foot">
                Open browser <ArrowExternal />
              </span>
            </a>

            <a href={ENDPOINTS.api} className="access-card" {...ext}>
              <div className="access-card-num">02 / REST API</div>
              <div className="access-card-icon">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="M8 3l-5 9 5 9M16 3l5 9-5 9M14 3l-4 18" />
                </svg>
              </div>
              <h3>STAC API</h3>
              <p>
                STAC 1.0 compliant REST API supporting collection listing, item
                search and filters by bbox, datetime and properties.
              </p>
              <span className="access-card-foot">
                API reference <ArrowExternal />
              </span>
            </a>

            <a
              href="https://github.com/dicra-commons/jupyter-notebooks"
              className="access-card"
              {...ext}
            >
              <div className="access-card-num">03 / SDK</div>
              <div className="access-card-icon">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="M4 17l6-6-6-6M12 19h8" />
                </svg>
              </div>
              <h3>Python clients</h3>
              <p>
                Use <code>pystac-client</code> or <code>rstac</code> to query
                the catalogue from notebooks and pipelines.
              </p>
              <span className="access-card-foot">
                View on GitHub <ArrowExternal />
              </span>
            </a>

            <a href="#datasets" className="access-card">
              <div className="access-card-num">04 / Direct</div>
              <div className="access-card-icon">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="M12 4v12m0 0l-5-5m5 5l5-5M4 20h16" />
                </svg>
              </div>
              <h3>GeoTIFF download</h3>
              <p>
                Every asset is a Cloud-Optimised GeoTIFF accessible via HTTPS.
                Drop straight into QGIS, ArcGIS, or stream with rasterio.
              </p>
              <span className="access-card-foot">
                Browse collections <ArrowExternal />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section id="datasets">
        <div className="dc-container">
          <div className="section-head">
            <div>
              <div className="section-label">Collections</div>
              <h2 className="section-title">
                Browse the <em>catalogue</em>.
              </h2>
            </div>
            <div className="section-meta">
              Synced from STAC root · New collections added regularly
            </div>
          </div>

          <div className="toolbar-row">
            <div className="search-box">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
              </svg>
              <input
                type="text"
                placeholder="Search datasets by name or ID (e.g. NDVI, soil, temperature)…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="dataset-filters">
            {themes.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`filter-chip${activeTheme === t.id ? ' active' : ''}`}
                onClick={() => {
                  setActiveTheme(t.id);
                  setSearchQuery('');
                  setShowAll(false);
                }}
              >
                {t.label}
                <span className="count">{themeCounts.get(t.id) ?? 0}</span>
              </button>
            ))}
          </div>

          <div className="dataset-grid">
            {loading ? (
              <div
                className="loading-state"
                style={{
                  gridColumn: '1 / -1',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1.5rem',
                  padding: '80px 0',
                }}
              >
                <div className="preloader-spinner"></div>
                <p style={{ color: '#888', fontWeight: 500, fontSize: '15px' }}>
                  Loading datasets configuration...
                </p>
              </div>
            ) : (
              visible.map((d) => {
                const Tag = d.isAvailable ? 'a' : 'div';
                const linkProps = d.isAvailable
                  ? { href: hrefFor(d), ...ext }
                  : { 'aria-disabled': true as const };
                return (
                  <Tag
                    key={d.id}
                    className={`dataset-card${d.isAvailable ? '' : ' disabled'}`}
                    {...linkProps}
                  >
                    <div className="dataset-card-head">
                      <div className={`dataset-card-icon icon-${d.theme}`}>
                        {iconFor(d.theme)}
                      </div>
                      <div className="dataset-card-title-block">
                        <h3 className="dataset-card-name">{d.name}</h3>
                        <div className="dataset-card-id">{d.layerId}</div>
                      </div>
                      {!d.isAvailable && (
                        <span className="dataset-card-soon">Soon</span>
                      )}
                    </div>
                    <p className="dataset-card-desc">{d.shortDescription}</p>
                    <div className="dataset-card-meta">
                      {d.source && (
                        <span>
                          <strong>Source</strong> {d.source}
                        </span>
                      )}
                      <span>
                        <strong>Type</strong> {dataTypeLabel(d)}
                      </span>
                      {d.unit && (
                        <span>
                          <strong>Unit</strong> {d.unit}
                        </span>
                      )}
                    </div>
                    <div className="dataset-card-foot">
                      <span className={`theme-tag ${d.theme}`}>
                        {themeLabels[d.theme]}
                      </span>
                      {d.isAvailable && (
                        <span className="dataset-card-arrow">
                          <ArrowRight />
                        </span>
                      )}
                    </div>
                  </Tag>
                );
              })
            )}
          </div>

          {!loading && filtered.length === 0 && (
            <div className="empty-state">
              No datasets match the current filter / search.
            </div>
          )}

          {shouldCollapse && (
            <div className="show-more">
              <button
                type="button"
                className="show-more-btn"
                onClick={() => setShowAll(true)}
              >
                Show all {filtered.length} datasets
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M7 3v8M3 7l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          )}

          {!shouldCollapse &&
            isBrowsing &&
            showAll &&
            filtered.length > COLLAPSED_LIMIT && (
              <div className="show-more">
                <button
                  type="button"
                  className="show-more-btn"
                  onClick={() => setShowAll(false)}
                >
                  Show fewer
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M7 11V3M3 7l4-4 4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            )}

          <div className="view-all">
            <a href={ENDPOINTS.browser} {...ext}>
              Explore &amp; query in STAC Browser →
            </a>
          </div>
        </div>
      </section>

      {/* <section id="api" className="api-ref">
        <div className="dc-container">
          <div className="section-head">
            <div>
              <div className="section-label">API examples</div>
              <h2 className="section-title">
                Common <em>query patterns</em>.
              </h2>
            </div>
            <div className="section-meta">
              Full spec:{' '}
              <a
                href={ENDPOINTS.api}
                {...ext}
                style={{
                  color: 'var(--accent)',
                  textDecoration: 'none',
                  borderBottom: '1px solid var(--accent)',
                }}
              >
                /api.html
              </a>
            </div>
          </div>

          <div className="api-grid">
            <div className="api-block">
              <h4>
                List all collections <span className="lang">cURL</span>
              </h4>
              <pre>
                {``}<span className="c"># Returns array of available datasets</span>{`
`}<span className="k">curl</span>{' '}<span className="s">{PORTAL_LINKS.stacApiCollections}</span>{`
`}
              </pre>
            </div>

            <div className="api-block">
              <h4>
                Search items by bbox + date <span className="lang">cURL</span>
              </h4>
              <pre>
                {``}<span className="c"># Items intersecting bbox within date range</span>{`
`}<span className="k">curl</span>{' '}<span className="s">{`"${PORTAL_URLS.stac}/search?\\
collections=ndvi&\\
bbox=78,17,80,19&\\
datetime=2024-01-01/2024-06-30&\\
limit=50"`}</span>{`
`}
              </pre>
            </div>

            <div className="api-block">
              <h4>
                Query with pystac-client <span className="lang">Python</span>
              </h4>
              <pre>
                <span className="k">from</span>{' pystac_client '}<span className="k">import</span>{` Client

cat `}<span className="o">=</span>{' Client.open('}<span className="s">{`"${PORTAL_URLS.stac}"`}</span>{`)

search `}<span className="o">=</span>{` cat.search(
    collections`}<span className="o">=</span>{'['}<span className="s">"ndvi"</span>{', '}<span className="s">"ssm"</span>{`],
    bbox`}<span className="o">=</span>{'['}<span className="n">78</span>{', '}<span className="n">17</span>{', '}<span className="n">80</span>{', '}<span className="n">19</span>{`],
    datetime`}<span className="o">=</span><span className="s">"2024-01-01/2024-06-30"</span>{`,
)

`}<span className="k">for</span>{' item '}<span className="k">in</span>{` search.items():
    `}<span className="k">print</span>{'(item.id, item.assets['}<span className="s">"data"</span>{`].href)
`}
              </pre>
            </div>

            <div className="api-block">
              <h4>
                Load asset with rasterio <span className="lang">Python</span>
              </h4>
              <pre>
                <span className="k">import</span>{` rasterio
`}<span className="k">from</span>{' rasterio.windows '}<span className="k">import</span>{` from_bounds

url `}<span className="o">=</span>{' '}<span className="s">{`"${PORTAL_URLS.stac}/.../asset.tif"`}</span>{`

`}<span className="c"># COG: only the requested window is fetched</span>{`
`}<span className="k">with</span>{' rasterio.open(url) '}<span className="k">as</span>{` src:
    win `}<span className="o">=</span>{' from_bounds('}<span className="n">78</span>{', '}<span className="n">17</span>{', '}<span className="n">80</span>{', '}<span className="n">19</span>{`,
                       src.transform)
    arr `}<span className="o">=</span>{' src.read('}<span className="n">1</span>{', window'}<span className="o">=</span>{`win)
`}
              </pre>
            </div>
          </div>
        </div>
      </section> */}

      <section id="docs" className="docs">
        <div className="dc-container">
          <div className="section-head">
            <div>
              <div className="section-label">Documentation</div>
              <h2 className="section-title">
                Developer <em>resources</em>.
              </h2>
            </div>
          </div>

          <div className="docs-grid">
            <a href={ENDPOINTS.api} className="doc-tile" {...ext}>
              <div className="doc-tile-head">
                <span className="doc-tile-num">01</span>
                <ArrowOut />
              </div>
              <h4>API Reference</h4>
              <p>
                OpenAPI specification, endpoints, parameters, response schemas,
                rate limits.
              </p>
            </a>

            <a href={PORTAL_LINKS.docs} className="doc-tile" {...ext}>
              <div className="doc-tile-head">
                <span className="doc-tile-num">02</span>
                <ArrowOut />
              </div>
              <h4>Quick Start</h4>
              <p>
                From zero to your first STAC query in five minutes. Code-along
                walkthrough.
              </p>
            </a>

            <a
              href={PORTAL_LINKS.docsDatasetsUsed}
              className="doc-tile"
              {...ext}
            >
              <div className="doc-tile-head">
                <span className="doc-tile-num">03</span>
                <ArrowOut />
              </div>
              <h4>Data Dictionary</h4>
              <p>
                Per-collection metadata: band definitions, units, CRS, nodata
                values, quality flags.
              </p>
            </a>

            <a
              href="https://github.com/dicra-commons/jupyter-notebooks"
              className="doc-tile"
              {...ext}
            >
              <div className="doc-tile-head">
                <span className="doc-tile-num">04</span>
                <ArrowOut />
              </div>
              <h4>Jupyter Notebooks</h4>
              <p>
                Worked examples, time-series extraction, anomaly detection,
                zonal stats, raster math.
              </p>
            </a>

            <a
              href="https://github.com/dicra-commons/qgis-arcgis-setup/blob/main/DICRA_STAC_QGIS_ARCGIS_SETUP.md"
              className="doc-tile"
              {...ext}
            >
              <div className="doc-tile-head">
                <span className="doc-tile-num">05</span>
                <ArrowOut />
              </div>
              <h4>QGIS / ArcGIS Setup</h4>
              <p>
                Connecting desktop GIS clients to the STAC API as data sources.
              </p>
            </a>

            <a
              href="https://github.com/dicra-commons/"
              className="doc-tile"
              {...ext}
            >
              <div className="doc-tile-head">
                <span className="doc-tile-num">06</span>
                <ArrowOut />
              </div>
              <h4>GitHub Repository</h4>
              <p>
                Source code for the catalogue, ingestion pipelines and analysis
                notebooks. Issues + PRs welcome.
              </p>
            </a>
          </div>
        </div>
      </section>

      <div className="meta-strip">
        <div className="dc-container">
          <div className="meta-strip-inner">
            <div className="meta-item">
              <div className="meta-label">Specification</div>
              <div className="meta-val">STAC 1.0.0 · STAC-API 1.0.0</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Asset format</div>
              <div className="meta-val">Cloud-Optimised GeoTIFF</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Licence</div>
              <div className="meta-val">CC-BY 4.0 (data) · MIT (code)</div>
            </div>
            <div className="meta-item">
              <div className="meta-label">Citation</div>
              <div className="meta-val">
                NABARD &amp; UNDP (2026). DiCRA - Data in Climate Resilient
                Agriculture [Data set]. dicra.org
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
