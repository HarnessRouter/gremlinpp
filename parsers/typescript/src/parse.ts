import { BaseErrorListener, CharStream, CommonTokenStream, type ATNSimulator, type RecognitionException, type Recognizer, type Token } from "antlr4ng";
import { GremlinPPLexer } from "./generated/GremlinPPLexer.js";
import { GremlinPPParser, type QueryListContext } from "./generated/GremlinPPParser.js";
import { refusal, type Refusal } from "./refusal.js";

export interface Parsed {
  tree: QueryListContext;
  tokens: CommonTokenStream;
  refusals: Refusal[];
}

class Collector extends BaseErrorListener {
  refusals: Refusal[] = [];

  override syntaxError<S extends Token, T extends ATNSimulator>(
    _recognizer: Recognizer<T>,
    offending: S | null,
    line: number,
    column: number,
    msg: string,
    _e: RecognitionException | null,
  ): void {
    // One syntax refusal is enough for a caller to act on; later ones are usually echoes of the first.
    if (this.refusals.length) return;
    this.refusals.push(refusal("syntax_error", `Not Gremlin++ at ${line}:${column + 1}: ${msg}.`, { line, column: column + 1 }, hintFor(offending)));
  }
}

function hintFor(token: Token | null): string | undefined {
  if (!token) return undefined;
  const text = token.text ?? "";
  if (token.type === GremlinPPLexer.Identifier) {
    return `'${text}' is a bare word. Write $${text} to bind a value from the bindings, or '${text}' for the string itself.`;
  }
  if (token.type === GremlinPPLexer.EOF) {
    return "The statement ends early: check for an unclosed parenthesis, bracket or quote.";
  }
  return undefined;
}

/** Parse Gremlin++ text: one or more statements separated by `;`. */
export function parseText(text: string): Parsed {
  const collector = new Collector();
  const lexer = new GremlinPPLexer(CharStream.fromString(text));
  lexer.removeErrorListeners();
  lexer.addErrorListener(collector);
  const tokens = new CommonTokenStream(lexer);
  const parser = new GremlinPPParser(tokens);
  parser.removeErrorListeners();
  parser.addErrorListener(collector);
  const tree = parser.queryList();
  return { tree, tokens, refusals: collector.refusals };
}
