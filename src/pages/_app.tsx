import type { AppType } from "next/app";
import { GeistSans } from "geist/font/sans";

import "~/styles/globals.css";

const MyApp: AppType = ({ Component, pageProps }) => {
  return (
    <main className={`${GeistSans.variable} font-sans`}>
      <Component {...pageProps} />
    </main>
  );
};

export default MyApp;
