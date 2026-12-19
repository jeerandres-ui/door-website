import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Catalog } from "@/components/catalog";
import { SpareParts } from "@/components/spare-parts";
import { Gallery } from "@/components/gallery";
import { Testimonials } from "@/components/testimonials";
import { QuoteForm } from "@/components/quote-form";
import { Showroom } from "@/components/showroom";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Catalog />
        <SpareParts />
        <Gallery />
        <Testimonials />
        <QuoteForm />
        <Showroom />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
