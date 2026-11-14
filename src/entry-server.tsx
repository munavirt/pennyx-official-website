/**
 * Server entry used only at build time by scripts/prerender.mjs.
 * Renders a route to static HTML; React waits for every lazy page before resolving.
 */
import { StrictMode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export {
  PAGES,
  NOT_FOUND_META,
  REDIRECTS,
  headHtml,
  canonical,
} from "@/app/seo";
export { SITE_URL } from "@/lib/config";

export async function render(url: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  let html = "";
  for await (const chunk of prelude) html += chunk.toString();
  return html;
}
