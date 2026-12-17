import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { ElixirCase } from "@/components/elixir";
import { UpleadsCases } from "@/components/cases";
import { Websites } from "@/components/websites";
import { Aqla } from "@/components/aqla";
import { Experience, Services, Recognition, FinalCta, Footer } from "@/components/closing";
import { LightboxProvider } from "@/components/lightbox";
import { MotionProvider } from "@/components/motion";

export default function Home() {
  return (
    <MotionProvider>
      <LightboxProvider>
        <Navbar />
        <main id="main">
          <Hero />
          <ElixirCase />
          <UpleadsCases />
          <Websites />
          <Aqla />
          <Experience />
          <Services />
          <Recognition />
          <FinalCta />
        </main>
        <Footer />
      </LightboxProvider>
    </MotionProvider>
  );
}
