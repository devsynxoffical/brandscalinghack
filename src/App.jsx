import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ogImageFor } from './data/ogImages';
import { contentIndexByPath as contentPageByPath } from './data/contentIndex';
import { BLOG_META, CASE_META, NICHE_META } from './data/routeMeta';
import WhatsAppButton from './components/WhatsAppButton';
import LeadFormModal, { LeadFormFloat } from './components/LeadForm';
import RelatedLinksBlock from './components/RelatedLinksBlock';

// Every page loads on demand, so a visitor only downloads the code and data for the page
// they open (the home page's 3D, animation and video sections stay off blog and service pages).
const HomePage = lazy(() => import('./pages/HomePage'));
const loadCaseStudiesPage = () => import('./pages/CaseStudiesPage');
const loadCaseStudyDetailPage = () => import('./pages/CaseStudyDetailPage');
const CaseStudiesPage = lazy(loadCaseStudiesPage);
const CaseStudyDetailPage = lazy(loadCaseStudyDetailPage);
const ViralCreativesPage = lazy(() => import('./pages/ViralCreativesPage'));
const GrowthPage = lazy(() => import('./pages/GrowthPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const RoasCalculatorPage = lazy(() => import('./pages/RoasCalculatorPage'));
const CaseNichePage = lazy(() => import('./pages/CaseNichePage'));
const ContentPage = lazy(() => import('./pages/ContentPage'));
const ShopifyAgencyPage = lazy(() => import('./pages/ShopifyAgencyPage'));
const MetaAdsAgencyPage = lazy(() => import('./pages/MetaAdsAgencyPage'));
const TikTokAdsAgencyPage = lazy(() => import('./pages/TikTokAdsAgencyPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const BlogIndexPage = lazy(() => import('./pages/BlogIndexPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const BookPage = lazy(() => import('./pages/BookPage'));
// Below-the-fold and on-demand pieces
const VideoModal = lazy(() => import('./components/VideoModal'));
const InstagramModal = lazy(() => import('./components/InstagramModal'));
const GlassWindowMarquee = lazy(() => import('./components/GlassWindowMarquee'));
const RelatedGuides = lazy(() => import('./components/RelatedGuides'));
const ServiceUpgrade = lazy(() => import('./components/ServiceUpgrade'));

import { SERVICE_GUIDES } from './data/internalLinks';

// Original service pages that carry the extra quick answer / sections / FAQs block
const UPGRADED_PAGES = new Set(['home', 'services', 'meta-ads-agency', 'tiktok-ads-agency', 'shopify-agency', 'growth', 'viral-creatives', 'roas-calculator']);

// Shown while a page's code loads: the same branded spinner as the first-load screen, never a blank page
const PageFallback = () => (
  <div style={{ minHeight: '100vh', background: '#07090e', display: 'flex', alignItems: 'center', justifyContent: 'center' }} role="status" aria-label="Loading">
    <div style={{ position: 'relative', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, border: '2.5px solid rgba(255, 87, 34, 0.15)', borderTopColor: '#ff5722', borderRadius: '50%', animation: 'bshSpin 0.85s linear infinite' }} />
      <img src="/brandscaling-logo.svg" alt="" width="30" height="30" style={{ objectFit: 'contain' }} />
      <style>{'@keyframes bshSpin { to { transform: rotate(360deg); } }'}</style>
    </div>
  </div>
);

/** App page id for a URL path (used for the first render and for back/forward navigation). */
function pageFromPath(pathname) {
  const rawPath = String(pathname || '').replace(/\/$/, '');
  if (!rawPath || rawPath === '') {
    return 'home';
  } else if (rawPath === '/case-studies' || rawPath === '/cases' || rawPath === '/cases/studies' || rawPath === '/case') {
    return 'case-studies';
  } else if (rawPath.startsWith('/case-studies/')) {
    const nicheSlug = rawPath.replace('/case-studies/', '');
    return NICHE_META[nicheSlug] ? `case-niche-${nicheSlug}` : '404';
  } else if (rawPath.startsWith('/cases/')) {
    const caseId = rawPath.replace('/cases/', '');
    if (caseId && caseId !== 'studies') {
      return `case-${caseId}`;
    } else {
      return 'case-studies';
    }
  } else if (rawPath.startsWith('/case/')) {
    const caseId = rawPath.replace('/case/', '');
    if (caseId) {
      return `case-${caseId}`;
    } else {
      return 'case-studies';
    }
  } else if (rawPath === '/viral-creatives') {
    return 'viral-creatives';
  } else if (rawPath === '/growth') {
    return 'growth';
  } else if (rawPath === '/shopify-agency') {
    return 'shopify-agency';
  } else if (rawPath === '/meta-ads-agency' || rawPath === '/facebook-ads-agency') {
    return 'meta-ads-agency';
  } else if (rawPath === '/tiktok-ads-agency') {
    return 'tiktok-ads-agency';
  } else if (rawPath === '/services') {
    return 'services';
  } else if (rawPath === '/book' || rawPath === '/book-a-call' || rawPath === '/booking') {
    return 'book';
  } else if (rawPath === '/contact' || rawPath === '/contact-us') {
    return 'contact';
  } else if (rawPath === '/about') {
    return 'about';
  } else if (rawPath === '/roas-calculator' || rawPath === '/viral-products') {
    return 'roas-calculator';
  } else if (rawPath === '/blog') {
    return 'blog';
  } else if (rawPath.startsWith('/blog/')) {
    const postSlug = rawPath.replace('/blog/', '');
    // Unknown slugs must render the 404 page, not a fallback post (avoids duplicate content)
    return BLOG_META[postSlug] ? `blog-${postSlug}` : '404';
  } else if (rawPath === '/privacy-policy') {
    return 'privacy-policy';
  } else if (rawPath === '/terms') {
    return 'terms';
  } else if (contentPageByPath(rawPath)) {
    // Data-driven pages (services, industries, tools, glossary, comparisons, benchmarks)
    return rawPath.slice(1);
  }
  return '404';
}

function App() {
  // Resolve the page from the URL before the first render, so a deep link never renders
  // (or downloads) the home page first and never flashes the home title/canonical
  const [activePage, setActivePage] = useState(() => pageFromPath(typeof window !== 'undefined' ? window.location.pathname : '/'));
  const [activeVideo, setActiveVideo] = useState(null);
  const [activeInstagramReel, setActiveInstagramReel] = useState(null);
  const hasTrackedFirstPageView = useRef(false);

  // Initialize route from current window path on load and handle popstate
  useEffect(() => {
    const handleLocationChange = () => setActivePage(pageFromPath(window.location.pathname));
    handleLocationChange();
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Pages that link to case studies download the case page code in the background once the browser
  // is idle, so opening a case does not wait on a fresh download (and a case page preloads the hub).
  useEffect(() => {
    const linksToCases = activePage === 'home' || activePage === 'case-studies' || activePage.startsWith('case-niche-');
    const isCase = activePage.startsWith('case-') && !linksToCases;
    if (!linksToCases && !isCase) return undefined;
    const load = () => (isCase ? loadCaseStudiesPage() : loadCaseStudyDetailPage()).catch(() => {});
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 2500));
    const cancel = window.cancelIdleCallback || clearTimeout;
    let id;
    const start = () => { id = idle(load, { timeout: 4000 }); };
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });
    return () => { window.removeEventListener('load', start); if (id) cancel(id); };
  }, [activePage]);

  // Dynamic SEO metadata & title updater for client-side navigation
  useEffect(() => {
    const updateMeta = (name, content, isProperty = false) => {
      const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (isProperty) el.setAttribute('property', name);
        else el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const updateCanonical = (url) => {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', url);
    };

    const baseUrl = 'https://www.brandscalinghacks.com';
    let title = 'Performance Marketing Agency for DTC Ecommerce Brands | Brand Scaling';
    let description = 'Performance marketing agency for DTC ecommerce brands doing $20K to $2M+ a month. $50M+ in Meta spend managed, 150+ verified case studies, one team.';
    let pagePath = '/';

    let noindex = activePage === '404';
    const contentPage = contentPageByPath(`/${activePage}`);
    if (contentPage) {
      title = contentPage.titleTag;
      description = contentPage.metaDescription;
      pagePath = contentPage.path;
    } else if (activePage.startsWith('case-niche-')) {
      const nicheSlug = activePage.replace('case-niche-', '');
      const niche = NICHE_META[nicheSlug];
      title = niche ? niche[0] : 'Ecommerce Case Studies | Brand Scaling';
      description = niche ? niche[1] : '';
      pagePath = niche ? `/case-studies/${nicheSlug}` : '/case-studies';
    } else if (activePage.startsWith('case-') && activePage !== 'case-studies') {
      const caseId = activePage.replace('case-', '');
      const study = CASE_META[caseId];
      if (study) {
        title = study[0];
        description = study[1];
        if (study[3]) noindex = true;
      } else {
        title = `eCommerce Case Study #${caseId} | Brand Scaling`;
        description = 'Direct-response case study breakdown showing verified ROAS and scalable revenue results.';
      }
      // Canonical always points at the descriptive slug, even when an old shortcode URL was opened
      pagePath = study ? study[2] : `/cases/${caseId}`;
    } else if (activePage.startsWith('blog-') && activePage !== 'blog') {
      const postSlug = activePage.replace('blog-', '');
      const post = BLOG_META[postSlug];
      if (post) {
        title = post[0];
        description = post[1];
      } else {
        title = 'Ecommerce Growth Playbook | Brand Scaling';
        description = 'Actionable performance marketing and creative strategy playbook for DTC brands.';
      }
      pagePath = `/blog/${postSlug}`;
    } else {
      switch (activePage) {
        case 'case-studies':
          title = 'Ecommerce Case Studies: Meta Ads Results | Brand Scaling';
          description = 'Browse 150+ verified DTC case studies, live dashboard screen recordings, and ad account breakdowns showing 7-figure revenue scale and 3-6x ROAS.';
          pagePath = '/case-studies';
          break;
        case 'viral-creatives':
          title = 'Video Ad Creative Scaling & Testing | Brand Scaling';
          description = 'Video ad creative scaling for DTC brands: a hook and angle testing matrix and weekly tests, so CPA holds as Meta and TikTok spend grows.';
          pagePath = '/viral-creatives';
          break;
        case 'growth':
          title = 'Ecommerce Growth Agency for Scaling Brands | Brand Scaling';
          description = 'Ecommerce growth agency with $50M+ in ad spend managed across 150+ verified case studies. One engine for ads, creative, CRO and scale.';
          pagePath = '/growth';
          break;
        case 'shopify-agency':
          title = 'DTC Shopify Agency: Builds, Redesigns & CRO | Brand Scaling';
          description = 'DTC Shopify agency: store builds, redesigns and Shopify CRO for paid traffic, sub-1s mobile pages, bundles and upsells. Book a store audit.';
          pagePath = '/shopify-agency';
          break;
        case 'meta-ads-agency':
          title = 'Meta Ads Agency for Ecommerce Brands | Brand Scaling';
          description = 'Meta ads agency for DTC ecommerce: $50M+ Facebook and Instagram ad spend managed, creative testing, Advantage+ scaling and CAPI tracking. Book an audit.';
          pagePath = '/meta-ads-agency';
          break;
        case 'tiktok-ads-agency':
          title = 'TikTok Ads Agency for Ecommerce Brands | Brand Scaling';
          description = 'TikTok ads agency for DTC brands: native creator ads, Spark Ads and in-feed campaigns, run with the same creative engine as Meta. Book a TikTok ads audit.';
          pagePath = '/tiktok-ads-agency';
          break;
        case 'services':
          title = 'Ecommerce Marketing Agency: Meta, TikTok, CRO | Brand Scaling';
          description = 'Ecommerce marketing agency for DTC brands: Meta ads, TikTok ads, Shopify CRO, direct-response creative and retention, run as one growth system.';
          pagePath = '/services';
          break;
        case 'book':
          title = 'Book a Free Brand Growth Audit Call | Brand Scaling';
          description = 'Book a free 1-on-1 Brand Growth Audit with Gaurav Kapoor: we review your ad account, creative, store and unit economics and give you a 90-day plan.';
          pagePath = '/book';
          break;
        case 'contact':
          title = 'Contact Brand Scaling | Book a Brand Growth Audit';
          description = 'Contact Brand Scaling, a DTC ecommerce growth agency in New York: book a Brand Growth Audit with Gaurav Kapoor or message us on WhatsApp or Instagram.';
          pagePath = '/contact';
          break;
        case 'roas-calculator':
          title = 'ROAS Calculator for Ecommerce Brands | Brand Scaling';
          description = 'Free ROAS calculator for ecommerce: enter price, costs and cost per purchase to get ROAS, break-even ROAS and profit per order. Formula and worked example.';
          pagePath = '/roas-calculator';
          break;
        case 'blog':
          title = 'Ecommerce Scaling Playbooks & Research | Brand Scaling';
          description = 'Direct-response ad breakdowns, algorithmic updates, and unit-economic benchmarks from managing $50M+ in ad spend across 150+ Shopify brands.';
          pagePath = '/blog';
          break;
        case 'about':
          title = 'Gaurav Kapoor: Founder of Brand Scaling, DTC Growth Agency';
          description = 'Gaurav Kapoor founded Brand Scaling after 12+ years in ecommerce: $50M+ in Meta ad spend managed and 150+ DTC case studies. Meet the team in New York.';
          pagePath = '/about';
          break;
        case 'privacy-policy':
          title = 'Privacy Policy | Brand Scaling';
          description = 'How Brand Scaling Hacks LLC collects, uses, shares and protects personal data on brandscalinghacks.com, including analytics cookies, retention and contact.';
          pagePath = '/privacy-policy';
          break;
        case 'terms':
          title = 'Terms of Service | Brand Scaling';
          description = 'Terms of service for brandscalinghacks.com and Brand Scaling Hacks LLC engagements: services, intellectual property, earnings disclaimer and governing law.';
          pagePath = '/terms';
          break;
        case '404':
          title = 'Page Not Found (404) | Brand Scaling';
          description = 'The requested page was not found. Browse verified DTC case studies or calculate your break-even ROAS.';
          pagePath = '/404';
          break;
        default:
          title = 'Performance Marketing Agency for DTC Ecommerce Brands | Brand Scaling';
          description = 'Performance marketing agency for DTC ecommerce brands doing $20K to $2M+ a month. $50M+ in Meta spend managed, 150+ verified case studies, one team.';
          pagePath = '/';
          break;
      }
    }

    document.title = title;
    updateMeta('description', description);
    // Soft-404s must not be indexed; every real page keeps the default index,follow directive
    updateMeta('robots', noindex
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    updateMeta('og:title', title, true);
    updateMeta('og:description', description, true);
    updateMeta('og:url', `${baseUrl}${pagePath}`, true);
    updateMeta('twitter:title', title);
    updateMeta('twitter:description', description);
    updateCanonical(`${baseUrl}${pagePath}`);

    // Social image per page (case studies keep their own proof image)
    let og = ogImageFor(pagePath);
    if (activePage.startsWith('case-') && activePage !== 'case-studies') {
      const caseId = activePage.replace('case-', '');
      const study = CASE_META[caseId];
      if (study && study[4]) og = `${baseUrl}${study[4]}`;
    }
    updateMeta('og:image', og, true);
    updateMeta('og:image:secure_url', og, true);
    updateMeta('twitter:image', og);

    // The prerendered JSON-LD belongs to the first URL only; pages inject their own after mount
    const prerenderedSchema = document.getElementById('route-schema');
    if (prerenderedSchema) prerenderedSchema.remove();

    // Meta Pixel: the snippet in index.html fires PageView on first load; fire it again on SPA navigation
    if (hasTrackedFirstPageView.current) {
      if (typeof window.fbq === 'function') window.fbq('track', 'PageView');
    } else {
      hasTrackedFirstPageView.current = true;
    }
  }, [activePage]);

  const handleNavigate = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update browser history URL cleanly without full reload
    if (pageId.startsWith('case-niche-')) {
      window.history.pushState({}, '', `/case-studies/${pageId.replace('case-niche-', '')}`);
    } else if (pageId.startsWith('case-') && pageId !== 'case-studies') {
      const caseId = pageId.replace('case-', '');
      window.history.pushState({}, '', `/cases/${caseId}`);
    } else if (pageId.startsWith('blog-') && pageId !== 'blog') {
      const postSlug = pageId.replace('blog-', '');
      window.history.pushState({}, '', `/blog/${postSlug}`);
    } else if (pageId === 'case-studies') {
      window.history.pushState({}, '', '/case-studies');
    } else if (pageId === 'home') {
      window.history.pushState({}, '', '/');
    } else if (pageId === '404') {
      // Retain current URL on 404 display
    } else {
      window.history.pushState({}, '', `/${pageId}`);
    }
  };

  // Count every click on a WhatsApp or email link as a GA4 event, wherever the link sits on the site,
  // so leads that leave through those channels show up next to form leads
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || typeof window.gtag !== 'function') return;
      const href = a.getAttribute('href') || '';
      const method = /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href) ? 'whatsapp' : href.startsWith('mailto:') ? 'email' : '';
      if (!method) return;
      const params = { method, page_path: window.location.pathname, link_text: (a.textContent || '').trim().slice(0, 60) };
      window.gtag('event', `${method}_click`, params);
      // WhatsApp clicks already send generate_lead from the listener in index.html; sending it here too counted each one twice
      if (method === 'email') window.gtag('event', 'generate_lead', params);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Every "Book Audit" / "Book a call" button goes to the standalone booking page
  // Booking buttons (not links) open /book in the app; record them like a click on a /book link,
  // so GA4 counts every booking intent, not only the ones made through <a href="/book">
  const openBooking = () => {
    if (typeof window.gtag === 'function') {
      const params = { method: 'book_call', link_url: 'button', page_path: window.location.pathname };
      window.gtag('event', 'book_click', params);
      window.gtag('event', 'generate_lead', params);
    }
    handleNavigate('book');
  };

  const renderActivePage = () => {
    if (contentPageByPath(`/${activePage}`)) {
      return <ContentPage path={`/${activePage}`} onNavigate={handleNavigate} onOpenBooking={openBooking} />;
    }
    if (activePage.startsWith('case-niche-')) {
      return (
        <CaseNichePage
          nicheSlug={activePage.replace('case-niche-', '')}
          onNavigate={handleNavigate}
          onOpenBooking={openBooking}
        />
      );
    }
    if (activePage.startsWith('case-') && activePage !== 'case-studies') {
      const caseId = activePage.replace('case-', '');
      return (
        <CaseStudyDetailPage
          caseStudyId={caseId}
          onNavigate={handleNavigate}
          onOpenBooking={openBooking}
        />
      );
    }

    if (activePage.startsWith('blog-') && activePage !== 'blog') {
      const postSlug = activePage.replace('blog-', '');
      return (
        <BlogPostPage
          slug={postSlug}
          onNavigate={handleNavigate}
          onOpenBooking={openBooking}
        />
      );
    }

    switch (activePage) {
      case 'home':
        return (
          <HomePage
            onOpenBooking={openBooking}
            onNavigate={handleNavigate}
            onOpenVideo={(video) => setActiveVideo(video)}
            onOpenInstagramModal={(reel) => setActiveInstagramReel(reel)}
          />
        );
      case 'case-studies':
        return (
          <CaseStudiesPage
            onOpenBooking={openBooking}
            onNavigate={handleNavigate}
            onOpenVideo={(video) => setActiveVideo(video)}
            onOpenInstagramModal={(reel) => setActiveInstagramReel(reel)}
          />
        );
      case 'viral-creatives':
        return (
          <ViralCreativesPage
            onOpenBooking={openBooking}
            onOpenInstagramModal={(reel) => setActiveInstagramReel(reel)}
            onNavigate={handleNavigate}
          />
        );
      case 'growth':
        return <GrowthPage onOpenBooking={openBooking} onNavigate={handleNavigate} />;
      case 'shopify-agency':
        return (
          <ShopifyAgencyPage
            onNavigate={handleNavigate}
            onOpenBooking={openBooking}
          />
        );
      case 'tiktok-ads-agency':
        return <TikTokAdsAgencyPage onNavigate={handleNavigate} onOpenBooking={openBooking} />;
      case 'services':
        return <ServicesPage onNavigate={handleNavigate} onOpenBooking={openBooking} />;
      case 'book':
        return <BookPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} onOpenBooking={openBooking} />;
      case 'meta-ads-agency':
        return (
          <MetaAdsAgencyPage
            onNavigate={handleNavigate}
            onOpenBooking={openBooking}
          />
        );
      case 'blog':
        return (
          <BlogIndexPage
            onNavigate={handleNavigate}
            onOpenBooking={openBooking}
          />
        );
      case 'about':
        return (
          <AboutPage
            onOpenBooking={openBooking}
            onNavigate={handleNavigate}
            onOpenVideo={(video) => setActiveVideo(video)}
          />
        );
      case 'roas-calculator':
        return (
          <RoasCalculatorPage
            onOpenBooking={openBooking}
            onNavigate={handleNavigate}
            onOpenVideo={(video) => setActiveVideo(video)}
          />
        );
      case 'privacy-policy':
        return (
          <PrivacyPolicyPage
            onNavigate={handleNavigate}
            onOpenBooking={openBooking}
          />
        );
      case 'terms':
        return (
          <TermsPage
            onNavigate={handleNavigate}
            onOpenBooking={openBooking}
          />
        );
      case '404':
        return (
          <NotFoundPage
            onNavigate={handleNavigate}
            onOpenBooking={openBooking}
          />
        );
      default:
        return (
          <HomePage
            onOpenBooking={openBooking}
            onNavigate={handleNavigate}
            onOpenVideo={(video) => setActiveVideo(video)}
            onOpenInstagramModal={(reel) => setActiveInstagramReel(reel)}
          />
        );
    }
  };

  return (
    <div className="app-root">
      {/* Global Navigation Bar */}
      <Navbar
        activePage={activePage}
        setActivePage={handleNavigate}
        onOpenBooking={openBooking}
      />

      {/* Main Dynamic Page View */}
      {/* min-height keeps the footer out of the first screen while lazy page sections load (layout shift fix) */}
      <main style={{ minHeight: activePage === 'home' ? '150vh' : 'calc(100vh + 80px)' }}><Suspense fallback={<PageFallback />}>{renderActivePage()}</Suspense></main>

      {/* Quick answer, extra sections and FAQs for the original service pages */}
      {UPGRADED_PAGES.has(activePage) && (
        <Suspense fallback={null}><ServiceUpgrade key={activePage} page={activePage} onNavigate={handleNavigate} /></Suspense>
      )}

      {/* Contextual guide links under service and hub pages */}
      {SERVICE_GUIDES[activePage] && (
        <Suspense fallback={null}><RelatedGuides page={activePage} onNavigate={handleNavigate} /></Suspense>
      )}

      {/* Explore more: related pages by type, so every page links to its neighbours */}
      <RelatedLinksBlock page={activePage} onNavigate={handleNavigate} />

      {/* 3D Glass Window Marquee Showcase (Above Footer) */}
      <Suspense fallback={null}><GlassWindowMarquee /></Suspense>

      {/* Global Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={openBooking}
      />

      {/* Floating WhatsApp chat (opening message depends on the current page) */}
      <WhatsAppButton page={activePage} />
      {/* Lead form: floating button and modal (emails info@) */}
      <LeadFormFloat page={activePage} />
      <LeadFormModal />


      {/* Masterclass Video Player Modal */}
      {activeVideo && (
        <Suspense fallback={null}><VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} /></Suspense>
      )}

      {/* Live Instagram Proof & Lightbox Modal */}
      {activeInstagramReel && (
        <Suspense fallback={null}>
          <InstagramModal item={activeInstagramReel} onClose={() => setActiveInstagramReel(null)} onOpenBooking={openBooking} />
        </Suspense>
      )}
    </div>
  );
}

export default App;
