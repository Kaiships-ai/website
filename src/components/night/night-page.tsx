import { siteConfig } from "@/lib/site.config";
import { NightNav } from "./nav";
import { Hero } from "./hero";
import { Numbers } from "./numbers";
import { Gallery } from "./gallery";
import { Pricing } from "./pricing";
import { BeforeYouBuy } from "./before-you-buy";
import { CheckoutWait } from "./checkout-wait";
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
      <NightNav name={studio.name} by={studio.by} cta={studio.cta} price={studio.price} checkout={studio.checkout} variant="sales" inPageBuy links={studio.nav} />
      <Hero />
      {/* What it makes, the price, then why now. */}
      <Gallery />
      <Pricing />
      <Numbers />
      <BeforeYouBuy />
      <FinalCta />
      <NightFooter />
      <CheckoutWait checkout={studio.checkout} />
    </div>
  );
}
