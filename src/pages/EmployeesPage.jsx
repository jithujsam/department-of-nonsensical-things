import { EMPLOYEES } from '../data/departmentData';

export function EmployeesPage() {
  return (
    <section className="section" style={{ borderBottom: 'none' }}>
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Dossier 03 • Personnel Roll</span>
          <h1 className="section-title">The Employees</h1>
          <p className="section-lead">
            The department maintains a modest staff of five. None of them have updated their
            designations since 2004, and all of them take paperweight placement seriously.
          </p>
        </div>

        <div className="grid-2">
          {EMPLOYEES.map((emp) => (
            <article key={emp.id} className="employee-card">
              <div className="employee-top">
                <div className="employee-monogram">{emp.initials}</div>
                <div>
                  <h2 className="employee-name">{emp.name}</h2>
                  <p className="employee-role mono">{emp.role}</p>
                </div>
              </div>

              <div className="mono" style={{ fontSize: 11.5, color: 'var(--muted)' }}>
                {emp.division} • {emp.room}
              </div>

              <p style={{ fontSize: 14.5, color: 'var(--ink-soft)' }}>
                <strong>Temperament:</strong> {emp.temperament}
              </p>
              <p style={{ fontSize: 14.5, color: 'var(--ink-soft)' }}>
                <strong>Responsibility:</strong> {emp.responsibility}
              </p>
              <p className="employee-quote">“{emp.statement}”</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
