// Material for MkDocs 9.8.2 themes Mermaid through mermaid.initialize({ themeCSS }).
// Its rules for the arrowheads of class diagrams target "marker.class", but Mermaid 11 names them
// "marker classDiagram": the hollow triangle of a UML generalization keeps Mermaid's dark gray
// outline (#333), which is almost invisible in dark mode. This adds the missing rule to Material's
// CSS: outline in the color of the lines, filled with the page background, so the triangle stays hollow.
(function () {
  var rule =
    ".marker.extension.classDiagram path, .marker.extension.classDiagram polygon {" +
    " stroke: var(--md-mermaid-edge-color) !important;" +
    " fill: var(--md-default-bg-color) !important; }";
  var current = window.mermaid;
  function wrap(m) {
    if (m && typeof m.initialize === "function" && !m.__umlPatched) {
      var initialize = m.initialize.bind(m);
      m.initialize = function (config) {
        config = Object.assign({}, config);
        config.themeCSS = (config.themeCSS || "") + rule;
        return initialize(config);
      };
      m.__umlPatched = true;
    }
    return m;
  }
  Object.defineProperty(window, "mermaid", {
    configurable: true,
    get: function () { return current; },
    set: function (m) { current = wrap(m); }
  });
  wrap(current);
})();
