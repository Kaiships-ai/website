import { siteConfig } from "@/lib/site.config";
import { NightNav } from "./nav";
import { Hero } from "./hero";
import { Numbers } from "./numbers";
import { RealRun } from "./real-run";
import { Pricing } from "./pricing";
import { BeforeYouBuy } from "./before-you-buy";
import { FinalCta } from "./final-cta";
import { NightFooter } from "./footer";
import "@/app/night.css";
import s from "./night.module.css";

const { studio } = siteConfig;

/**
 * The Kaiships Reel Pack sales page at "/", built on the Night design
 * (public/night-full.html stays as the visual reference).
 */
export function NightPage() {
  return (
    <div className={s.night} data-night="">
      <div className={s.grain} aria-hidden />
      <NightNav name={studio.name} cta={studio.cta} price={studio.price} checkout={studio.checkout} variant="sales" inPageBuy links={studio.nav} />
      <Hero />
      {/* Why now, then the proof, then the price. */}
      <Numbers />
      <RealRun />
      <Pricing />
      <BeforeYouBuy />
      <FinalCta />
      <NightFooter />
    </div>
  );
}
