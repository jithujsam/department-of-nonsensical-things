import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function AboutPage() {
  return (
    <section className="section" style={{ borderBottom: 'none' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <span className="tag tag-marigold">About Us</span>
            <h1 className="section-title" style={{ marginTop: 10 }}>
              A real mail club with a slightly absurd backstory.
            </h1>
            <p className="section-sub">
              First and foremost, we make a monthly physical envelope full of good reads, visual
              curiosities, puzzles, and postcards. The Department is simply the funny universe
              tying every issue together.
            </p>
          </div>
        </div>

        <div className="split-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="closer-item">
              <span className="closer-num">01</span>
              <div>
                <h2 style={{ fontSize: '1.25rem', marginBottom: 6 }}>Why physical mail?</h2>
                <p style={{ color: 'var(--ink-soft)', fontSize: 15 }}>
                  Your inbox is full of OTPs, newsletters, and notifications. Real mail makes you
                  slow down for ten minutes with something you can actually hold, scribble on, and
                  keep.
                </p>
              </div>
            </div>
            <div className="closer-item">
              <span className="closer-num">02</span>
              <div>
                <h2 style={{ fontSize: '1.25rem', marginBottom: 6 }}>Who runs the Department?</h2>
                <p style={{ color: 'var(--ink-soft)', fontSize: 15 }}>
                  Four fictional, slightly eccentric employees who treat weird little observations
                  like urgent national business. They give every envelope its voice and continuity.
                </p>
              </div>
            </div>
            <div className="closer-item">
              <span className="closer-num">03</span>
              <div>
                <h2 style={{ fontSize: '1.25rem', marginBottom: 6 }}>Built for curious people</h2>
                <p style={{ color: 'var(--ink-soft)', fontSize: 15 }}>
                  If you like indie zines, dry humour, tactile stationery, and small surprises that
                  don’t ask for a subscription app — you’ll fit right in.
                </p>
              </div>
            </div>
            <div style={{ paddingTop: 8 }}>
              <a href="/#subscribe" className="btn btn-primary">
                JOIN THE MAIL CLUB <ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div className="photo-frame">
            <img
              src="/images/archive-desk.jpg"
              alt="Inside the Department of Nonsensical Things desk and filing cabinets"
            />
            <div className="hero-product-caption">
              <span>THE FICTIONAL HQ</span>
              <span>REAL PHYSICAL MAIL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
