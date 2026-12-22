import { useState } from 'react';
import { ARCHIVE_RECORDS } from '../data/departmentData';

const CATEGORIES = ['All', 'Dispatch', 'Notice', 'Communication', 'Record'];

export function ArchivesPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openAnnotations, setOpenAnnotations] = useState({});

  const filtered =
    activeCategory === 'All'
      ? ARCHIVE_RECORDS
      : ARCHIVE_RECORDS.filter((r) => r.category === activeCategory);

  function toggleAnnotation(id) {
    setOpenAnnotations((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section className="section" style={{ borderBottom: 'none' }}>
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Dossier 04 • Historical Index</span>
          <h1 className="section-title">Departmental Archives</h1>
          <p className="section-lead">
            Selected records, previous dispatches, and internal circulars released for public
            curiosity. Upcoming editions remain sealed in Cabinet B.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter archive records">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid-2">
          {filtered.map((record) => {
            const isOpen = !!openAnnotations[record.id];
            return (
              <article key={record.id} className="doc-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <span className="mono doc-card-code">
                    {record.issue} • {record.date}
                  </span>
                  <span className="stamp">{record.status}</span>
                </div>
                <h2 className="doc-card-title">{record.title}</h2>
                <p className="doc-card-text">{record.excerpt}</p>

                <button
                  type="button"
                  className="text-btn"
                  onClick={() => toggleAnnotation(record.id)}
                  aria-expanded={isOpen}
                  style={{ alignSelf: 'flex-start' }}
                >
                  {isOpen ? 'Hide marginal note' : 'Reveal clerk’s marginal note'}
                </button>

                {isOpen && <div className="annotation-box">{record.annotation}</div>}

                <div className="doc-card-footer mono">
                  {record.id} • {record.division}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
