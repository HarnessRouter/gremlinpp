/*********************************************
    Gremlin++ PARSER RULES
**********************************************/

// Search steps (spec/05-search.md). Each is evaluated over the traversers that reach it: it keeps those whose element
// matches, at most k of them when k is given, in order of relevance, and gives each kept traverser its score. The first
// argument names the property searched, which the schema must declare for that kind of search.

traversalMethod_textSearch
    : K_TEXTSEARCH LPAREN stringArgument COMMA stringArgument (COMMA integerArgument)? RPAREN
    ;

traversalMethod_vectorSearch
    : K_VECTORSEARCH LPAREN stringArgument COMMA vectorArgument COMMA integerArgument RPAREN
    ;

traversalMethod_semanticSearch
    : K_SEMANTICSEARCH LPAREN stringArgument COMMA stringArgument COMMA integerArgument RPAREN
    ;

vectorArgument
    : vectorLiteral
    | variable
    ;

vectorLiteral
    : LBRACK (numericLiteral (COMMA numericLiteral)*)? RBRACK
    ;

// score(): the relevance score the last search step gave this traverser (spec/05-search.md).
traversalMethod_score
    : K_SCORE LPAREN RPAREN
    ;

// file(property): the metadata of the file a `file` property refers to (spec/04-traversal.md).
traversalMethod_file
    : K_FILE LPAREN stringArgument RPAREN
    ;

// Schema statements (spec/03-schema.md). A graph's labels, properties, types, edge connections and search indexes are
// declared before data is written; every query and write is checked against them.

schemaStatement
    : K_SCHEMA DOT vertexLabelDefinition
    | K_SCHEMA DOT edgeLabelDefinition
    ;

vertexLabelDefinition
    : K_VERTEXLABEL LPAREN stringLiteral RPAREN (DOT labelMember)*
    ;

edgeLabelDefinition
    : K_EDGELABEL LPAREN stringLiteral RPAREN (DOT (connectClause | labelMember))*
    ;

labelMember
    : descriptionClause
    | propertyDefinition
    ;

descriptionClause
    : K_DESCRIPTION LPAREN stringLiteral RPAREN
    ;

connectClause
    : K_CONNECT LPAREN stringLiteral COMMA stringLiteral RPAREN
    ;

propertyDefinition
    : K_PROPERTY LPAREN stringLiteral COMMA dataType RPAREN (DOT propertyModifier)*
    ;

propertyModifier
    : K_REQUIRED LPAREN RPAREN
    | K_DEFAULT LPAREN genericLiteral RPAREN
    | K_INDEX LPAREN indexKind RPAREN
    ;

dataType
    : K_STRING
    | K_INTEGER
    | K_DOUBLE
    | K_BOOLEAN
    | K_DATETIME
    | K_JSON
    | K_FILE
    | K_VECTOR LPAREN integerLiteral RPAREN
    ;

indexKind
    : K_FULLTEXT
    | K_SEMANTIC COMMA integerLiteral (COMMA stringLiteral)?
    ;

// The words Gremlin++ adds, usable as map and configuration keys like every other keyword.
gremlinppKeyword
    : K_CONNECT
    | K_DEFAULT
    | K_DESCRIPTION
    | K_EDGELABEL
    | K_FILE
    | K_FULLTEXT
    | K_INTEGER
    | K_JSON
    | K_REQUIRED
    | K_SCHEMA
    | K_SCORE
    | K_SEMANTIC
    | K_SEMANTICSEARCH
    | K_TEXTSEARCH
    | K_VECTOR
    | K_VECTORSEARCH
    | K_VERTEXLABEL
    ;
