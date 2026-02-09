import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import Layout from "@/components/Layout";
import CTABanner from "@/components/CTABanner";
import beefImage from "@/assets/beef.jpg";
import lambImage from "@/assets/lamb.jpg";
import goatImage from "@/assets/goat.jpg";
import vealImage from "@/assets/veal.jpg";
import frozenImage from "@/assets/frozen.jpg";

const products = [
  {
    id: "beef",
    name: "Beef",
    image: beefImage,
    description: "We supply premium beef sourced from certified farms in Australia, Brazil, and South Africa. Our range includes a wide selection of cuts suitable for fine dining, casual restaurants, hotels, and catering operations.",
    cuts: ["Tenderloin", "Ribeye", "Striploin", "Chuck", "Brisket", "Short Ribs", "Minced Beef", "Topside", "Knuckle"],
    origin: "Australia, Brazil, South Africa, India",
    availability: "Chilled & Frozen",
    halal: true,
  },
  {
    id: "lamb",
    name: "Lamb & Mutton",
    image: lambImage,
    description: "Our lamb and mutton range is sourced from leading producers in Australia, New Zealand, and South Africa. Each cut is carefully selected to deliver tenderness and flavour consistency for the UAE hospitality market.",
    cuts: ["Lamb Leg", "Lamb Rack", "Lamb Shoulder", "Lamb Chops", "Lamb Shanks", "Whole Carcass", "Mutton Leg", "Mutton Shoulder"],
    origin: "Australia, New Zealand, South Africa",
    availability: "Chilled & Frozen",
    halal: true,
  },
  {
    id: "goat",
    name: "Goat Meat",
    image: goatImage,
    description: "Organic Fresh provides high-quality goat meat imports popular across UAE's diverse culinary landscape. Available in whole carcass and specific cut formats for flexible menu planning.",
    cuts: ["Whole Goat", "Goat Leg", "Goat Shoulder", "Goat Ribs", "Goat Chops", "Diced Goat"],
    origin: "India, Pakistan, Australia",
    availability: "Chilled & Frozen",
    halal: true,
  },
  {
    id: "veal",
    name: "Veal",
    image: vealImage,
    description: "Delicate and tender veal cuts imported from Europe and Australia. Our veal is favoured by fine dining establishments and specialty restaurants across Dubai and Abu Dhabi.",
    cuts: ["Veal Tenderloin", "Veal Cutlets", "Veal Osso Buco", "Veal Rack", "Veal Shank", "Minced Veal"],
    origin: "Netherlands, Australia, France",
    availability: "Chilled & Frozen",
    halal: true,
  },
  {
    id: "frozen",
    name: "Frozen Meat Cuts",
    image: frozenImage,
    description: "Our frozen range offers IQF (Individually Quick Frozen) and bulk frozen meat products across all categories. Ideal for businesses requiring extended shelf life without compromising on quality.",
    cuts: ["IQF Burger Patties", "Frozen Mince", "Frozen Diced Cubes", "Frozen Kebab Portions", "Frozen Steaks", "Frozen Whole Cuts"],
    origin: "Multiple Origins",
    availability: "Frozen Only",
    halal: true,
  },
];

const Products = () => {
  const [activeProduct, setActiveProduct] = useState<string | null>(null);

  return (
    <Layout>
      {/* Page Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl md:text-5xl font-extrabold text-primary-foreground mb-4">
            Our Products
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            A comprehensive range of premium imported meat for the UAE food trade industry.
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {products.map((product, index) => (
              <div
                key={product.id}
                id={product.id}
                className="scroll-mt-24"
              >
                <div className={`grid lg:grid-cols-2 gap-8 items-start ${index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
                  <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                    <div className="rounded-lg overflow-hidden border border-border">
                      <img
                        src={product.image}
                        alt={`${product.name} - premium quality imported by Organic Fresh UAE`}
                        className="w-full aspect-[4/3] object-cover"
                      />
                    </div>
                  </div>
                  <div className="space-y-5">
                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                      {product.name}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {product.description}
                    </p>

                    {/* Details */}
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <span className="font-heading font-semibold text-sm text-foreground min-w-[100px]">Origin:</span>
                        <span className="text-muted-foreground text-sm">{product.origin}</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="font-heading font-semibold text-sm text-foreground min-w-[100px]">Availability:</span>
                        <span className="text-muted-foreground text-sm">{product.availability}</span>
                      </div>
                      {product.halal && (
                        <div className="flex items-center gap-2 text-primary">
                          <CheckCircle size={18} />
                          <span className="font-heading font-semibold text-sm">Halal Certified</span>
                        </div>
                      )}
                    </div>

                    {/* Cuts */}
                    <div>
                      <h3 className="font-heading font-semibold text-foreground mb-3">Available Cuts:</h3>
                      <div className="flex flex-wrap gap-2">
                        {product.cuts.map((cut) => (
                          <span
                            key={cut}
                            className="px-3 py-1.5 bg-muted text-muted-foreground text-xs font-medium rounded-full"
                          >
                            {cut}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to="/contact"
                      className="inline-block px-6 py-3 bg-primary text-primary-foreground font-heading font-semibold rounded-md hover:bg-primary/90 transition-colors"
                    >
                      Request a Quote
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Need a Custom Order?"
        subtitle="We accommodate bulk orders, custom cuts, and tailored packaging. Get in touch to discuss your requirements."
      />
    </Layout>
  );
};

export default Products;
