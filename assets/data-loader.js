(() => {
  "use strict";
  const cache = new Map();
  window.SRDOffline = window.SRDOffline || {};
  window.loadSRD = function(name) {
    if (cache.has(name)) return cache.get(name);
    let promise;
    if (location.protocol === "file:") {
      promise = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "assets/data/offline/" + name + ".js";
        s.onload = () => window.SRDOffline[name] ? resolve(window.SRDOffline[name]) : reject(new Error("Missing data"));
        s.onerror = () => reject(new Error("Could not load " + name));
        document.head.appendChild(s);
      });
    } else {
      promise = fetch("assets/data/" + name + ".json").then(r => {
        if (!r.ok) throw new Error("Could not load " + name);
        return r.json();
      });
    }
    promise = promise.catch(e => { cache.delete(name); throw e; });
    cache.set(name, promise);
    return promise;
  };
  window.escapeHTML = value => String(value == null ? "" : value).replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[c]));
})();
