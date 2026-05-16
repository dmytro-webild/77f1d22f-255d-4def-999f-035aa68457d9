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
      title="Transform Your Montreal Business into a Digital Market Leader"
      description="We don't just build sites; we craft performance-driven digital assets that capture market share and elevate your business value."
      buttons={[{ text: "Get Your Strategy Session", href: "/contact" }]}
      imageSrc="http://img.b2bpic.net/free-photo/brutalist-inspiration-architecture-background_23-2149162901.jpg?_wi=1"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Realize Your Growth Potential with Measurable Results"
      description={[
        "Creatiq partners with Montreal entrepreneurs to turn ambitious visions into scalable, high-conversion digital ecosystems.",        "Our agency focuses on results: increased revenue, streamlined operations, and brand authority that stands out in a competitive local market."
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
          title: "Revenue Growth / Croissance des revenus",          
          description: "High-conversion platforms designed to turn visitors into long-term clients. / Plateformes haute conversion conçues pour transformer les visiteurs en clients fidèles.",          
          imageSrc: "http://img.b2bpic.net/free-photo/3d-futuristic-illustration-with-flowing-cyber-dots_1048-11939.jpg"
        },
        {
          title: "Operational Efficiency / Efficacité opérationnelle",          
          description: "Digital tools that streamline your business workflows and save administrative time. / Outils numériques qui optimisent vos flux de travail et font gagner du temps administratif.",          
          imageSrc: "http://img.b2bpic.net/free-photo/cyber-intelligence-secure-operations-center-with-usa-flag-big-screen_482257-105777.jpg?_wi=1"
        },
        {
          title: "Market Authority / Autorité sur le marché",          
          description: "Distinctive digital branding that positions you as a leader in your sector. / Image de marque numérique distinctive qui vous positionne comme un leader dans votre secteur.",          
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-formed-by-color-dissolving-water_1112-1924.jpg?_wi=1"
        },
      ]}
      title="Business Outcomes / Résultats commerciaux"
      description="Focusing on the metrics that actually move your business forward. / Axé sur les indicateurs qui propulsent réellement votre entreprise."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        { id: "m1", value: "100%", title: "Client Success / Succès client", description: "Measured improvement in client business metrics. / Amélioration mesurée des indicateurs de performance.", icon: CheckCircle },
        { id: "m2", value: "50+", title: "Growth Projects / Projets de croissance", description: "Completed digital transformations for local leaders. / Transformations numériques réussies pour les leaders locaux.", icon: Award },
        { id: "m3", value: "6", title: "Industries / Secteurs", description: "Proven expertise across diverse high-growth sectors. / Expertise avérée dans divers secteurs à forte croissance.", icon: Shield },
      ]}
      title="Proven Results / Résultats prouvés"
      description="Data-backed excellence for Montreal enterprises. / Excellence basée sur les données pour les entreprises montréalaises."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="depth-3d"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        { id: "1", name: "Sarah J.", role: "Owner / Propriétaire", company: "Plumbing Co.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-businesswoman-office_23-2148452664.jpg" },
        { id: "2", name: "Marc L.", role: "CEO / PDG", company: "Restaurant Inc.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/portrait-attractive-caucasian-man-white-wall_176420-7271.jpg" },
        { id: "3", name: "Chloe T.", role: "Manager / Gérante", company: "Boutique", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/luxury-modern-apartment-with-elegant-interior-design-generated-by-ai_188544-33483.jpg" },
      ]}
      kpiItems={[
        { value: "50+", label: "Growth Projects / Projets de croissance" },
        { value: "100%", label: "Satisfaction / Satisfaction" },
        { value: "6+", label: "Sectors / Secteurs" },
      ]}
      buttons={[{ text: "Join Our Growing Community / Rejoignez notre communauté", href: "/contact" }]}
      title="See the Results We Deliver / Découvrez nos résultats"
      description="Real outcomes for real businesses. / Des résultats concrets pour des entreprises réelles."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        { items: [{ label: "Services", href: "/services" }, { label: "Portfolio", href: "/portfolio" }, { label: "Contact", href: "/contact" }] },
        { items: [{ label: "Privacy Policy / Politique de confidentialité", href: "#" }, { label: "Terms of Service / Conditions d'utilisation", href: "#" }] },
      ]}
      logoText="CREATIQ"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}