import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Nosotras from "@/components/Nosotras";
import Servicios from "@/components/Servicios";
import Trabajos from "@/components/Trabajos";
import Opiniones from "@/components/Opiniones";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Nosotras />
        <Servicios />
        <Trabajos />
        <Opiniones />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
