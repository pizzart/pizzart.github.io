import { minify } from 'html-minifier-terser';
import { type Handle } from '@sveltejs/kit/hooks';

const minifyOpts = {
  collapseBooleanAttributes: true,
  collapseWhitespace: true,
  conservativeCollapse: true,
  decodeEntities: true,
  // html5: true,
  ignoreCustomComments: [/^#/],
  // minifyCSS: false,
  // minifyJS: false,
  removeAttributeQuotes: true,
  removeComments: false,
  removeOptionalTags: true,
  // removeRedundantAttributes: true,
  // removeScriptTypeAttributes: true,
  // removeStyleLinkTypeAttributes: true,
  sortAttributes: true,
  sortClassName: true,
};

export const handle: Handle = async ({ event, resolve }) => {
  return resolve(event, {
    transformPageChunk: ({ html }) => {
      return minify(html, minifyOpts);
    },
  });
};
