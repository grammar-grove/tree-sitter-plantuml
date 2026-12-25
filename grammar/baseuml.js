const diagram = (start, end) => ($) =>
  seq(
    start,
    optional($.diagram_name),
    repeat(choice($.command, $.preprocessor, $._newline, alias("}", $.uniqkey))),
    end,
  );

module.exports = {
  baseuml: diagram("@startuml", "@enduml"),
  saltuml: diagram("@startsalt", "@endsalt"),
  gannttuml: diagram("@startgantt", "@endgantt"),
  mindmapuml: diagram("@startmindmap", "@endmindmap"),
  wbsuml: diagram("@startwbs", "@endwbs"),

  // Diagrams in another language, such as DOT or ditaa art: their lines are kept as they are.
  otheruml: ($) =>
    seq(
      alias(
        token(
          /@start(bpm|board|chart|chronology|creole|cute|def|ditaa|dot|ebnf|files|flow|git|jcckit|latex|math|nwdiag|packetdiag|project|regex|tree|wire)/,
        ),
        $.start,
      ),
      optional($.diagram_name),
      repeat(choice($.raw_line, $._newline)),
      alias(token(prec(1, /@end[a-z]+/)), $.end),
    ),
  raw_line: (_) => token(/[^\n]+/),
  diagram_name: (_) => token.immediate(/[ \t({][^\n]*/),
};
