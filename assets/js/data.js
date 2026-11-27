'use strict';
// One request per JSON file per page view; several homepage scripts read the same snapshot and must not mutate it.
window.RWData = (() => {
  const cache = {};
  return url => cache[url] || (cache[url] = fetch(url, {cache: 'no-cache'}).then(r => {
    if (!r.ok) throw Error(`${url}: ${r.status}`);
    return r.json();
  }));
})();
