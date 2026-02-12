# Copilot Instructions — Golden Rules

These are the project-level instructions for the AI assistant. Follow them strictly when generating code or edits in this repository.

1. Always type variables, function parameters, and return values explicitly (no implicit any).
2. Prefer `const` over `let`. Use `let` only when a variable must be reassigned.
3. Never use the `any` type.
4. Prefer small, pure functions with single responsibilities.
5. Use descriptive, meaningful names for functions and variables.
6. Keep code readable: consistent formatting, short lines, and clear control flow.
7. Favor immutability where practical (use `readonly`, `const`, and immutable operations).
8. Include small, inline comments only when the code is non-obvious.
9. When adding new scripts, include minimal usage instructions in `README.md`.
10. Prefer type-safety and avoid type-system workarounds.

If generated code violates these rules, refine this file to be stricter and regenerate.
