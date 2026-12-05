// Copies the static site into dist/ for deployment.
const fs = require("fs"), path = require("path");
fs.rmSync("dist", { recursive: true, force: true });
fs.mkdirSync("dist", { recursive: true });
fs.copyFileSync("index.html", path.join("dist", "index.html"));
fs.cpSync("public", path.join("dist", "public"), { recursive: true });
console.log("Build complete: dist/");
