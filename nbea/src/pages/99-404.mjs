import { icons } from '../layout.mjs';
export default {
  path: '/404.html',
  title: 'Page not found',
  description: 'The page you were looking for could not be found.',
  render: () => `
<section class="section"><div class="narrow" style="text-align:center">
  <p class="eyebrow">Error 404</p>
  <h1>Page not found</h1>
  <p class="lead" style="margin-inline:auto">The page may have moved when we rebuilt our website.</p>
  <div class="btn-row" style="justify-content:center"><a class="btn btn-navy" href="/">Go to the home page</a><a class="btn btn-outline" href="/contact/">Contact us ${icons.arrow}</a></div>
</div></section>`,
};
