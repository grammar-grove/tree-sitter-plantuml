module.exports = {
  yamluml: ($) =>
    seq("@startyaml", optional($.diagram_name), repeat($._newline), optional(field("yaml", $.commandyaml)), "@endyaml"),
  commandyaml: ($) => repeat1(seq($._commandyaml, repeat1($._newline))),
  _commandyaml: ($) => /[^\n]+/,
};
