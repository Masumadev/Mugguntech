import servicesData from "@/app/db/services";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionNavigation from "./section-navigation";
import styles from "./service-detail.module.css";

const webAppRelatedCards = [
  {
    slug: "mobile-app-development-ios-and-android",
    title: "Mobile App Development",
    description: "Build high-performance mobile apps for Android and iOS.",
    icon: "phone",
  },
  {
    slug: "manual-and-automated-testing",
    title: "Manual & Automated Testing",
    description: "Ensure quality, reliability, and a smooth user experience.",
    icon: "layers",
  },
  {
    slug: "wireframing-and-interactive-prototyping",
    title: "Wireframing & Interactive Prototyping",
    description: "Visualize, test, and refine your idea before development.",
    icon: "code",
  },
];

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const service = servicesData.find((b) => b.slug === slug);
    if (!service) {
      return {
        title: "Service Not Found | Muggun Technologies",
        description: "The requested service could not be found.",
      };
    }
    const description = service.description || service.summary;
    const image = service.image || service.featureImg;
    return {
      title: `${service.title} | Muggun Technologies`,
      description,
      keywords: ["nextjs", "seo", "web development", slug],
      authors: [
        { name: "Muggun Technologies", url: "https://muggun-technologies.vercel.app/" },
      ],
      creator: "Muggun Technologies",
      publisher: "Muggun Technologies",
      openGraph: {
        type: "website",
        url: `https://muggun-technologies.vercel.app/services/${slug}`,
        title: `${service.title} | Muggun Technologies`,
        description,
        siteName: "Muggun Technologies",
        images: image ? [
          {
            url: image,
            alt: service.title,
          },
        ] : undefined,
        locale: "en_US",
      },
      twitter: {
        card: image ? "summary_large_image" : "summary",
        title: `${service.title} | Muggun Technologies`,
        description,
        creator: "@yourtwitterhandle", // 🔹 put your Twitter handle here
        images: image ? [image] : undefined,
      },
      alternates: {
        canonical: `https://muggun-technologies.vercel.app/services/${slug}`,
      },
      metadataBase: new URL("https://muggun-technologies.vercel.app"),
    };
  } catch (error) {
    console.log("Error", error);
  }
}

export default async function ServiceDetails({ params }) {
  const { slug } = await params;
  const service = servicesData.find((entry) => entry.slug === slug);

  if (!service) notFound();

  const results = service.results;
  const questions = results?.seo?.filter(({ namedata }) => namedata) ?? [];
  const hasResults = Boolean(results?.title || results?.text || questions.length);
  const primaryCta = service.cta || "/contact#ContactID";
  const primaryCtaText = service.ctatext || "Discuss your project";
  const category = service.tag?.replace(/([a-z])([A-Z])/g, "$1 $2");
  const relatedServices = slug === "web-application-development" ? webAppRelatedCards : servicesData
    .filter((entry) => entry.tag === service.tag && entry.slug !== slug)
    .slice(0, 3);
  const sections = [
    { id: "service-details", label: "Service overview" },
    ...(hasResults ? [{ id: "service-faq", label: "FAQs" }] : []),
    ...(relatedServices.length ? [{ id: "related-services", label: "Related services" }] : []),
    { id: "service-contact", label: "Get in touch" },
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/services">Services</Link>
            {category && <span>{category}</span>}
            <span aria-current="page">{service.title}</span>
          </nav>
          <div className={styles.heroCopy}>
            <h1>{service.title}</h1>
            {service.summary && <p>{service.summary.replace(/\*/g, "")}</p>}
            <div className={styles.heroActions}>
              <Link className={styles.cta} href={primaryCta}>
                {primaryCtaText} <span aria-hidden="true">↗</span>
              </Link>
              <a className={styles.secondaryCta} href="#service-details">Explore this service</a>
            </div>
          </div>
        </div>
      </section>

      <div className={`${styles.container} ${styles.detailsGrid}`}>
        <section id="service-details" aria-label="Service overview" className={styles.overview}>
          {service.content && <div className={styles.prose} dangerouslySetInnerHTML={{ __html: service.content }} />}
          {service.contentlast && <div className={styles.prose} dangerouslySetInnerHTML={{ __html: service.contentlast }} />}
        </section>
        <SectionNavigation sections={sections} />
      </div>

      <div className={styles.container}>
        {/* {hasResults && (
          <section id="service-faq" className={styles.faq}>
            <h2>{results?.title || "Frequently Asked Questions"}</h2>
            {results?.text && <p>{results.text}</p>}
            {questions.map(({ namedata, detail }, index) => (
              <details key={`${namedata}-${index}`}>
                <summary>{namedata}<span aria-hidden="true" /></summary>
                <p>{detail}</p>
              </details>
            ))}
          </section>
        )} */}
        {relatedServices.length > 0 && (
          <section id="related-services" className={styles.related}>
            <h2>Related services</h2>
            <ul>
              {relatedServices.map((entry) => (
                <li key={entry.slug}>
                  <Link href={`/services/${entry.slug}`}>
                    <span className={styles.serviceIcon} data-icon={entry.icon || "code"} aria-hidden="true">
                      {entry.icon === "layers" && <><i /><i /><i /></>}
                    </span>
                    <h3>{entry.title}</h3>
                    {(entry.description || entry.summary) && (
                      <p>{(entry.description || entry.summary).replace(/\*/g, "")}</p>
                    )}
                    <span className={styles.cardArrow} aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section id="service-contact" className={styles.contact}>
          {service.letstart ? (
            <h2 dangerouslySetInnerHTML={{ __html: service.letstart }} />
          ) : <h2>Let’s discuss your project</h2>}
          {service.letsdsc && <p>{service.letsdsc}</p>}
          <Link className={styles.cta} href={service.letsLink || primaryCta}>
            {service.letsText || primaryCtaText} <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </div>
    </div>
  );
}
