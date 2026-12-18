import process from 'node:process';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import path from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      '@lib': path.resolve('./src/lib/')
    }
  },
  plugins: [
    sveltekit({
      preprocess: vitePreprocess(),
      compilerOptions: {
        // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes('node_modules') ? undefined : true
      },
      adapter: adapter({
        fallback: '404.html',
        pages: 'build',
        assets: 'build',
        precompress: true,
      }),
      paths: {
        base: process.argv.includes('dev') ? '' : "/pizzart.github.io"
      },
    })
  ]
});
