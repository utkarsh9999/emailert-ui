import Head from "next/head";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import "../src/index.css";
import "../src/App.css";
import "../src/components/subcomponents/css/Sidebar.css";
import "rsuite/Table/styles/index.css";
import { Navbar } from "../src/components/subcomponents/Navbar";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const [isPageLoading, setIsPageLoading] = useState(false);
  const loadStartRef = useRef(0);
  const hideTimerRef = useRef(null);
  const navTokenRef = useRef(0);
  const withShell = router.pathname !== "/";

  useEffect(() => {
    const clearHideTimer = () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };

    const handleStart = () => {
      navTokenRef.current += 1;
      clearHideTimer();
      loadStartRef.current = Date.now();
      setIsPageLoading(true);
    };

    const handleEnd = () => {
      const tokenAtEnd = navTokenRef.current;
      const elapsed = Date.now() - loadStartRef.current;
      const remaining = Math.max(0, 1000 - elapsed);

      clearHideTimer();
      hideTimerRef.current = setTimeout(() => {
        if (tokenAtEnd === navTokenRef.current) {
          setIsPageLoading(false);
        }
      }, remaining);
    };

    router.events.on("routeChangeStart", handleStart);
    router.events.on("routeChangeComplete", handleEnd);
    router.events.on("routeChangeError", handleEnd);

    return () => {
      clearHideTimer();
      router.events.off("routeChangeStart", handleStart);
      router.events.off("routeChangeComplete", handleEnd);
      router.events.off("routeChangeError", handleEnd);
    };
  }, [router.events]);

  return (
    <>
      <style jsx global>{`
        html,
        body,
        #__next {
          height: 100%;
        }
        body {
          font-family: Satoshi !important;
          font-size: 14px !important;
          overflow: hidden;
        }
        .page-loader-overlay {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgb(255, 255, 255);
          z-index: 1020;
          backdrop-filter: blur(1px);
        }
      `}</style>
      {withShell ? (
        <>
          <Navbar />
          <Component {...pageProps} />
        </>
      ) : (
        <Component {...pageProps} />
      )}
      {isPageLoading && (
        <div
          className="page-loader-overlay"
          style={{ top: withShell ? "56px" : "0" }}
          role="status"
          aria-live="polite"
          aria-label="Loading page"
        >
          <div className="spinner-border text-primary" style={{ width: "2.5rem", height: "2.5rem" }} />
        </div>
      )}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
}
