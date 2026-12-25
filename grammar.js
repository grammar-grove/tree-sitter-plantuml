const baseuml = require("./grammar/baseuml");
const jsonuml = require("./grammar/jsonuml");
const yamluml = require("./grammar/yamluml");

const diagrams = baseuml;

module.exports = grammar({
  name: "plantuml",

  // A line break ends a command, so it is not an extra.
  extras: (_) => [/[ \t\r\f\v\u00a0\ufeff]/],

  conflicts: ($) => [
    // `#` starts a color or stands alone, and `$` a variable or a procedure call
    [$.colorleader, $.uniqkey],
    [$.message, $.uniquevar, $.uniqkey],
    [$.message, $.uniquevar],
  ],

  rules: {
    plantuml: ($) =>
      seq(
        repeat(choice($._diagram, $.command, $.preprocessor, $._newline, alias("}", $.uniqkey))),
        optional(alias($._last_command, $.command)),
      ),
    _diagram: ($) =>
      choice($.baseuml, $.gannttuml, $.saltuml, $.mindmapuml, $.wbsuml, $.yamluml, $.jsonuml, $.otheruml),
    ...yamluml,
    ...diagrams,
    ...jsonuml,
    _newline: (_) => "\n",

    // A line starting with `}` closes a block, and one starting with `'` is a comment; further into a line both
    // characters are ordinary text.
    command: ($) => seq($._command_units, "\n"),
    _last_command: ($) => $._command_units,
    _command_units: ($) =>
      seq(
        choice($._command_unit, alias($._signallinecomment, $.comment)),
        repeat(choice($._command_unit, alias("}", $.uniqkey))),
      ),
    _command_unit: ($) =>
      choice(
        $.message,
        $.block,
        $.string,
        $.method,
        $.uniqkey,
        $.color,
        $.identifier,
        $.uniquevar,
        alias($._mutilinecomment, $.comment),
      ),
    preprocessor: (_) => token(prec(1, /![a-z_][^\n]*/)),

    method: ($) => seq($.identifier, "()"),
    message: ($) => prec.dynamic(3, seq("$", $.identifier, "(", optional($.string), ")")),
    block: ($) => choice($.block_1, $.block_style),
    // Only a `{` that ends its line opens a block; any other brace is punctuation.
    block_1: ($) => seq(alias($._block_open, "{"), lines_in_block($), "}"),
    _block_open: (_) => token(prec(1, /\{[-+!#*^\/ST]*[ \t\r]*\n/)),
    block_style: ($) =>
      seq(field("head", alias("<style>", $.tag)), lines_in_block($), field("end", alias("</style>", $.tag))),

    uniqkey: ($) =>
      choice(
        ...[".", ">", "<", "_", ":", "*", "+", "-", "#", "!", "/", ",", "|", "=", ";", "(", ")", "[", "]", "{", "$"],
        token(prec(-1, /[^\s\p{L}\p{N}_"{}$]/)),
      ),
    string: ($) => seq('"', optional(repeat(choice(token.immediate(prec(1, /[^"\\\n]+/)), $.escape_sequence))), '"'),
    escape_sequence: ($) =>
      token.immediate(
        seq(
          "\\",
          choice(/[^xu0-7\n]/, /[0-7]{1,3}/, /x[0-9a-fA-F]{2}/, /u[0-9a-fA-F]{4}/, /u\{[0-9a-fA-F]+\}/, /[xu]/),
        ),
      ),
    color: ($) => prec.dynamic(1, seq($.colorleader, $.identifier)),
    colorleader: ($) => "#",
    uniquevar: ($) => prec.dynamic(1, seq("$", $.identifier)),
    identifier: ($) => /[\p{L}\p{N}_.\/][\p{L}\p{M}\p{N}_.\/']*/,
    _signallinecomment: (_) => token(seq("'", /[^\n]*/)),
    _mutilinecomment: (_) => token(seq("/'", /([^']|'+[^'\/])*/, /'+\//)),
  },
});

function lines_in_block($) {
  return repeat(choice($.command, $.preprocessor, $._newline));
}
