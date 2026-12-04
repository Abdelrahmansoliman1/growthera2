// Server-side entry used only at build time by scripts/prerender.mjs to turn
// the React app into static HTML, so search engines and link previews see the
// full page content without running JavaScript.
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export function render() {
  return renderToString(<App />);
}
