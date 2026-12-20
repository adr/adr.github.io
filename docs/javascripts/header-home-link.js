// In the header of Zensical (classic variant, as in Material for MkDocs), only the logo leads to the homepage; the site name next to it is plain text.
// This makes the site name a link to the homepage as well. The page title that replaces it on scrolling stays text.
document.addEventListener("DOMContentLoaded", function () {
  var logo = document.querySelector(".md-header .md-logo");
  var name = document.querySelector(".md-header__topic:not([data-md-component]) .md-ellipsis");
  if (!logo || !name || name.closest("a")) {
    return;
  }
  var link = document.createElement("a");
  link.href = logo.getAttribute("href");
  link.style.color = "inherit";
  name.parentNode.insertBefore(link, name);
  link.appendChild(name);
});
