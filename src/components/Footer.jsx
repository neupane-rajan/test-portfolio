import { siteData } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <span>
          {siteData.name} — {siteData.year}
        </span>
        <span>{siteData.location}</span>
      </div>
    </footer>
  );
}
