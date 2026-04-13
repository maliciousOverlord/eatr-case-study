import Image from "next/image";
import { ScrollSection } from "./ScrollSection";

type ShowcaseItemProps = {
  label: string;
  src: string;
  alt: string;
};

function ShowcaseItem({ label, src, alt }: ShowcaseItemProps) {
  return (
    <div className="space-y-3">
      <div className="aspect-[9/16] bg-slate-200 dark:bg-slate-800 rounded-xl overflow-hidden border border-primary/10">
        <Image
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          width={320}
          height={568}
          loading="lazy"
        />
      </div>
      <p className="text-xs font-bold text-center uppercase tracking-widest text-slate-500">
        {label}
      </p>
    </div>
  );
}

export default function DesignShowcase() {
  return (
    <ScrollSection className="py-20">
      <div className="w-full">
        <h2 className="text-3xl font-bold mb-12">Design Showcase</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <ShowcaseItem
          label="App Home"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEGOJw2X663GHfVFLXOHXx2XvvobrrXjs6FQPbVGCmooSqbSeDnPfcgWxcvG415-CYIk_u9XDPpKIm94W4cQJ95DLkRjRtnOEmrSoG6zuSxi06nC7PtxZFyYjLS8AsGFM87ZYnJljWFpF5z_K7lmnRUlZDaX3nVYv-1N18R_86Dar9fq4BEXbe-NvEZq1Ot7O26MaL_lLacvV4oSef-LA1Q_3M2kxg83Ceuhs7nX1h2N5j1YdijmpD8UHSfp1Zqs_Gzdp0nf1yGoG-"
          alt="Smartphone screen showing the Eatr app home screen UI"
        />
        <ShowcaseItem
          label="Wallet"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmfr5ireRn0SZsf8S-8XVoeO1voHsSEfkRtJ-u7wWVBOBqakwG6KuxkQWEOyyUCLxE0XUnRCzc8GW37e4MPF5KR0NUnO2_IDxuaB1TyuYatGjBzMT9j6zSS2GMvVqAbuzqRq-bt7iwuUDSpyvR2cnd15FmyXu6zngiHNn6CfGwc0KkSp2Wlu2TGmF5eIcTrqvqdpBh7OFL6MXj5iU3q5y1xbMH1g-8SnAFTZQV7HjTpmJ_qyWutijVI95l5KhhaCyKLhq--HkHY-oS"
          alt="Smartphone screen showing digital loyalty wallet interface"
        />
        <ShowcaseItem
          label="Directory"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBP5Xo2Y6PtSlIWv3ykyo4sE8rwl1WHqQrswMDi9bXtWoslSaFbgHOq4AelDM3mz0KFS76lSRxxpje_0gjGDFx9EWlgmyjW12uAwwS4W8Gc1wkRgG-aJ-EqyhRPsHCpgm09d5AM32-CKNOYPugh1yD5JWLYKKMA1jiYZYehqfebxUghIwjgHEK-xKbWN1GJ5ScsZlUkWItP_iP-MDOHCV-Qo-0tyAXh0ip2eCy1soFB6ttOvUCY-IYH9fw1rBzEwPh38oM9QPbcSxxI"
          alt="Smartphone screen showing a directory of local businesses"
        />
        <ShowcaseItem
          label="Rewards"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCu6FPEKfqwOAG8nGEPxwZt0Lb6-6k3IcXYvBj_a4xDvvyUpSSlL3m-l6w-Dg--OG5QQcbzxtdNKWlJCMUB5xrcIjQklRu5XRGdEp05SRubjYOC0eDeJkiuMzkJCF_8g9p4xiX6cWcEhU9-ggBF_mEJzax2a7xKsZy8J6FW5clIGxDTGYb7Cku-y65-tc7Zx_3t8S-J-pZmDfzRCXpn9yamCmK-evjb_RgMfCcSgsEK71IdMS0BhhYjbOC-SC04XQ0-UK0WnmTyYJ_"
          alt="Smartphone screen showing available loyalty reward coupons"
        />
        <ShowcaseItem
          label="Dashboard"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0S5m7BcGj-8KHP7wPyIBnmjAqYmJtCrzb1UGTPqkExhh4cswXWdptlBbpnaN7tczZ15vs3_IvgP0c6Vrg1NO1xZkcOKEWOrL-oNsFP8I346_7pVF9NJTzmKHHdiT8r6buaxsKoKdepRRxAqEjV0LUvGWjK9s1xSO7peSIT8uUfdyhQPsQkn2o5UUxpkmIQabfmwscSnagNNtvFNF2tyvBp4BySpQ9i2Ks2pFQOUCCfBR0aDeDZVt3pqFCH9TocLSNwzq2L66PW-OP"
          alt="Analytics dashboard for merchant loyalty performance insights"
        />
        </div>
      </div>
    </ScrollSection>
  );
}

