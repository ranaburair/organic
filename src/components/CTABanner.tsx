import { Link } from "react-router-dom";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonLink?: string;
}

const CTABanner = ({
  title = "Ready to Partner with Organic Fresh?",
  subtitle = "Get consistent, premium-quality meat supply for your business. Contact our team for a tailored wholesale quote.",
  buttonText = "Request a Quote",
  buttonLink = "/contact",
}: CTABannerProps) => {
  return (
    <section className="bg-primary py-16 md:py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
          {title}
        </h2>
        <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8 text-lg">
          {subtitle}
        </p>
        <Link
          to={buttonLink}
          className="inline-block px-8 py-4 bg-card text-primary font-heading font-bold rounded-md hover:bg-card/90 transition-colors text-lg"
        >
          {buttonText}
        </Link>
      </div>
    </section>
  );
};

export default CTABanner;
