const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "src");
const typesPattern = /(['"])(\.\.\/)+(types\/[a-zA-Z0-9/_-]+)(['"])/g;

function scanDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      scanDir(filePath);
    } else if (file.endsWith(".ts") || file.endsWith(".tsx")) {
      let content = fs.readFileSync(filePath, "utf8");

      if (typesPattern.test(content)) {
        const newContent = content.replace(typesPattern, `'$3'`);
        if (newContent !== content) {
          console.log("Fixed:", filePath);
          fs.writeFileSync(filePath, newContent, "utf8");
        }
      }
    }
  }
}

scanDir(rootDir);
console.log("✅ Done fixing imports");
