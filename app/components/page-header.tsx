export function PageHeader({
  eyebrow,
  title,
  introduction,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  introduction: string;
  dark?: boolean;
}) {
  return (
    <header className={`page-header ${dark ? "page-header-dark" : ""}`}>
      <div className="site-container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{introduction}</p>
      </div>
    </header>
  );
}
