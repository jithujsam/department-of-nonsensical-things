import { ArrowRight } from 'lucide-react';
import { ENVELOPE_CATEGORIES } from '../data/departmentData';

export function CorrespondencePage() {
  return (
    <section className="section" style={{ borderBottom: 'none' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <span className="tag tag-marigold">Inside the Envelope</span>
            <h1 className="section-title" style={{ marginTop: 10 }}>
              What you get every month
            </h1>
            <p className="section-sub">
              Five tactile categories packed into a single kraft envelope — delivered across India
              between the 1st and 7th of every month.
            </p>
          </div>
          <a href="/#subscribe" className="btn btn-primary">
            JOIN THE MAIL CLUB <ArrowRight size={17} />
          </a>
        </div>

        <div className="category-grid">
          {ENVELOPE_CATEGORIES.map((cat) => (
            <article key={cat.key} className={`category-card ${cat.tint}`}>
              <img src={cat.image} alt={cat.title} className="category-img" />
              <div className="category-body">
                <span className="category-label">{cat.label}</span>
                <h2 className="category-title">{cat.title}</h2>
                <p className="category-desc">{cat.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
