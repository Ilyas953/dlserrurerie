import { Header, Hero, About, Service, Temoignage, Contact, Footer } from "./components";
import { data } from "./data";

const BASE_URL = data.url;

const jsonLdLocalBusiness = {
  "@context": "https://schema.org",
  "@type": "Locksmith",
  "@id": `${BASE_URL}/#business`,
  name: data.entreprise,
  url: BASE_URL,
  telephone: data.numero,
  email: data.email,
  description: data.description,
  image: `${BASE_URL}/imagehero.jpeg`,
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/logo.PNG`,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "7 avenue Édouard Vaillant",
    addressLocality: "Suresnes",
    postalCode: "92150",
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 48.8716,
    longitude: 2.2241,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  priceRange: "€€",
  currenciesAccepted: "EUR",
  paymentAccepted: "Cash, Carte bancaire, Virement",
  areaServed: data.zone.map((zone) => ({
    "@type": "Place",
    name: zone,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services de serrurerie",
    itemListElement: data.services.map((service, index) => ({
      "@type": "Offer",
      position: index + 1,
      itemOffered: {
        "@type": "Service",
        name: service.titre,
        description: service.description,
      },
    })),
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    bestRating: "5",
    worstRating: "1",
    reviewCount: String(data.avis.length),
  },
  review: data.avis.map((avis) => ({
    "@type": "Review",
    author: {
      "@type": "Person",
      name: avis.nom,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: "5",
      bestRating: "5",
    },
    reviewBody: avis.commentaire,
  })),
};

const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  url: BASE_URL,
  name: data.entreprise,
  description: data.soustitrehero,
  inLanguage: "fr-FR",
  publisher: {
    "@id": `${BASE_URL}/#business`,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdLocalBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
      />
      <header>
        <Header />
      </header>
      <main>
        <Hero />
        <About />
        <Service />
        <Temoignage />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
