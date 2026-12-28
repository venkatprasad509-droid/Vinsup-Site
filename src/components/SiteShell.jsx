"use client";
import { useContext } from "react";
import LoadingProvider, { LoadingContext } from "./LoadingContext";
import { HistorySync } from "../lib/router";
import "../lib/testimonialsCache";
import "../lib/placementsCache";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Loader from "./Loader";
import ScrollToTop from "./ScrollToTop";
import RouteSeo from "./RouteSeo";
import RouteTracking from "./RouteTracking";
import SocialExpand from "./SocialExpand";

function Shell({ children, guideMenu }) {
  const { loading } = useContext(LoadingContext);

  return (
    <div className="app-shell">
      {loading && <Loader />}
      <HistorySync />
      <ScrollToTop />
      <RouteSeo />
      <RouteTracking />
      <Navbar guideMenu={guideMenu} />
      <SocialExpand />
      <main className="page-wrapper">{children}</main>
      <Footer />
    </div>
  );
}

export default function SiteShell({ children, guideMenu }) {
  return (
    <LoadingProvider>
      <Shell guideMenu={guideMenu}>{children}</Shell>
    </LoadingProvider>
  );
}
