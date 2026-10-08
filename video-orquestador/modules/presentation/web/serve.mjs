import http from "http"; import fs from "fs";
http.createServer((q, r) => { r.setHeader("content-type", "text/html; charset=utf-8"); r.end(fs.readFileSync(new URL("../dist/index.html", import.meta.url))); }).listen(4731);
