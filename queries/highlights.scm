[
 "@startuml"
 "@startjson"
 "@startyaml"
 "@startmindmap"
 "@startsalt"
 "@startgantt"
 "@startwbs"
 "@enduml"
 "@endjson"
 "@endyaml"
 "@endmindmap"
 "@endsalt"
 "@endgantt"
 "@endwbs"
 (start)
 (end)
 "$"
] @keyword

(uniqkey) @keyword

(string) @string

((identifier) @keyword
  (#any-of? @keyword
		"json"
		"object"
		"actor"
		"class"
	)
)

(uniquevar
  (identifier) @type.definition
)

((identifier) @boolean
  (#any-of? @boolean
		"true"
		"false"
	)
)

(tag) @tag

(preprocessor) @keyword.directive

(diagram_name) @label

[
  "("
  ")"
  "{"
  "}"
  "["
  "]"
  "<"
  ">"
] @punctuation.bracket

(command
  (identifier) @type.definition
  .
  (block (block_1)))

(comment) @comment
