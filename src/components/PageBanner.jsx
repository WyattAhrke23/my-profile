export default function PageBanner({ title, text, count, countLabel }) {
  return (
    <header className="banner">
      <div>
        <h1 className="banner-title">{title}</h1>
        {text && <p className="banner-text">{text}</p>}
      </div>
      {count !== undefined && (
        <p className="banner-count">
          <span className="banner-num">{count}</span>
          <span className="label">{countLabel}</span>
        </p>
      )}
    </header>
  );
}