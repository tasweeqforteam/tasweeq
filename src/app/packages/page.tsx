import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  ADDONS, CURRENCY, GENERAL_MESSAGE, MIN_PRICE, PACKAGES, PAGE_PATH, PORTFOLIO, REASONS, SITE_URL, STEPS, TERMS,
  formatPrice, packageMessage, waLink,
  type Package, type PortfolioItem,
} from "./content";
import Navbar from "@/components/Navbar";
import MiniFooter from "@/components/MiniFooter";
import { Gallery } from "./gallery";
import { StickyCta } from "./sticky-cta";
import "./packages.css";

const url = `${SITE_URL}${PAGE_PATH}`;
const cover = `${SITE_URL}/packages/portfolio/${PORTFOLIO[0].images[0]}`;

export const metadata: Metadata = {
  title: { absolute: "تسويق | أعمالنا وباقات الهوية البصرية" },
  description: `هويات بصرية متكاملة من الشعار إلى التغليف والسوشيال ميديا. شاهد أعمالنا، والباقات تبدأ من ${formatPrice(MIN_PRICE)} ${CURRENCY}.`,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    title: "تسويق | براندك يستاهل هوية تبيع عنه",
    description: `شاهد هويات صنعناها لعلامات — باقات تبدأ من ${formatPrice(MIN_PRICE)} ${CURRENCY}.`,
    images: [cover],
  },
  twitter: { card: "summary_large_image", images: [cover] },
};

export default function PackagesPage() {
  const general = waLink(GENERAL_MESSAGE);
  return (
    <>
    <Navbar />
    <main className="tqp" dir="rtl" lang="ar">
      <div className="tqp-hero">
        <div className="tqp-wrap">
          <h1>
            <span className="tqp-d-light">براندك يستاهل</span>
            <span className="tqp-d-bold">هوية تبيع عنه</span>
          </h1>
          <p className="tqp-lead">
            من الشعار إلى التغليف والسوشيال ميديا، نصنع هوية واحدة متكاملة تليق بقيمة منتجك وتخلّي العميل يثق فيك من أول نظرة.
          </p>
          <div className="tqp-chips">
            <span className="tqp-chip">تصميم مخصص لبراندك</span>
            <span className="tqp-chip">هوية متسقة في كل مكان</span>
            <span className="tqp-chip">تسليم واضح بمدة محددة</span>
          </div>
          <div className="tqp-cta-row">
            <a className="tqp-btn tqp-btn-ink" href="#packages">
              <span>شاهد الباقات — تبدأ من <Num>{formatPrice(MIN_PRICE)}</Num> {CURRENCY}</span>
            </a>
            <WhatsAppLink href={general} className="tqp-btn-line">تواصل عبر واتساب</WhatsAppLink>
          </div>
        </div>
      </div>

      <div className="tqp-wrap">
        <section>
          <Heading kick="لماذا الهوية البصرية؟">العميل ما يشوف منتج بس، يشوف البراند</Heading>
          <p className="tqp-quote">
            الهوية البصرية هي أول انطباع عن علامتك. الشعار والألوان والخطوط وشكل العبوة وطريقة ظهورك على السوشيال ميديا كلها تحكي نفس القصة، ولما تكون متسقة، العميل يثق فيك ويفتكرك ويدفع مقابل القيمة.
          </p>
          <div className="tqp-why">
            {REASONS.map((r) => <div key={r.title}><b>{r.title}</b><p>{r.text}</p></div>)}
          </div>
        </section>

        <section id="our-work">
          <Heading kick="من أعمالنا">هويات صنعناها لعلامات مثلك</Heading>
          <div className="tqp-grid">
            {PORTFOLIO.map((item, i) => <ProjectCard key={item.slug} item={item} delay={(i % 3) * 900} />)}
          </div>
        </section>

        <section id="packages">
          <Heading kick="الباقات">اختر الباقة المناسبة لبراندك</Heading>
          <div className="tqp-pkgs">{PACKAGES.map((p) => <PackageCard key={p.key} pkg={p} />)}</div>
          <p className="tqp-note">
            الأسعار لا تشمل تكاليف الطباعة والتنفيذ · مو متأكد أي باقة تناسبك؟{" "}
            <a className="tqp-inline" href={general} target="_blank" rel="noopener">اسألنا على واتساب</a>
          </p>
        </section>

        <section>
          <Heading kick="خدمات إضافية">أضف على أي باقة</Heading>
          <div className="tqp-addons">
            {ADDONS.map((a) => (
              <div key={a.name}><span>{a.name}</span><b><Num>{formatPrice(a.price)}</Num> {CURRENCY}</b></div>
            ))}
          </div>
        </section>

        <section>
          <Heading kick="طريقة العمل">خطوات واضحة من أول يوم</Heading>
          <div className="tqp-steps">
            {STEPS.map((s, i) => (
              <div key={s.title}><span className="tqp-n">0{i + 1}</span><b>{s.title}</b><p>{s.text}</p></div>
            ))}
          </div>
          <div className="tqp-terms">
            {TERMS.map((t) => <div key={t}><Check /><span>{t}</span></div>)}
          </div>
        </section>

        <div className="tqp-final">
          <h2>كل يوم بدون هوية متكاملة، انطباع ضايع</h2>
          <p>كل يوم يظهر فيه براندك بهوية مو متكاملة، هو انطباع ضايع كان ممكن يتحول لعميل. خلّنا نبني لك هوية تخلّي العميل يثق فيك من أول نظرة.</p>
          <div className="tqp-pills">
            {PACKAGES.map((p) => <span key={p.key}>{p.name} · <Num>{formatPrice(p.price)}</Num></span>)}
          </div>
          <WhatsAppLink href={general} className="tqp-btn-cyan">ابدأ الآن — راسلنا باسم الباقة اللي تناسبك</WhatsAppLink>
        </div>
      </div>

      {/* زر ثابت أسفل الشاشة على الموبايل، بيختفي لوحده عند فوتر الموقع */}
      <StickyCta>
        <a className="tqp-btn tqp-btn-ink" href="#packages">
          <span>اختر باقتك — تبدأ من <Num>{formatPrice(MIN_PRICE)}</Num> {CURRENCY}</span>
        </a>
      </StickyCta>
    </main>
    <MiniFooter />
    </>
  );
}

function Num({ children }: { children: ReactNode }) {
  return <span className="tqp-num">{children}</span>;
}

function Heading({ kick, children }: { kick: string; children: ReactNode }) {
  return <><div className="tqp-kick">{kick}</div><h2>{children}</h2></>;
}

function ProjectCard({ item, delay }: { item: PortfolioItem; delay: number }) {
  return (
    <article className="tqp-card">
      <Gallery item={item} delay={delay} />
      <div className="tqp-meta">
        <div><h3 className="tqp-ltr">{item.name}</h3><p>{item.deliverables}</p></div>
        {item.tag && <span className="tqp-tag">{item.tag}</span>}
      </div>
    </article>
  );
}

function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <div className={pkg.popular ? "tqp-pk tqp-dark" : "tqp-pk"}>
      {pkg.popular && <span className="tqp-badge">الأكثر طلباً</span>}
      <h3 className="tqp-pk-name">{pkg.name}</h3>
      <p className="tqp-pk-tag">{pkg.tagline}</p>
      <div className="tqp-pk-price"><Num>{formatPrice(pkg.price)}</Num> <b>{CURRENCY}</b></div>
      <div className="tqp-pk-time">التنفيذ: {pkg.timeline} · {pkg.revisions}</div>
      <hr />
      {pkg.basedOn && <div className="tqp-pk-base">كل ما في {pkg.basedOn}، بالإضافة إلى:</div>}
      <ul>{pkg.includes.map((x) => <li key={x}><Check dark={pkg.popular} /><span>{x}</span></li>)}</ul>
      <WhatsAppLink href={waLink(packageMessage(pkg))} className={pkg.popular ? "tqp-btn-cyan" : "tqp-btn-line"}>
        اطلب الباقة {pkg.name}
      </WhatsAppLink>
    </div>
  );
}

function WhatsAppLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return (
    <a className={`tqp-btn ${className}`} href={href} target="_blank" rel="noopener">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.36A9.93 9.93 0 1 0 12.04 2zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.09.81.83-3-.2-.31a8.2 8.2 0 1 1 6.94 3.83zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.55.12-.17.24-.64.8-.78.96-.14.17-.29.19-.53.07a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.42l-.75-1.82c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.69c1.56.67 2.17.73 2.95.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.16-.47-.28z" />
      </svg>
      <span>{children}</span>
    </a>
  );
}

function Check({ dark = false }: { dark?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="tqp-ck">
      <circle cx="12" cy="12" r="11" fill={dark ? "#00d9f5" : "#0a0a0a"} />
      <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke={dark ? "#0a0a0a" : "#00d9f5"} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
