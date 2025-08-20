

export default function Card({ title, kpi, footer, children }) {
  return (
    <div className="card">
      {title && <h3>{title}</h3>}
      {kpi !== undefined && <div style={{ fontSize: 28, fontWeight: "bold" }}>{kpi}</div>}
      {children && <div>{children}</div>}
      {footer && <div style={{ marginTop: 8 }}>{footer}</div>}
    </div>
  );
}
