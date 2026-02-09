import { Link } from "react-router-dom";
import { Shield, Truck, Thermometer, Award, CheckCircle, Leaf } from "lucide-react";
import Layout from "@/components/Layout";
import CTABanner from "@/components/CTABanner";
import heroImage from "@/assets/hero-meat.jpg";
import beefImage from "@/assets/beef.jpg";
import lambImage from "@/assets/lamb.jpg";
import goatImage from "@/assets/goat.jpg";
import vealImage from "@/assets/veal.jpg";
import frozenImage from "@/assets/frozen.jpg";

const categories = [
  { name: "Beef", image: beefImage, desc: "Premium cuts from top global sources" },
  { name: "Lamb & Mutton", image: lambImage, desc: "Tender, carefully selected lamb and mutton" },
  { name: "Goat Meat", image: goatImage, desc: "Fresh and frozen goat meat varieties" },
  { name: "Veal", image: vealImage, desc: "Delicate, high-quality veal cuts" },
  { name: "Frozen Meat Cuts", image: frozenImage, desc: "IQF and bulk frozen portions" },
];

const differentiators = [
  { icon: Truck, title: "Reliable Supply Chain", desc: "Consistent deliveries across UAE, on time, every time." },
  { icon: Shield, title: "Halal Certified", desc: "All products sourced from certified Halal suppliers." },
  { icon: Thermometer, title: "Cold Chain Integrity", desc: "End-to-end temperature-controlled logistics." },
  { icon: Award, title: "Premium Quality", desc: "Rigorous quality checks at every stage of supply." },
  { icon: CheckCircle, title: "UAE Logistics", desc: "Warehousing and distribution across Dubai and beyond." },
  { icon: Leaf, title: "Trusted Sourcing", desc: "Vetted international suppliers from leading meat-producing nations." },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Premium imported meat cuts displayed on marble surface" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
        </div>
        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-2xl">
            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-extrabold text-background leading-tight mb-6">
              Premium Imported Meat, Delivered Fresh Across UAE
            </h1>
            <p className="text-background/80 text-lg md:text-xl mb-8 leading-relaxed">
              Organic Fresh is a trusted B2B meat supplier serving restaurants, hotels, caterers, and wholesalers with the finest imported beef, lamb, goat, and veal.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="px-8 py-4 bg-primary text-primary-foreground font-heading font-bold rounded-md hover:bg-primary/90 transition-colors text-lg"
              >
                Request a Quote
              </Link>
              <Link
                to="/products"
                className="px-8 py-4 border-2 border-background/40 text-background font-heading font-semibold rounded-md hover:bg-background/10 transition-colors text-lg"
              >
                View Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Snapshot */}
      <section className="py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6">
            Your Trusted Meat Import Partner in the UAE
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            Organic Fresh specialises in importing and distributing high-quality meat products to businesses across the United Arab Emirates. With a focus on freshness, food safety, and reliable logistics, we serve as a dependable supply partner for the hospitality and food trade industry.
          </p>
          <Link
            to="/about"
            className="text-primary font-heading font-semibold hover:underline inline-flex items-center gap-2"
          >
            Learn More About Us →
          </Link>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
              Our Product Range
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We supply a comprehensive range of chilled and frozen meat products sourced from leading international producers.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to="/products"
                className="group rounded-lg overflow-hidden border border-border bg-card hover:shadow-lg transition-shadow"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={`${cat.name} - premium quality from Organic Fresh`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-lg text-foreground mb-1">{cat.name}</h3>
                  <p className="text-muted-foreground text-sm">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Organic Fresh */}
      <section className="py-16 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
              Why Organic Fresh?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Businesses across the UAE rely on us for quality, consistency, and trust.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentiators.map((item) => (
              <div key={item.title} className="bg-card rounded-lg p-6 border border-border">
                <item.icon className="text-primary mb-4" size={36} />
                <h3 className="font-heading font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner />
    </Layout>
  );
};

export default Index;
