"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Award, CheckCircle, Shield, Languages } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmallSizeLargeTitles"
        background="circleGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
        <div className="fixed bottom-6 right-6 z-50">
          <button onClick={() => alert("Language toggle requested: English/French")} className="flex items-center gap-2 bg-foreground text-background p-3 rounded-full shadow-lg hover:scale-105 transition-transform">
            <Languages size={24} />
          </button>
        </div>

  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        { name: "Home", id: "/" },
        { name: "Services", id: "/services" },
        { name: "Portfolio", id: "/portfolio" },
        { name: "Contact", id: "/contact" },
      ]}
      brandName="CREATIQ"
      button={{ text: "Contact", href: "/contact" }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{ variant: "gradient-bars" }}
      title="Market Leadership Through Digital Growth"
      description="Scale your revenue and dominate your market with premier digital growth engines."
      buttons={[{ text: "Get Your Strategy Session", href: "/contact" }]}
      imageSrc="http://img.b2bpic.net/free-photo/brutalist-inspiration-architecture-background_23-2149162901.jpg?_wi=1"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Realize Your Growth Potential with Measurable Results"
      description={[
        "Creatiq partners with entrepreneurs to turn ambitious visions into scalable, high-conversion digital ecosystems.",        "Our agency focuses on results: increased revenue, streamlined operations, and brand authority that stands out in a competitive market."
      ]}
      buttons={[{ text: "Start Your Growth Journey", href: "/contact" }]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Revenue Growth",          
          description: "High-conversion platforms designed to achieve a measurable profit increase.",          
          imageSrc: "http://img.b2bpic.net/free-photo/3d-futuristic-illustration-with-flowing-cyber-dots_1048-11939.jpg"
        },
        {
          title: "Operational Efficiency",          
          description: "Digital tools that streamline your business workflows, reclaiming your time.",          
          imageSrc: "http://img.b2bpic.net/free-photo/cyber-intelligence-secure-operations-center-with-usa-flag-big-screen_482257-105777.jpg?_wi=1"
        },
        {
          title: "Market Authority",          
          description: "Distinctive digital branding that positions you as a leader in your sector.",          
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-formed-by-color-dissolving-water_1112-1924.jpg?_wi=1"
        },
      ]}
      title="Business Outcomes"
      description="Focusing on the metrics that actually move your business forward."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        { id: "m1", value: "100%", title: "Client Success", description: "Measured improvement in client business metrics.", icon: CheckCircle },
        { id: "m2", value: "50+", title: "Growth Projects", description: "Completed digital transformations for local leaders.", icon: Award },
        { id: "m3", value: "6", title: "Industries", description: "Proven expertise across diverse high-growth sectors.", icon: Shield },
      ]}
      title="Proven Results"
      description="Data-backed excellence for enterprises."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="depth-3d"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        { id: "1", name: "Sarah J.", role: "Owner", company: "Plumbing Co.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-businesswoman-office_23-2148452664.jpg" },
        { id: "2", name: "Michael K.", role: "Founder", company: "Tech Solutions", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/happy-man-with-laptop-cafe_23-2148452664.jpg" },
        { id: "3", name: "Elena V.", role: "CEO", company: "Design Studio", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-with-glasses_23-2148452664.jpg" },
      ]}
      kpiItems={[
        { value: "50+", label: "Growth Projects" },
        { value: "100%", label: "Satisfaction" },
        { value: "6+", label: "Sectors" },
      ]}
      buttons={[{ text: "Join Our Growing Community", href: "/contact" }]}
      title="The Creatiq Standard"
      description="We turn ambitious visions into scalable, high-conversion digital ecosystems."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        { items: [{ label: "Services", href: "/services" }, { label: "Portfolio", href: "/portfolio" }, { label: "Contact", href: "/contact" }] },
        { items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Service", href: "#" }] },
      ]}
      logoText="CREATIQ"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}