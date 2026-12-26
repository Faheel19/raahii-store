import Head from "next/head";
import Link from "next/link";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { collections, products } from "../data/products";

const SLIDESHOW_IMAGES = [
  "/images/c9bd5e071a1adaffc2e2.jpg",
  "/images/60590fee69bff784ad5f.jpg",
  "/images/446dd3c90839d0a9315b.jpg",
  "/images/2e93a2ea548611b71713.jpg",
];

const COLLECTION_IMAGES = {
  sweatshirts: "/images/3e1eb0b45ab18faf4e32.jpg",
  hoodies: "/images/34b476c2e4b91a85cbf6.jpg",
  tshirts: "/images/7856a3f4f8c8a3fd2968.jpg",
  limited: "/images/6a34aff4e369515f2176.jpg",
  embroidery: "/images/502e73d71fa022a5bf38.jpg",
};

export default function Home() {
  const limitedDrops = products.filter((p) => p.isLimitedDrop);
  const featuredProducts = products.slice(0, 4);

  return (
    <>
      <main>
      <Head>
        <title>RAAHII — را ہی | South Asian Streetwear</title>
        <meta name="description" content="The Movement Study, Minneapolis. Open the RAAHII field journal and explore South Asian streetwear." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <style>{journalStyles}</style>
      <section className="journal" id="journal" aria-label="Traveller’s journal">
        <header>
          <a className="imprint" href="#journal">RAAHII</a>
          <nav aria-label="Store">
            <a href="#chapters">Belongings / Shop</a>
            <a href="/cart/">Bag ↗</a>
          </nav>
        </header>
        <details className="volume">
          <summary>
            <span className="binding">
              <span className="cover">
                <span className="folio">Field journal <span>Vol. 001</span></span>
                <strong>RAAHII</strong>
                <span className="plate">
                  <img src="/images/d0a3be4110f72d7f3e42.jpg" alt="" />
                  <svg viewBox="0 0 200 200" aria-hidden="true">
                    <path d="M14 190L52 145 43 115 119 98 145 46 184 12" fill="none" stroke="currentColor" strokeDasharray="3 3" />
                    <g fill="currentColor"><circle cx="14" cy="190" r="5"/><circle cx="52" cy="145" r="4"/><circle cx="43" cy="115" r="4"/><circle cx="119" cy="98" r="4"/><circle cx="145" cy="46" r="4"/><circle cx="184" cy="12" r="5"/></g>
                  </svg>
                </span>
                <b>The Movement Study</b>
                <span className="folio">Minneapolis <span>Winter 2026</span></span>
              </span>
            </span>
            <span className="openLabel">Open journal ↗</span>
            <span className="closeLabel">← Close journal</span>
          </summary>
          <div className="spread">
            <img src="/images/d0a3be4110f72d7f3e42.jpg" alt="Two people wearing white RAAHII hoodies outdoors" />
            <div className="chapter">
              <p>001 / Minneapolis · Winter 2026</p>
              <h1>The Movement<br/>Study</h1>
              <nav aria-label="Journal"><a href="#notes">Field Notes ↓</a><a href="#chapters">Chapters / Collections ↓</a></nav>
            </div>
          </div>
          <article id="notes">
            <p>Field Notes / 01 &nbsp; · &nbsp; Minneapolis</p>
            <h2>Where to put your feet</h2>
            <p>On the wall, I can spend ten minutes deciding where to put my left foot. On a run along the Mississippi, I barely think about it. Then the first patch of ice brings the whole question back.</p>
            <a href="#chapters">Explore the collections ↓</a>
          </article>
        </details>
        <aside>
          <span>Minneapolis, MN</span>
          <details><summary>Previous volumes +</summary><p>This is the first volume. Earlier editions will appear here as the journal grows.</p></details>
        </aside>
      </section>
      <section id="chapters" style={styles.section}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Chapters / Collections</h2>
            <span className="urdu" style={styles.sectionUrdu}>کلیکشنز</span>
          </div>
          <div style={styles.collectionsGrid}>
            {collections.map((col) => (
              <Link key={col.id} href={`/collections/${col.slug}`} style={styles.collectionCard}>
                {COLLECTION_IMAGES[col.id.split("-")[0]] || products.find(p => p.collection === col.id)?.images[0] && (
                  <img
                    src={COLLECTION_IMAGES[col.id.split("-")[0]] || products.find(p => p.collection === col.id)?.images[0]}
                    alt={col.name}
                    style={styles.collectionImg}
                  />
                )}
                <div style={styles.collectionOverlay} />
                <div style={styles.collectionLabel}>
                  <span style={styles.collectionName}>{col.name}</span>
                  <span className="urdu" style={styles.collectionUrdu}>{col.nameUrdu}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LIFESTYLE SLIDESHOW */}
      <section style={styles.slideshowSection}>
        <div style={styles.slideshowGrid}>
          {SLIDESHOW_IMAGES.map((src, i) => (
            <div key={i} style={styles.slideshowItem}>
              <img src={src} alt={`RAAHII lifestyle ${i + 1}`} style={styles.slideshowImg} />
            </div>
          ))}
        </div>
      </section>

      {/* DARK NOIR SPOTLIGHT */}
      {limitedDrops[0] && (
        <section style={{
          ...styles.spotlightSection,
          backgroundImage: `url(${limitedDrops[0].images[0]})`,
        }}>
          <div style={styles.spotlightOverlay} />
          <div className="container" style={styles.spotlightContent}>
            <p style={styles.spotlightEyebrow}>Limited Drop</p>
            <h2 style={styles.spotlightTitle}>{limitedDrops[0].name}</h2>
            <p className="urdu" style={styles.spotlightUrdu}>{limitedDrops[0].nameUrdu}</p>
            <p style={styles.spotlightPrice}>${limitedDrops[0].price}</p>
            <Link href={`/products/${limitedDrops[0].id}`} style={styles.ctaPrimary}>
              Shop Now
            </Link>
          </div>
        </section>
      )}

      {/* FEATURED PRODUCTS */}
      <section style={styles.section}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Featured</h2>
            <Link href="#chapters" style={styles.viewAll}>View all →</Link>
          </div>
          <div style={styles.productGrid}>
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </main>
      <Footer />
    </>
  );
}

const styles = {
  ctaPrimary: {
    display: "inline-block",
    padding: "0.85rem 2.25rem",
    background: "var(--accent)",
    color: "var(--black)",
    fontSize: "0.7rem",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    fontWeight: 700,
  },
  section: {
    padding: "5rem 0",
  },
  sectionHeader: {
    display: "flex",
    alignItems: "baseline",
    gap: "1rem",
    marginBottom: "2.5rem",
    borderBottom: "1px solid var(--border)",
    paddingBottom: "1rem",
  },
  sectionTitle: {
    fontSize: "0.75rem",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    fontWeight: 700,
  },
  sectionUrdu: {
    fontSize: "1rem",
    color: "var(--accent)",
    opacity: 0.7,
  },
  viewAll: {
    marginLeft: "auto",
    fontSize: "0.7rem",
    letterSpacing: "0.1em",
    color: "var(--gray)",
    textTransform: "uppercase",
  },
  collectionsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "1rem",
  },
  collectionCard: {
    position: "relative",
    aspectRatio: "2/3",
    overflow: "hidden",
    display: "block",
    background: "#ffffff",
  },
  collectionImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center",
    transition: "transform 0.5s ease",
  },
  collectionOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to top, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.1) 60%)",
  },
  collectionLabel: {
    position: "absolute",
    bottom: "1.25rem",
    left: "1.25rem",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  collectionName: {
    fontSize: "0.75rem",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    color: "var(--white)",
    fontWeight: 700,
  },
  collectionUrdu: {
    fontSize: "1rem",
    color: "var(--accent)",
  },
  slideshowSection: {
    padding: "0 0 5rem",
  },
  slideshowGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "4px",
  },
  slideshowItem: {
    aspectRatio: "3/4",
    overflow: "hidden",
  },
  slideshowImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.5s ease",
  },
  spotlightSection: {
    position: "relative",
    minHeight: "80vh",
    display: "flex",
    alignItems: "center",
    backgroundSize: "cover",
    backgroundPosition: "center",
    marginBottom: "2rem",
  },
  spotlightOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to right, rgba(10,10,10,0.88) 35%, rgba(10,10,10,0.15) 100%)",
  },
  spotlightContent: {
    position: "relative",
    zIndex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    maxWidth: "500px",
  },
  spotlightEyebrow: {
    fontSize: "0.65rem",
    letterSpacing: "0.25em",
    textTransform: "uppercase",
    color: "var(--accent)",
  },
  spotlightTitle: {
    fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
    fontWeight: 700,
    lineHeight: 1.2,
    color: "var(--white)",
  },
  spotlightUrdu: {
    fontSize: "1.5rem",
    color: "var(--accent)",
  },
  spotlightPrice: {
    fontSize: "1.25rem",
    fontWeight: 700,
    color: "var(--white)",
  },
  productGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "2rem",
  },
};

const journalStyles = `
.journal{--w:min(65vw,42svh,410px);--paper:#eae7de;position:relative;isolation:isolate;background:radial-gradient(ellipse at 30% 25%,#faf8f2,transparent 75%),var(--paper);color:#181915;font:12px/1.3 'Courier New',monospace;text-transform:uppercase;letter-spacing:.055em}
.journal :is(header,aside,.folio,nav){display:flex;align-items:center;justify-content:space-between}
.journal header,.journal aside{position:absolute;inset:0 0 auto;padding:24px 3.5vw;z-index:4}
.journal aside{inset:auto 0 0}
.journal nav{gap:3vw}
.journal .imprint{font:900 26px/1 Arial,sans-serif;letter-spacing:-.09em}
.journal summary{list-style:none;cursor:pointer}
.journal summary::-webkit-details-marker{display:none}
.journal a:hover,.journal aside summary:hover{text-decoration:underline}
.journal aside p{position:absolute;bottom:100%;right:3.5vw;background:#191915;color:white;padding:20px;width:min(300px,90vw);line-height:1.7}
.volume{position:relative;min-height:100svh;overflow:hidden}
.volume>summary{position:absolute;top:50svh;left:50%;transform:translate(-50%,-50%);perspective:1500px;z-index:2}
.binding,.cover{display:flex;width:var(--w);aspect-ratio:.72;border-radius:4px 8px 8px 4px}
.binding{perspective:1200px;position:relative;transform:rotate(-6deg);transition:transform .45s;background:repeating-linear-gradient(#e0d4b7 0 1px,#fff5db 1px 2px);box-shadow:0 3px #ab381d,-3px 8px 8px #48210e60,-16px 24px 31px #49260838,-32px 48px 65px #43230920;container-type:inline-size}
.cover{position:absolute;bottom:2%;left:0;flex-direction:column;justify-content:space-between;padding:7% 7% 7% 10%;background:linear-gradient(90deg,#48200e77,transparent 2%,#fff3 3%,transparent 4%,#56180055 5%,#fff2 6%,transparent 8%),repeating-linear-gradient(87deg,#0001 0 1px,transparent 1px 3px),repeating-linear-gradient(#fff1 0 1px,transparent 1px 3px),#fd5027;box-shadow:inset 0 1px 3px #ffb276,0 2px 3px #511c0c80;transform-origin:left;transition:transform .45s;backface-visibility:hidden}
.volume:not([open])>summary:hover .cover{transform:rotateY(-13deg)}
.folio{font:bold 3.2cqw monospace;letter-spacing:.04em}
.cover strong{font:900 24cqw/.95 Arial,sans-serif;letter-spacing:-.088em;margin-left:-1.7%;transform:scaleX(.96);transform-origin:left}
.cover b{font:bold 7.1cqw/1 Arial,sans-serif;text-transform:none;letter-spacing:-.06em}
.plate{position:relative;height:56%;background:#ffc9a0}
.plate img,.spread>img{width:100%;height:100%;object-fit:cover;object-position:center 35%}
.plate img{filter:grayscale(1) contrast(1.3);mix-blend-mode:multiply}
.plate svg{position:absolute;inset:0;height:100%;width:100%;color:#ff5220}
.openLabel{position:absolute;top:calc(100% + 6svh);left:50%;transform:translateX(-50%);white-space:nowrap;border-bottom:1px solid;padding-bottom:4px}
.closeLabel,.volume[open] .openLabel,.journal:has(.volume[open]) aside{display:none}
.volume[open]>summary{top:86px;left:3.5vw;transform:none;color:white}
.volume[open] .closeLabel{display:block}
.volume[open] .binding{position:absolute;top:calc(50svh - 86px);left:46.5vw;transform:translate(-50%,-50%) rotate(-6deg);animation:vanish .85s forwards;pointer-events:none}
.volume[open] .cover{animation:turn .85s forwards}
.journal:has(.volume[open]) header{color:white;background:linear-gradient(#0008,transparent)}
.spread{position:relative;height:100svh;background:#242321;animation:expand 1.55s both;overflow:hidden}
.spread>img{object-position:center 29%;animation:focus 1.8s both}
.spread:after{content:"";position:absolute;inset:0;background:linear-gradient(#0009,transparent 40%,#000b)}
.chapter{position:absolute;bottom:7%;left:5%;z-index:1;color:white;animation:appear .45s 1.1s both}
.chapter h1,.journal article h2{font:normal clamp(44px,10vw,150px)/.88 Georgia,serif;text-transform:none;letter-spacing:-.065em;margin:3vh 0}
.chapter nav{justify-content:flex-start}
.journal article{padding:10vh 6vw}
.journal article h2{font-size:clamp(40px,6vw,96px)}
.journal article h2+p{max-width:40ch;font:normal clamp(22px,3vw,36px)/1.35 Georgia,serif;text-transform:none;letter-spacing:-.02em;margin:4vh 0}
@keyframes turn{to{transform:rotateY(-165deg)}}
@keyframes vanish{55%{opacity:1}100%{opacity:0;visibility:hidden}}
@keyframes expand{0%,38%{clip-path:inset(calc(50% - var(--w)*.69) calc(50% - var(--w)*.5));transform:rotate(-6deg)}100%{clip-path:inset(0);transform:rotate(0)}}
@keyframes focus{0%,38%{transform:scale(.85);filter:grayscale(1)}}
@keyframes appear{from{opacity:0}}
@media(max-width:600px),(max-height:560px){.journal{font-size:10px}.journal header,.journal aside{padding-block:16px}.journal .imprint{font-size:21px}.chapter nav{gap:5vw}}
@media(max-height:560px){.journal{--w:32svh}.volume[open]>summary{top:55px}.volume[open] .binding{top:calc(50svh - 55px)}.chapter h1{font-size:13svh}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.journal *{animation:none!important;transition:none!important}.volume[open] .binding{display:none}}
`;
