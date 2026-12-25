module.exports = {
  jsonuml: ($) =>
    seq("@startjson", optional($.diagram_name), repeat($._newline), optional(field("json", $.commandjson)), "@endjson"),
  commandjson: ($) => repeat1(seq($._commandjson, repeat1($._newline))),
  _commandjson: ($) => /[^\n]+/,
};
