# F4 · the src cycle exclude stays this round

## the fork

`.dpdmrc.yaml` excludes `extractSelectExpressionsFromQuerySql`, a mutual-recursion import cycle in our own `src`. the cycle review forbids cycles with zero exceptions. refactor it now via injection, or keep the exclude and defer

## taken

keep, and defer to a dream. the exclude predates the upgrade (`git show origin/main:.dpdmrc.yaml` has it). the stone's own appendix says a cycle extant on origin/main is documented as a prior repo quirk. the refactor threads a callback through several parse operations: behavior risk outside an upgrade's scope

## rework

dirty if taken now inside this pr: it touches domain operations the upgrade never touched. clean as its own pr later

## confidence

75%. the cycle review's "zero exceptions" may mean even a prior cycle must go now

## where

`.dpdmrc.yaml` · `src/domain.operations/sqlToTypeDefinitions/query/extractSelectExpressionsFromQuerySql/`

## verdict

taken, awaits review. dream: `dreams/v2026_12_01.refactor.break-subquery-recursion-cycle-via-injection.md`
