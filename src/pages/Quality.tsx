import { Shield, Thermometer, Search, FileCheck, Globe, Eye } from "lucide-react";
import Layout from "@/components/Layout";
import CTABanner from "@/components/CTABanner";
import facilityImage from "@/assets/facility.jpg";

const qualityPoints = [
  {
    icon: Globe,
    title: "International Sourcing Standards",
    desc: "We import from certified producers in Australia, Brazil, New Zealand, India, Pakistan, South Africa, and Europe. Every supplier is selected based on their adherence to global food safety standards, humane practices, and export certifications.",
  },
  {
    icon: Search,
    title: "Supplier Vetting Process",
    desc: "Before onboarding any supplier, we conduct thorough audits covering facility standards, production processes, Halal compliance, and export documentation. Only suppliers meeting our criteria are approved for the Organic Fresh supply chain.",
  },
  {
    icon: Thermometer,
    title: "Cold Chain Integrity",
    desc: "From the point of dispatch to final delivery, our products travel in temperature-controlled environments. Refrigerated containers, cold storage warehousing, and chilled delivery vehicles ensure unbroken cold chain integrity throughout.",
  },
  {
    icon: Shield,
    title: "Food Safety Compliance",
    desc: "Our operations comply with HACCP principles, UAE Municipality regulations, and ESMA standards. Regular inspections and third-party audits verify that every stage of our supply chain meets or exceeds regulatory requirements.",
  },
  {
    icon: FileCheck,
    title: "Documentation & Traceability",
    desc: "Every shipment is accompanied by full documentation including certificates of origin, health certificates, Halal certificates, and batch tracking information. This ensures complete traceability from source to delivery.",
  },
  {
    icon: Eye,
    title: "Transparency & Accountability",
    desc: "We believe in open communication with our clients. Product specifications, origin details, and quality reports are shared proactively. If an issue arises, we address it immediately with full accountability.",
  },
];

const Quality = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl md:text-5xl font-extrabold text-primary-foreground mb-4">
            Quality & Sourcing
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            From farm to your facility — how we maintain excellence at every step.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6">
                Our Quality Promise
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                At Organic Fresh, quality is not a marketing phrase — it is the foundation of everything we do. We understand that the meat we supply ends up on plates in leading restaurants, hotels, and catering events across the UAE. That responsibility drives every decision we make.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our quality assurance programme covers supplier selection, import logistics, cold storage, and final delivery. Each step is monitored, documented, and continuously improved to ensure our clients receive products that consistently meet their expectations.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img
                src={facilityImage}
                alt="Organic Fresh quality-controlled cold storage facility"
                className="w-full aspect-[3/2] object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quality Points */}
      <section className="py-16 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
            How We Ensure Quality
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {qualityPoints.map((point) => (
              <div key={point.title} className="bg-card rounded-lg p-6 border border-border">
                <point.icon className="text-primary mb-4" size={36} />
                <h3 className="font-heading font-bold text-foreground text-lg mb-3">{point.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Quality You Can Count On"
        subtitle="Partner with Organic Fresh for consistent, certified, and fully traceable meat supply."
      />
    </Layout>
  );
};

export default Quality;
