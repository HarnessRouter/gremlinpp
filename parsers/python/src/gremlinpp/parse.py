"""Parsing Gremlin++ text into a tree, with the first syntax error as a refusal."""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any, List, Optional

from antlr4 import CommonTokenStream, InputStream, Token
from antlr4.error.ErrorListener import ErrorListener

from .generated.GremlinPPLexer import GremlinPPLexer
from .generated.GremlinPPParser import GremlinPPParser
from .refusal import Refusal, refusal


@dataclass
class Parsed:
    tree: Any  # GremlinPPParser.QueryListContext
    tokens: CommonTokenStream
    refusals: List[Refusal] = field(default_factory=list)


class _Collector(ErrorListener):
    def __init__(self) -> None:
        super().__init__()
        self.refusals: List[Refusal] = []

    def syntaxError(self, recognizer, offendingSymbol, line, column, msg, e):  # noqa: N802 (ANTLR's name)
        # One syntax refusal is enough for a caller to act on; later ones are usually echoes of the first.
        if self.refusals:
            return
        self.refusals.append(
            refusal("syntax_error", f"Not Gremlin++ at {line}:{column + 1}: {msg}.", (line, column + 1), _hint_for(offendingSymbol))
        )


def _hint_for(token: Optional[Token]) -> Optional[str]:
    if token is None:
        return None
    text = token.text or ""
    if token.type == GremlinPPLexer.Identifier:
        return f"'{text}' is a bare word. Write ${text} to bind a value from the bindings, or '{text}' for the string itself."
    if token.type == Token.EOF:
        return "The statement ends early: check for an unclosed parenthesis, bracket or quote."
    return None


def parse_text(text: str) -> Parsed:
    """Parse Gremlin++ text: one or more statements separated by `;`."""
    collector = _Collector()
    lexer = GremlinPPLexer(InputStream(text))
    lexer.removeErrorListeners()
    lexer.addErrorListener(collector)
    tokens = CommonTokenStream(lexer)
    parser = GremlinPPParser(tokens)
    parser.removeErrorListeners()
    parser.addErrorListener(collector)
    tree = parser.queryList()
    return Parsed(tree, tokens, collector.refusals)
