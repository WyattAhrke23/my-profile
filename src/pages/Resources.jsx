import PageBanner from '../components/PageBanner.jsx';

export default function Resources() {
  return (
    <section>
      <PageBanner
        title="Resources & Credits"
        text="Everything I used to build this site."
      />

      <h2>Tools and libraries</h2>
      <ul>
        <li><a href="https://react.dev">React documentation</a></li>
        <li><a href="https://vite.dev">Vite</a></li>
        <li><a href="https://reactrouter.com">React Router</a></li>
        <li><a href="https://developer.mozilla.org">MDN Web Docs</a> (CSS Grid, Flexbox, accessibility)</li>
        <li><a href="https://pages.github.com">GitHub Pages</a> and <a href="https://www.npmjs.com/package/gh-pages">gh-pages</a> (hosting and deployment)</li>
        <li><a href="https://validator.w3.org">W3C Markup Validator</a> and <a href="https://jigsaw.w3.org/css-validator/">W3C CSS Validator</a> (code checking)</li>
        <li><a href="https://github.com/WyattAhrke23/my-profile">Source code on GitHub</a></li>
      </ul>

      <h2>Design</h2>
      <ul>
        <li>
          <a href="https://colorhunt.co/palette/253c6d30497d455b8af2842f">Color Hunt palette 1</a> and{' '}
          <a href="https://colorhunt.co/palette/0107360d1c4222396ffcf1d0">palette 2</a> (site colors)
        </li>
        <li>
          Archivo, Archivo Black, and Space Mono fonts via{' '}
          <a href="https://fonts.google.com">Google Fonts</a>
        </li>
        <li>Layout inspiration: WASM Arcade (game detail and category pages). No code or images were copied.</li>
      </ul>

      <h2>Images</h2>
      <ul>
        <li>Profile and gallery photos: taken by me.</li>
        <li>Other images: Took inspiration from various sources.</li>
      </ul>

      <h2>Personal research (features beyond class)</h2>
      <ul>
        <li>Dark mode using CSS variables and a <code>data-theme</code> attribute.</li>
        <li>Keyboard-accessible lightbox using <code>keydown</code> events.</li>
        <li>Live character counter and form validation.</li>
        <li>Lazy-loaded images using the <code>loading="lazy"</code> attribute.</li>
        <li>
          Retro arcade (neo-brutalist) styling with hard shadows, a CSS dot-grid pattern,
          and a pixel-art SVG logo generated from an array in React.
        </li>
      </ul>

      <h2>AI assistance</h2>
      <p>
        I used Claude to help generate and explain code:{' '}
        <a href="https://claude.ai/share/3e7874b9-65bc-46cf-9e32-89eceb3b4906">AI query and response</a>.
      </p>
    </section>
  );
}