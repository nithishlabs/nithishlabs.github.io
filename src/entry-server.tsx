import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { AppRoutes } from './App';
import { ALL_ROUTES, buildHeadTags, getRouteMeta } from './data/seo';

export { ALL_ROUTES };

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  );
  const meta = getRouteMeta(url);
  const head = buildHeadTags(meta);
  return { html, head };
}
