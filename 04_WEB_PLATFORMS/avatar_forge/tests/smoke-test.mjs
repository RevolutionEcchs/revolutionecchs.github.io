import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const model=fs.readFileSync(new URL("../js/model.js",import.meta.url),"utf8").replaceAll("export ","");
const ctx={};vm.createContext(ctx);vm.runInContext(model+`
globalThis.testValidate=validateCharacter;
globalThis.testDefault=DEFAULT_CHARACTER;
globalThis.testOptions=OPTIONS;
`,ctx);
assert.equal(ctx.testValidate(ctx.testDefault),true);
const bad=structuredClone(ctx.testDefault);bad.body="not-a-body";
assert.throws(()=>ctx.testValidate(bad),/Invalid character slot/);
const html=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
assert.match(html,/Avatar Forge/);assert.match(html,/assetFiles/);
console.log("Avatar Forge smoke tests passed.");
