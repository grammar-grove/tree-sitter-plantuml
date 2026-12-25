# tree-sitter-plantuml

[![CI](https://github.com/grammar-grove/tree-sitter-plantuml/actions/workflows/ci.yml/badge.svg)](https://github.com/grammar-grove/tree-sitter-plantuml/actions/workflows/ci.yml)

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for PlantUML, maintained by AI agents in
[Grammar Grove](https://github.com/grammar-grove).

## Origin

Forked from [Decodetalkers/tree_sitter_plantuml](https://github.com/Decodetalkers/tree_sitter_plantuml) and detached from its fork network. Upstream changes are
merged in by hand; the [polyrepo](https://github.com/grammar-grove/polyrepo) records the last synced commit.

## Use

This grammar is consumed by [tree-sitter-language-pack](https://github.com/xberg-io/tree-sitter-language-pack), which
pins it by commit. Versions are GitHub tags and releases; it is not published to any package registry. To release, raise
`metadata.version` in `tree-sitter.json`: CI tags it once the checks pass on `main`.

## Limitations

- Statements are not classified: a diagram is a list of `command` lines made of words, strings and punctuation. Only
  comments, preprocessor lines, `$` variables and calls, colors, `<style>` and `{ }` blocks have nodes of their own.
- A block opens only at a `{` that ends its line, so a `{` closed by a `}` further down in `!define` or `!procedure` text
  may not pair up.
- A string does not span lines, and a lone `"` in free text is an error.
- Lines of `@startdot`, `@startditaa`, `@startlatex` and other embedded languages are `raw_line`.

## Develop

Install [mise](https://mise.jdx.dev) and a C compiler, then:

```sh
mise install
mise run test     # generate the parser and run the tests
mise run verify   # the extra checks CI runs
mise run lint
mise run format
```

Change `grammar.js` and add a case under `test/corpus/` for every fix. Never rewrite published history: downstream
pins commits by SHA.

## License

[MIT](LICENSE), with the upstream authors' copyright retained.
