# Independent validation

Use Node.js 22 and run:

```sh
npm ci --ignore-scripts
npm test
```

Ajv is a development-only validator. The committed npm lockfile pins direct and transitive dependencies and integrity hashes. CI requires npm ci without fallback. Update dependencies through reviewed PRs.

Tests compile four schemas using local references, exercise positive and negative fixtures, all 48 specialist/stage combinations directly and nested in Project Bible, authority constraints and generic package metadata. Schema validity does not establish runtime authorization, archive integrity or consumer compatibility.

Initial bootstrap evidence: [CI run 46268336964](https://github.com/universal-ai-film/universal-ai-film-contracts/actions/runs/46268336964), Node 22.23.5, npm 10.9.9, 129 assertions passed. The lockfile was recovered from that run. The permanent locked workflow requires its own successful execution. GitHub Actions use official release tags for readability, per maintainer decision. Tags are mutable; the npm lockfile remains mandatory. The setup-node v4 Node 20 action-runtime deprecation warning remains a follow-up upgrade concern.
