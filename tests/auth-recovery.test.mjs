import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const source=fs.readFileSync(new URL("../js/core.js",import.meta.url),"utf8");
const helperLine=source.split("\n").find(line=>line.startsWith("function isAuthRecoveryCallback()"));
assert.ok(helperLine,"core.js must define the recovery callback helper");

test("recognizes the HAN password recovery marker",()=>{
  for(const href of [
    "https://example.test/HAN/?auth=recovery",
    "https://example.test/HAN/?lang=fa&auth=recovery",
    "https://example.test/HAN/?auth=recovery&next=%2Fprofile"
  ]){
    const context={URL,window:{location:{href}}};
    assert.equal(vm.runInNewContext("("+helperLine+")",context)(),true,href);
  }
});

test("does not mistake ordinary login and OAuth return URLs for recovery",()=>{
  for(const href of [
    "https://example.test/HAN/",
    "https://example.test/HAN/?auth=login",
    "https://example.test/HAN/?code=oauth-code",
    "https://example.test/HAN/?auth=signup"
  ]){
    const context={URL,window:{location:{href}}};
    assert.equal(vm.runInNewContext("("+helperLine+")",context)(),false,href);
  }
});

test("fails closed for malformed callback URLs",()=>{
  const context={URL,window:{location:{href:"not a valid absolute URL"}}};
  assert.equal(vm.runInNewContext("("+helperLine+")",context)(),false);
});
