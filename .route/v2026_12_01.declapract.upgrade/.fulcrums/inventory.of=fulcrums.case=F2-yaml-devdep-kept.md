# F2 · yaml devDep kept

## the fork

after the runtime bump to `yaml@2.9.1`, package.json lists `yaml@2.9.1` in both deps and devDeps. keep the devDep, or remove it

## taken

keep. the declapract practice adds the devDep for `test:lint:cycles`; a removal returns on the next upgrade. both entries name one version, so pnpm installs one copy

## rework

clean: delete one line from package.json devDeps

## confidence

92%. the devDep backs `test:lint:cycles`, which the upgrade moved from the host `yq` to `node -p "require('yaml')..."` (`git show origin/main:package.json` has the `yq` form). unverified only whether the practice re-adds a devDep that a runtime dep already satisfies

## where

`package.json`

## verdict

taken, awaits review
