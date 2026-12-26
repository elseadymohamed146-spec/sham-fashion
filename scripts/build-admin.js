// يجمع ملفات admin/src بالترتيب في admin/admin.js (من غير أي مكتبات). شغّله بعد أي تعديل: node scripts/build-admin.js
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..", "admin", "src");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".js")).sort();
const out = "/* SHAM STUDIO — built from admin/src (" + files.join(", ") + "). لا تعدّل الملف ده مباشرة. */\n(function () {\n\"use strict\";\n" + files.map((f) => "/* ---- " + f + " ---- */\n" + fs.readFileSync(path.join(dir, f), "utf8")).join("\n") + "\n})();\n";
fs.writeFileSync(path.join(__dirname, "..", "admin", "admin.js"), out);
console.log("built admin.js from", files.length, "files,", out.length, "bytes");
