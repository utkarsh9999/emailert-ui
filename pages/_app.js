import Head from "next/head";
import Script from "next/script";
import { useRouter } from "next/router";
import "../src/index.css";
import "../src/App.css";
import "../src/components/subcomponents/css/Sidebar.css";
import "rsuite/Table/styles/index.css";
import { Navbar } from "../src/components/subcomponents/Navbar";
import { Sidebar } from "../src/components/subcomponents/Sidebar";

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const withShell = router.pathname !== "/";

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css"
          rel="stylesheet"
          integrity="sha384-LN+7fdVzj6u52u30Kp6M/trliBMCMKTyK833zpbD+pXdCLuTusPj697FH4R/5mcr"
          crossOrigin="anonymous"
        />
        <link href="https://fonts.cdnfonts.com/css/satoshi" rel="stylesheet" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css"
        />
        <title>Emailert</title>
      </Head>
      <style jsx global>{`
        body {
          font-family: Satoshi !important;
          font-size: 12px !important;
        }
      `}</style>
      <Script
        src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js"
        integrity="sha384-I7E8VVD/ismYTF4hNIPjVp/Zjvgyol6VFvRkX/vR+Vc4jQkC+hVqc2pM8ODewa9r"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      <Script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.min.js"
        integrity="sha384-7qAoOXltbVP82dhxHAUje59V5r2YsVfBafyUDxEdApLPmcdhBPg1DKg1ERo0BZlK"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      {withShell ? (
        <>
          <Navbar />
          <Sidebar />
          <Component {...pageProps} />
        </>
      ) : (
        <Component {...pageProps} />
      )}
    </>
  );
}
