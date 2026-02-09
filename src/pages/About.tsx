import Layout from "@/components/Layout";
import CTABanner from "@/components/CTABanner";
import facilityImage from "@/assets/facility.jpg";
import logisticsImage from "@/assets/logistics.jpg";

const About = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl md:text-5xl font-extrabold text-primary-foreground mb-4">
            About Organic Fresh
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            A trusted name in the UAE's meat import and distribution industry.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6">
                Who We Are
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Organic Fresh is a UAE-based B2B meat import company dedicated to supplying premium-quality beef, lamb, goat, and veal to the hospitality and food trade sector. We work with restaurants, hotels, catering companies, and wholesale distributors across Dubai, Abu Dhabi, and the wider Emirates.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our business is built on the principles of quality, consistency, and long-term partnerships. Every product we supply undergoes strict quality checks to ensure it meets international food safety standards before reaching our clients.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With deep knowledge of the UAE's food industry and a well-established import network, Organic Fresh bridges the gap between the world's best meat-producing regions and your kitchen.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img
                src={facilityImage}
                alt="Organic Fresh cold storage facility for meat products in the UAE"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Import & Sourcing */}
      <section className="py-16 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 rounded-lg overflow-hidden">
              <img
                src={logisticsImage}
                alt="Organic Fresh logistics team inspecting meat shipments at warehouse"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6">
                Our Import Process
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We source meat from certified producers in Australia, Brazil, India, Pakistan, South Africa, and other key exporting nations. Each supplier is carefully vetted and audited to meet our stringent quality requirements.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                {[
                  "Supplier audits and certification verification",
                  "Halal compliance at source",
                  "Temperature-controlled shipping and logistics",
                  "Customs clearance and regulatory compliance in the UAE",
                  "Cold storage warehousing with real-time monitoring",
                  "Last-mile delivery with refrigerated vehicles",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground text-center mb-10">
            Our Commitment
          </h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {[
              { title: "Quality First", desc: "Every product is inspected and tested before it reaches our cold storage — no exceptions." },
              { title: "Food Safety", desc: "We adhere to HACCP standards, UAE Municipality guidelines, and international food safety protocols." },
              { title: "Hygiene Standards", desc: "Our facilities are maintained to the highest hygiene specifications with regular third-party audits." },
              { title: "UAE Market Expertise", desc: "Years of experience in the UAE food supply chain gives us unmatched understanding of local market needs." },
            ].map((item) => (
              <div key={item.title} className="bg-card rounded-lg p-6 border border-border">
                <h3 className="font-heading font-bold text-foreground text-lg mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </Layout>
  );
};

export default About;
