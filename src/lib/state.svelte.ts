import { browser } from "$app/env";

class MediaQueryPreference {
  #value;
  #id;

  constructor(id: string, query: string) {
    let queryResult = $state(false);
    if (browser) {
      let matchQuery = window.matchMedia(query)
      queryResult = matchQuery.matches;
      matchQuery.addEventListener('change', event => {
        queryResult = event.matches;
      });
    }

    this.#id = id;
    this.#value = $derived.by(() => {
      let override = browser && localStorage.getItem(id);
      return override !== null ? override == "true" : queryResult;
    });
  }

  get value() {
    return this.#value;
  }

  set value(value) {
    browser && localStorage.setItem(this.#id, value.toString())
    this.#value = value;
  }
}

export const darkMode = new MediaQueryPreference("darkMode", "(prefers-color-scheme: dark)")
export const animations = new MediaQueryPreference("animations", "(prefers-reduced-motion: no-preference)")
