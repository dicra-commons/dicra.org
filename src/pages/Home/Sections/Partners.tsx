const PARTNERS: { name: string; img: string; height?: number }[] = [
  { name: 'Rockefeller Foundation', img: '/images/dicra/partners/rockefeller.webp' },
  { name: 'Govt. of Japan', img: '/images/dicra/partners/gov-hapan.webp' },
  { name: 'Cabinet Office, Govt. of Japan', img: '/images/dicra/partners/japan_cabinet_office.webp' },
  { name: 'ICRISAT', img: '/images/dicra/partners/icrisat.webp' },
  // IMD's logo whole, as mausam.imd.gov.in serves it (200 by 350): the lion capital stands above the seal, so it is
  // drawn taller than the rest to keep the seal the size of its neighbours. A new file name, so no browser shows the old seal.
  { name: 'IMD', img: '/images/dicra/partners/imd-logo.webp', height: 72 },
  { name: 'PMFBY', img: '/images/dicra/partners/pmfby.svg' },
  { name: 'NCDEX', img: '/images/dicra/partners/ncdex.webp' },
  { name: 'JADS', img: '/images/dicra/partners/jads-new.webp' },
  { name: 'RICH', img: '/images/dicra/partners/rich.webp' },
  { name: 'Tilburg University', img: '/images/dicra/partners/tilburg.webp' },
  { name: 'mistEO', img: '/images/dicra/partners/misteo-new.webp' },
  { name: 'Tenchijin Inc.', img: '/images/dicra/partners/tenchijin.webp' },
];

export default function Partners() {
  return (
    <section className="bg-light">
      <div className="container">
        <div className="row g-4 justify-content-center">
          <div className="col-lg-6 text-center">
            <div className="subtitle id-color wow fadeInUp mb-3">
              Collaborating for Impact
            </div>
            <h2 className="wow fadeInUp" data-wow-delay=".2s">Our Partners</h2>
            <p className="lead mb-0 wow fadeInUp" data-wow-delay=".3s">
              DiCRA partners with leading institutions to advance
              climate-smart and data-driven agriculture.
            </p>
            <div className="spacer-single"></div>
            <div className="spacer-half"></div>
          </div>
        </div>

        <style>{`
          .partner-sheet {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            background: #fff;
            border: 1px solid #e4e6e3;
            border-radius: 14px;
            overflow: hidden;
          }
          .partner-cell {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 12px;
            padding: 34px 16px;
            border-right: 1px solid #eef0ec;
            border-bottom: 1px solid #eef0ec;
            transition: background 0.25s ease;
          }
          /* drop the trailing divider on the final (partial-row) cell */
          .partner-cell:last-child { border-right: none; }
          .partner-cell:hover { background: #fbf3ee; }
          .partner-cell img {
            height: 48px;
            width: auto;
            filter: grayscale(0.2);
            transition: filter 0.25s ease;
          }
          .partner-cell:hover img { filter: none; }
          .partner-cell span {
            font-size: 13px;
            font-weight: 600;
            line-height: 1.25;
            color: #3a3f43;
            text-align: center;
          }
          @media (max-width: 991px) {
            .partner-sheet { grid-template-columns: repeat(2, 1fr); }
            .partner-cell { padding: 28px 12px; }
          }
        `}</style>

        <div className="partner-sheet wow fadeInUp" data-wow-delay=".3s">
          {PARTNERS.map((p) => (
            <div className="partner-cell" key={p.name}>
              <img
                src={p.img}
                alt={p.name}
                loading="lazy"
                decoding="async"
                width="56"
                height="56"
                style={p.height ? { height: p.height } : undefined}
              />
              <span>{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
