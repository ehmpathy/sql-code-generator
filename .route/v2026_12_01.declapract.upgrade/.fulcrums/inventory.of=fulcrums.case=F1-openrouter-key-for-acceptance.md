# F1 · openrouter key for acceptance

## the fork

the mechanic role keyrack (rhachet-roles-ehmpathy 1.45.2) demands `OPENROUTER_API_KEY` for env `test`. the acceptance prepare sources keyrack strict, so the suite halts. three paths:

- A · a human fills `ehmpathy.test.OPENROUTER_API_KEY` in the ehmpath keyrack, and the same github secret for ci
- B · switch the acceptance prepare to lenient mode
- C · drop the mechanic keyrack from `.agent/keyrack.yml` extends

## taken

B, ruled by the director. no suite here reads an llm key, so the key gates naught real. `useKeyrack` still forces `strict` under aws auth, so the guard that strict mode exists for stays. rheuse took the same path (its F02). the first best-guess was A; the root cause still sits upstream (see dream `role-keys-gate-repo-test-suites`), and the next declapract upgrade may restore `strict`

## rework

clean. if the human prefers B or C, it is a one-line change in one file, with no ripple

## confidence

80%. the upstream intent is unverified: the key may belong to a role skill and only leak into the test gate by accident. if so, the true fix is upstream: declapract-typescript-ehmpathy should source only the repo's own keys for its test suites

## where

`jest.acceptance.prepare.ts` · `.agent/keyrack.yml` · `.agent/repo=ehmpathy/role=mechanic/keyrack.yml`

## verdict

B, by the director. applied in `jest.acceptance.prepare.ts`; acceptance 11 passed
