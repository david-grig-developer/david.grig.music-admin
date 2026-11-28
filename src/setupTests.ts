import "@testing-library/jest-dom/vitest";
if (typeof document !== "undefined" && !document.getElementById("root")) {
  const root = document.createElement("div");
  root.id = "root";
  document.body.appendChild(root);
}
