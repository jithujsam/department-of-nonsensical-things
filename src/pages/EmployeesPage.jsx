import { EMPLOYEES } from '../data/departmentData';

export function EmployeesPage() {
  return (
    <section className="section" style={{ borderBottom: 'none' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <span className="tag tag-marigold">The Team</span>
            <h1 className="section-title" style={{ marginTop: 10 }}>
              Meet the 4 employees
            </h1>
            <p className="section-sub">
              Every monthly envelope carries one small contribution from each of these four
              desk-bound characters.
            </p>
          </div>
        </div>

        <div className="grid-2">
          {EMPLOYEES.map((emp) => (
            <article key={emp.id} className="emp-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="emp-avatar" style={{ background: emp.color }}>
                  {emp.initials}
                </div>
                <div>
                  <h2 style={{ fontSize: '1.35rem' }}>{emp.name}</h2>
                  <p className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>
                    {emp.role}
                  </p>
                </div>
              </div>
              <p style={{ fontSize: 15, color: 'var(--ink-soft)' }}>{emp.bio}</p>
              <p className="emp-quote">{emp.line}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
