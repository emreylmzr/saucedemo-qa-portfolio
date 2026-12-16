# Known Defects & Defect Reporting Showcase

The test suite intentionally exercises SauceDemo's specialized persona accounts (`problem_user`, `performance_glitch_user`, `error_user`, `visual_user`) alongside `standard_user`. Rather than skipping failing assertions, confirmed bugs are kept active in `tests/web/personas-and-known-defects.spec.ts` using Playwright's `test.fail()` contract so regressions stay documented and observable in CI.

| Bug ID | Persona | Summary | Severity / Priority | Status | Automation Test |
|---|---|---|---|---|---|
| `BUG-SD-001` | `problem_user` | All 6 catalog cards reuse the same `sl-404` placeholder image instead of distinct product photos | `S2` / `P2` | Confirmed (`test.fail`) | `personas-and-known-defects.spec.ts` |
| `BUG-SD-002` | `problem_user` | Clicking **Remove** on an added item inside `/inventory.html` fails to remove it from the cart | `S2` / `P1` | Confirmed (`test.fail`) | `personas-and-known-defects.spec.ts` |
| `BUG-SD-003` | `performance_glitch_user` | Login request / transition stalls ~5 seconds instead of completing under the 2.5s budget | `S3` / `P2` | Confirmed (`test.fail`) | `personas-and-known-defects.spec.ts` |
| `BUG-SD-004` | `error_user` | Checkout Step 1 blocks/drops `Last Name` field updates, preventing order completion | `S2` / `P1` | Confirmed (`test.fail`) | `personas-and-known-defects.spec.ts` |
| `BUG-SD-005` | `visual_user` | Header shopping cart container shifts down and left via `.visual_failure`, breaking header alignment | `S4` / `P3` | Confirmed (`test.fail`) | `personas-and-known-defects.spec.ts` |

---

## Sample Detailed Bug Report (`BUG-SD-002`)

- **Title:** `Inventory Grid — Remove button does not decrement cart badge for problem_user`
- **Severity / Priority:** `S2 (Major)` / `P1 (High)`
- **Environment:** `https://www.saucedemo.com`, Desktop Chrome (`1280x720`)
- **Reproduction Steps:**
  1. Sign in as the `problem_user` persona.
  2. Click **Add to cart** on `Sauce Labs Backpack`.
  3. Confirm cart badge updates to `1` and button text changes to **Remove**.
  4. Click **Remove** on the same product card.
- **Expected Result:** Item is removed from cart, cart badge clears (`0`), and button reverts to **Add to cart**.
- **Actual Result:** Cart badge remains `1` and button remains **Remove** due to unhandled mutation failure in UI event binding.
