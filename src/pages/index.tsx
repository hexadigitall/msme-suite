import Head from "next/head";
import dynamic from "next/dynamic";

const Navbar = dynamic(() => import("~/components/Navbar"), { ssr: false });
const Hero = dynamic(() => import("~/components/Hero"), { ssr: false });
const Templates = dynamic(() => import("~/components/Templates"), { ssr: false });
const Features = dynamic(() => import("~/components/Features"), { ssr: false });
const Pricing = dynamic(() => import("~/components/Pricing"), { ssr: false });
const CTA = dynamic(() => import("~/components/CTA"), { ssr: false });
const Footer = dynamic(() => import("~/components/Footer"), { ssr: false });

export default function Home() {
  return (
    <>
      <Head>
        <title>MSME Suite - Beautiful Websites for Your Business</title>
        <meta name="description" content="Get a stunning, professional website for your business. Free setup, low monthly subscription. Customize, launch, and grow with MSME Suite." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />
      <Hero />
      <Templates />
      <Features />
      <Pricing />
      <CTA />
      <Footer />
    </>
  );
}
