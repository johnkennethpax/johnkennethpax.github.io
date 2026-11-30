import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import { ProjectPage } from './ProjectPage';

const container = document.getElementById('root')!;
const slug = document.body.dataset.project ?? '';
const app = (
  <StrictMode>
    <ProjectPage slug={slug} />
  </StrictMode>
);
// Production HTML is pre-rendered (scripts/prerender.mjs); the dev server serves an empty root.
if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
