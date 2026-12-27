# City Letters

## Platform

web

## Users

Curious visitors who can type a place name but may never have seen a neural
network, and developers who want to inspect a small working model.

## Product purpose

Make next-token prediction tangible. A visitor should be able to change a
letter, see the distribution move, explain how a complete name is scored and
distinguish sampling from searching a list.

## Operating context

This is a static, keyboard- and touch-accessible GitHub Pages app. All input
stays in the browser. The training code, corpus and checkpoints are public.

## Evidence and boundaries

Every probability comes from the character model. Listed completions come from
the corpus, not from a claim to know geography. A name absent from the list is
not necessarily fictitious. The model is a teaching example, not a complete
reproduction of a conversational LLM.
