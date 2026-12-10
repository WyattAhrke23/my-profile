import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li><Link to="/">Home</Link></li>
          <li aria-current="page">Player profile</li>
        </ol>
      </nav>

      <div className="detail-grid">
        <figure className="boxart">
          <img
            src={`${import.meta.env.BASE_URL}img/profile.jpg`}
            alt="Portrait of Yisrael Castañares in a blue shirt and black vest"
            width="300"
            height="400"
          />
        </figure>

        <div>
          <p className="chip">Player 1 · BSIT · Asia Pacific College</p>
          <h1 className="title">Yisrael Wyatt<br/>Castañares</h1>
          <p className="desc">
            BSIT student at Asia Pacific College, interested in CyberSecurity.
            I'm currently finding ways to enhance my skills and break through this field.
          </p>

          <dl className="stats">
            <div><dt>Program</dt><dd>BSIT</dd></div>
            <div><dt>School</dt><dd>Asia Pacific College</dd></div>
            <div><dt>Focus</dt><dd>Cybersecurity</dd></div>
            <div><dt>Status</dt><dd>Still Studying</dd></div>
          </dl>

          <div className="cta-row">
            <Link className="btn" to="/gallery"><span aria-hidden="true">▶</span> View gallery</Link>
            <Link className="btn btn-dark" to="/about">About me</Link>
          </div>

          <p className="meta">
            Last updated December 2026. See the <Link to="/resources">credits</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}