import test from "node:test"
import assert from "node:assert/strict"
import {readFileSync} from "node:fs"
test("snapshot contains dated observations and bounded skill counts",()=>{
 const data=JSON.parse(readFileSync("src/market.json","utf8"))
 assert.ok(data.total>0 && data.daily.length && data.skills.length)
 for(const [day,count] of data.daily) assert.ok(day>=data.start && day<=data.end && count>0)
 for(const [,count] of data.skills) assert.ok(count>0 && count<=data.total)
})