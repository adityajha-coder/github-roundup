import Hero from "@/components/Hero";
import { SITE_URL } from "@/lib/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "GitHub-RoundUp",
        url: SITE_URL,
        description: "Turn public GitHub activity into an interactive year-in-review story.",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "WebSite",
        name: "GitHub-RoundUp",
        url: SITE_URL,
        description: "Your year on GitHub, rounded up.",
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
    </>
  );
}
