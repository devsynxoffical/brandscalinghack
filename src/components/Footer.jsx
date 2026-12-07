import React, { useState } from 'react';
import { BRAND } from '../data/brandFacts';
import InteractiveDotMatrixFooter from './InteractiveDotMatrixFooter';
import BrandLogo from './BrandLogo';
import PreferredSourceButton from './PreferredSourceButton';
import { openLeadForm } from './LeadForm';
import { CONTENT_INDEX } from '../data/contentIndex';

// "Cities we serve" row, built from the live location pages (city page plan, 25 Nov 2026)
const CITY_LINKS = CONTENT_INDEX.filter((p) => p.kind === 'location').map((p) => ({
  href: p.path,
  label: p.path.split('/').pop().split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
}));

export default function Footer({ onNavigate, onOpenBooking }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setStatus('Thanks for subscribing!');
      setTimeout(() => {
        setEmail('');
        setStatus(null);
      }, 4000);
    }
  };

  return (
    <footer className="st-footer">
      <div className="st-footer-card">
        <div className="st-footer-container">
          {/* Top 4 Navigation & Info Groups */}
          <div className="st-footer-groups">
            {/* Meta & Brand Logo */}
            <div className="st-footer-group st-footer-group-meta">
              <div style={{ marginBottom: '18px', cursor: 'pointer' }} onClick={() => onNavigate && onNavigate('home')}>
                <BrandLogo size="default" showSubtext={true} />
              </div>
              <p className="st-footer-heading">
                © {new Date().getFullYear()} {BRAND.legalName}. All rights reserved.
              </p>
              <p className="st-footer-address">
                {BRAND.address.streetLine1}<br />
                {BRAND.address.streetLine2}<br />
                {BRAND.address.locality}, {BRAND.address.region} {BRAND.address.postalCode}
              </p>
              <p className="st-footer-address" style={{ marginTop: '10px' }}>
                <a href={`mailto:${BRAND.email}`} style={{ color: 'inherit' }}>{BRAND.email}</a>
              </p>
              <button type="button" className="lf-btn lf-btn-primary" style={{ marginTop: '14px' }} onClick={() => openLeadForm('footer')}>Send us your details</button>
              <div style={{ marginTop: '16px' }}>
                <PreferredSourceButton placement="footer" />
              </div>
            </div>

            {/* Site */}
            <div className="st-footer-group">
              <h3 className="st-footer-heading">Site</h3>
              <a className="st-footer-link" href="/" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('home'); }}>Home</a>
              <a className="st-footer-link" href="/case-studies" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('case-studies'); }}>Case Studies</a>
              <a className="st-footer-link" href="/growth" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('growth'); }}>Growth Engine</a>
              <a className="st-footer-link" href="/shopify-agency" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('shopify-agency'); }}>Shopify Agency</a>
              <a className="st-footer-link" href="/services" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('services'); }}>All Services</a>
              <a className="st-footer-link" href="/meta-ads-agency" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('meta-ads-agency'); }}>Meta Ads Agency</a>
              <a className="st-footer-link" href="/tiktok-ads-agency" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('tiktok-ads-agency'); }}>TikTok Ads Agency</a>
              <a className="st-footer-link" href="/viral-creatives" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('viral-creatives'); }}>Viral Creatives</a>
              <a className="st-footer-link" href="/roas-calculator" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('roas-calculator'); }}>ROAS Calculator</a>
              <a className="st-footer-link" href="/about" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('about'); }}>About Us</a>
              <a className="st-footer-link st-footer-link-accent" href="/book" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('book'); }}>Book a Call</a>
              <a className="st-footer-link" href="/contact" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('contact'); }}>Contact</a>
            </div>

            {/* Guides & Playbooks */}
            <div className="st-footer-group">
              <h3 className="st-footer-heading">Guides</h3>
              <a className="st-footer-link" href="/blog/meta-ads-library" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('blog-meta-ads-library'); }}>Meta Ads Library Guide</a>
              <a className="st-footer-link" href="/blog/facebook-ads-for-shopify" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('blog-facebook-ads-for-shopify'); }}>Facebook Ads for Shopify</a>
              <a className="st-footer-link" href="/blog/scale-ugc-production" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('blog-scale-ugc-production'); }}>Scale UGC Production</a>
              <a className="st-footer-link" href="/blog/dtc-affiliate-program" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('blog-dtc-affiliate-program'); }}>DTC Affiliate Programs</a>
              <a className="st-footer-link" href="/blog/meta-andromeda" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('blog-meta-andromeda'); }}>Meta Andromeda Explained</a>
              <a className="st-footer-link" href="/blog/performance-marketing-agency" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('blog-performance-marketing-agency'); }}>Performance Marketing</a>
              <a className="st-footer-link" href="/blog/what-is-roas" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('blog-what-is-roas'); }}>What Is ROAS?</a>
              <a className="st-footer-link" href="/blog/bfcm-meta-ads-playbook" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('blog-bfcm-meta-ads-playbook'); }}>BFCM Meta Playbook</a>
              <a className="st-footer-link" href="/blog" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('blog'); }}>All Scaling Playbooks</a>
            </div>

            {/* Resources: hubs that link to every service, industry, tool and glossary page */}
            <div className="st-footer-group">
              <h3 className="st-footer-heading">Resources</h3>
              {[
                ['/for', 'for', 'Industries We Scale'],
                ['/tools', 'tools', 'Free Ecommerce Calculators'],
                ['/glossary', 'glossary', 'Ecommerce Glossary'],
                ['/benchmarks', 'benchmarks', 'ROAS Benchmarks'],
                ['/locations', 'locations', 'Locations We Serve'],
                ['/meta-ads-audit', 'meta-ads-audit', 'Meta Ads Audit'],
                ['/roas-improvement-agency', 'roas-improvement-agency', 'ROAS Improvement'],
                ['/shopify-marketing-agency', 'shopify-marketing-agency', 'Shopify Marketing Agency'],
                ['/ecommerce-advertising', 'ecommerce-advertising', 'Ecommerce Advertising'],
                ['/ecommerce-email-marketing', 'ecommerce-email-marketing', 'Ecommerce Email Marketing'],
                ['/tiktok-shop-agency', 'tiktok-shop-agency', 'TikTok Shop Agency'],
                ['/cro-agency', 'cro-agency', 'Ecommerce CRO Agency'],
                ['/klaviyo-email-sms-agency', 'klaviyo-email-sms-agency', 'Klaviyo Email & SMS'],
                ['/compare/agency-vs-in-house-media-buyer', 'compare/agency-vs-in-house-media-buyer', 'Agency vs In-House']
              ].map(([href, id, label]) => (
                <a key={href} className="st-footer-link" href={href} onClick={(e) => { e.preventDefault(); onNavigate && onNavigate(id); }}>{label}</a>
              ))}
            </div>

            {/* Find Us */}
            <div className="st-footer-group">
              <h3 className="st-footer-heading">Find Us</h3>
              <a className="st-footer-link" href="https://www.instagram.com/brandscalinghacks/" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a className="st-footer-link" href="https://www.facebook.com/brandscalinghacks/" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a className="st-footer-link" href="https://www.linkedin.com/company/brandscalinghacks" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="st-footer-link" href="https://www.youtube.com/@brandscalinghacks" target="_blank" rel="noopener noreferrer">YouTube</a>
              <a className="st-footer-link st-footer-link-accent" href="https://www.facebook.com/groups/brandscalinghacks" target="_blank" rel="noopener noreferrer">Join Our Ecom Inner Circle</a>
            </div>

            {/* Newsletter */}
            <div className="st-footer-group st-footer-group-newsletter">
              <h3 className="st-footer-heading">Newsletter</h3>
              <div className="st-footer-form">
                <form onSubmit={handleSubscribe} className="st-newsletter-form">
                  <div className="st-newsletter-row">
                    <input
                      className="st-newsletter-input"
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <button className="st-newsletter-submit" type="submit">
                      Subscribe
                    </button>
                  </div>
                  {status && <p className="st-newsletter-status">{status}</p>}
                </form>
                <p className="st-footer-form-note">
                  By signing up, you agree to our <a href="/privacy-policy" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('privacy-policy'); }} style={{ color: 'inherit', textDecoration: 'underline' }}>Privacy Policy</a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Center Giant Interactive Dot Matrix Wordmark */}
        <InteractiveDotMatrixFooter />

        {/* Bottom Policy Row */}
        <div className="st-footer-container">
          <p className="st-footer-cities">
            <span>Cities we serve:</span>{' '}
            {CITY_LINKS.map((c, i) => (
              <React.Fragment key={c.href}>
                {i > 0 && ' · '}
                <a href={c.href} onClick={(e) => { e.preventDefault(); onNavigate && onNavigate(c.href.slice(1)); }}>{c.label}</a>
              </React.Fragment>
            ))}
          </p>
          <div className="st-footer-policy">
            <a className="st-footer-link st-footer-link-small" href="/privacy-policy" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('privacy-policy'); }}>
              Privacy Policy
            </a>
            <a className="st-footer-link st-footer-link-small" href="/terms" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('terms'); }}>
              Terms of Service
            </a>
            <p className="st-footer-copyright">
              © {new Date().getFullYear()} {BRAND.legalName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
