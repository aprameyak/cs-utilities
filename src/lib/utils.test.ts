import assert from "node:assert/strict"
import test from "node:test"
import { cn } from "./utils"

test("cn ignores inactive classes", () => {
  assert.equal(cn("grid", false, null, { hidden: false, active: true }), "grid active")
})

test("cn keeps the last conflicting utility within each breakpoint", () => {
  assert.equal(cn("p-2 md:p-4", "p-6"), "md:p-4 p-6")
})
