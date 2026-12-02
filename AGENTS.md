# Project Guidelines

- Use **TSDoc** (`/** ... */`) for TypeScript doc comments across this project:
  - Follow TSDoc conventions: omit `{type}` annotations in `@param` / `@returns` (rely on TypeScript's type signatures instead), and separate tag names from descriptions with a hyphen (`@param name - description`).
  - Use standard tags such as `@typeParam`, `@param`, `@returns`, `@remarks`, `@example`, `@throws`, and `@deprecated` where appropriate.
