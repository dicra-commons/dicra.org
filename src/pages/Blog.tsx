import { useEffect, useState } from 'react';
import SEO from '@/components/layout/SEO';

interface BlogItem {
  id: number;
  project_name: string;
  short_description: string;
  category: string;
  author: string;
  image: string;
  created_date: string;
  url: string;
}

export default function Blog() {
  const [items, setItems] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const IMAGE_BASE = import.meta.env.VITE_REACT_APP_IMAGE_BASE_URL || '/static/';
  const API_URL = import.meta.env.VITE_REACT_APP_USECASE_API_URL;

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setItems(data.items || []);
      } catch (err) {
        console.error('Error loading blog items:', err);
        setError('Failed to load blog content. Please try again later.');
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  const formatDate = (dateStr?: string) => {
    const date = dateStr ? new Date(dateStr) : new Date();
    // If date is invalid, use current date
    const finalDate = isNaN(date.getTime()) ? new Date() : date;

    const day = finalDate.getDate().toString().padStart(2, '0');
    const month = finalDate.toLocaleString('en-IN', { month: 'short' });
    const year = finalDate.getFullYear();

    return `${day} ${month} ${year}`;
  };

  return (
    <>
      <SEO
        title="DiCRA Insights & Blog - Climate Resilient Agriculture"
        description="Read the latest articles, research, and geospatial analytics updates on climate resilient agriculture in India."
        path="/blog"
        schema={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "name": "DiCRA Insights & Blog",
          "url": "https://dicra.org/blog",
          "description": "Articles, research, and geospatial analytics updates on climate resilient agriculture.",
          "publisher": {
            "@type": "Organization",
            "name": "DiCRA",
            "logo": {
              "@type": "ImageObject",
              "url": "https://dicra.org/images/dicra/logo.svg"
            }
          }
        }}
      />
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="subheader"
          className="bg-dark text-light jarallax relative"
        >
          <img
            src="/images/background/7.webp"
            loading="lazy"
            decoding="async"
            className="jarallax-img"
            alt="Field under dry, sunset conditions representing DiCRA research and analytics background image"
          />
          <div className="relative z-2 container">
            <div className="row gy-4 gx-5 align-items-center">
              <div className="col-lg-12">
                <div className="spacer-double sm-hide"></div>
                <h5 className="wow fadeInUp">
                  Data for Smarter, Sustainable Agriculture
                </h5>
                <h1 className="wow fadeInUp mb-3" data-wow-delay=".2s">
                  Research & Analytics
                </h1>
                <div className="border-bottom mb-3"></div>
                <ul className="crumb wow fadeInUp">
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li className="active">Research</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="gradient-edge-bottom h-50"></div>
          <div className="sw-overlay"></div>
        </section>

        <section>
          <div className="container">
            <div className="row g-4 gy-5">
              {loading ? (
                <div className="w-100 py-5 text-center">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : error ? (
                <p className="text-danger text-center">{error}</p>
              ) : items.length === 0 ? (
                <p className="text-center text-muted">
                  No blog posts available at the moment.
                </p>
              ) : (
                items.map((item, index) => (
                  <div
                    key={item.id || index}
                    className="col-lg-4 col-md-6 mb10"
                  >
                    <div
                      className="blog-card-wrapper"
                      onClick={() => window.open(item.url || '#', '_blank')}
                      style={{ cursor: 'pointer' }}
                    >
                      <div
                        className="blog-card-image-container"
                        style={{ position: 'relative' }}
                      >
                        <div
                          className="d-tagline z-2"
                          style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                          }}
                        >
                          <span className="blog-card-badge">
                            {item.category || 'DiCRA Use Case'}
                          </span>
                        </div>
                        <img
                          alt={item.project_name}
                          src={
                            item.image
                              ? IMAGE_BASE + item.image
                              : '/images/blog/default.webp'
                          }
                          loading="lazy"
                          decoding="async"
                          className="w-100"
                        />
                      </div>
                      <div className="blog-card-content">
                        <div className="blog-card-title">
                          <h4 className="text-dark">
                            {item.project_name || 'Untitled Project'}
                          </h4>
                        </div>
                        <div className="blog-card-description">
                          <p className="mb-3">
                            {item.short_description ||
                              'No description available.'}
                          </p>
                        </div>
                        <div className="blog-card-meta">
                          <img
                            src={`/images/testimonial/${(index % 6) + 1}.webp`}
                            loading="lazy"
                            decoding="async"
                            className="w-20px circle me-2"
                            alt="author"
                          />
                          <div className="d-inline fs-14 me-3">
                            {item.author || 'Team DiCRA'}
                          </div>
                          <div className="d-inline fs-14">
                            <i className="icofont-ui-calendar id-color me-2"></i>
                            <span>{formatDate(item.created_date)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>

      <style>{`
        .blog-card-wrapper {
          background: #fff;
          border-radius: 8px;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
          height: 100%;
          display: flex;
          flex-direction: column;
          border: 2px solid transparent;
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
        }
        .blog-card-wrapper:hover {
          transform: scale(1.04);
          border-color: var(--bg-dark-1);
          box-shadow: 0 15px 35px rgba(0,0,0,0.1);
          z-index: 10;
        }
        .blog-card-image-container {
          height: 220px;
          overflow: hidden;
        }
        .blog-card-image-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
        .blog-card-wrapper:hover .blog-card-image-container img {
          transform: scale(1.1);
        }
        .blog-card-badge {
          background: var(--bg-dark-1);
          color: #fff;
          padding: 7px;
          border-radius: 5px;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          display: inline;
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        }
        .blog-card-content {
          padding: 20px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }
        .blog-card-title h4 {
          margin-bottom: 10px;
          line-height: 1.4;
          font-weight: 700;
        }
        .blog-card-description p {
          font-size: 14px;
          color: #666;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .blog-card-meta {
          margin-top: auto;
          display: flex;
          align-items: center;
          padding-top: 15px;
          border-top: 1px solid #eee;
        }
        .circle {
          border-radius: 50%;
        }
        .w-20px {
          width: 20px;
        }
        .fs-14 {
          font-size: 14px;
        }
      `}</style>
    </>
  );
}
