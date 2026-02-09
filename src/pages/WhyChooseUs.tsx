import { TrendingUp, Package, Truck, Handshake, Clock, BarChart3 } from "lucide-react";
import Layout from "@/components/Layout";
import CTABanner from "@/components/CTABanner";
import logisticsImage from "@/assets/logistics.jpg";

const advantages = [
  {
    icon: TrendingUp,
    title: "Reliable, Consistent Supply",
    desc: "We maintain strong relationships with multiple international suppliers, ensuring uninterrupted supply even during peak demand periods. Your business never has to worry about stock shortages.",
  },
  {
    icon: Package,
    title: "Premium Quality Assurance",
    desc: "Every product in our range undergoes rigorous quality checks — from Halal certification at source to temperature monitoring during transit. We deliver consistency you can build your menu around.",
  },
  {
    icon: Truck,
    title: "UAE-Based Logistics & Fast Delivery",
    desc: "Our warehousing and distribution network is based in the UAE. With refrigerated fleet vehicles and strategically located cold storage, we offer fast and reliable delivery across Dubai, Abu Dhabi, Sharjah, and beyond.",
  },
  {
    icon: BarChart3,
    title: "Competitive Wholesale Terms",
    desc: "We offer transparent, competitive pricing for bulk orders without hidden fees. Our flexible terms are designed for businesses that need volume, variety, and value in their meat procurement.",
  },
  {
    icon: Handshake,
    title: "Long-Term B2B Partnerships",
    desc: "We don't just supply meat — we build partnerships. Many of our clients have been with us since the beginning. We invest in understanding your needs and growing alongside your business.",
  },
  {
    icon: Clock,
    title: "Responsive & Dedicated Service",
    desc: "Our team is available to handle enquiries, custom orders, and urgent requirements promptly. A dedicated account manager ensures your business receives personalised attention every time.",
  },
];

const WhyChooseUs = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl md:text-5xl font-extrabold text-primary-foreground mb-4">
            Why Choose Organic Fresh
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            The competitive advantages that make us the preferred meat supplier for UAE businesses.
          </p>
        </div>
      </section>

      {/* Image + Intro */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-lg overflow-hidden">
              <img
                src={logisticsImage}
                alt="Organic Fresh logistics and delivery operations in the UAE"
                className="w-full aspect-[3/2] object-cover rounded-lg"
              />
            </div>
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6">
                Built for B2B. Designed for Trust.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Choosing a meat supplier is a critical decision for any food business. It affects your menu quality, customer satisfaction, operational efficiency, and bottom line. At Organic Fresh, we understand this deeply.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                That's why we've built our entire operation around the needs of B2B clients — from flexible ordering and transparent pricing to dedicated logistics and unwavering quality standards. When you partner with us, you gain more than a supplier. You gain a competitive edge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Grid */}
      <section className="py-16 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
            Our Competitive Advantages
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((item) => (
              <div key={item.title} className="bg-card rounded-lg p-6 border border-border">
                <item.icon className="text-primary mb-4" size={36} />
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

export default WhyChooseUs;
