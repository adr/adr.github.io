# AI Assistance for ADRs

Generative AI is evolving fast. AI agents write, read, review ADRs these days. ADRs serve as [guides and sensors](https://martinfowler.com/articles/harness-engineering.html) in harnesses. Software factories are emerging. Links to related resources that have been suggested by community members are listed here.

> Note that a listing does not imply any evidence for successful and/or responsible use. It is neither a testimonial nor an endorsement!

!!! info

    Please evaluate the listed resources adequately yourself to judge a prompt, skill, guardrail, harnesses, ...[^1] before trying any list item out — accountability is not subject to automation.

## Prompts and Skills

- [ADR Generator Agent](https://github.com/github/awesome-copilot/blob/main/agents/adr-generator.agent.md) and prompts for Co-Pilot, project: [Awesome GitHub Copilot](https://github.com/github/awesome-copilot)
- [ADR Writer Agent](https://github.com/FlorianBruniaux/claude-code-ultimate-guide/blob/main/examples/agents/adr-writer.md) in [Claude Code Ultimate Guide](https://github.com/FlorianBruniaux/claude-code-ultimate-guide/tree/main)
- Example of an [ADR Review Prompt](https://zenodo.org/records/20830043) and corresponding LLM-based ADR Reviews as of June 2026

## Semantic Anchors

*Semantic Anchors are words — established terms like Clean Architecture, Cockburn Use Cases or MECE — that activate rich, well-defined concepts inside any modern LLM" (source: <https://llm-coding.github.io/Semantic-Anchors/>).

- [MADR](https://llm-coding.github.io/Semantic-Anchors/anchor/madr)
- [Nygard ADRs](https://llm-coding.github.io/Semantic-Anchors/anchor/adr-according-to-nygard)

## Harnesses and Guardrails

- [ADR Guard](https://github.com/chohan-sarmad-ali/delivery-gates): GitHub Action that fails a pull request when watched code paths change without an architecture decision record being added or updated; template-agnostic, explicit waiver markers, no dependencies
- [Headwater](https://headwater.tools/): open-source (Apache-2.0) command-line check for the Markdown documentation in a git repository, decision records included. `headwater survey` needs no setup, writes nothing, and reports broken links and each record that says another record replaced it where the replacement does not say so. With front matter on each record, `headwater check` fails a commit when `supersedes` and `superseded_by` disagree, and `headwater generate` writes the index and the rule files (`AGENTS.md`, Claude Code rules) that a coding agent reads. Uses no language model.

## ADR Management Tools

- [adr-kit](https://github.com/rvdbreemen/adr-kit), an ADR toolkit for AI coding agents, with native plugins for Claude Code CLI, OpenAI Codex CLI, and GitHub Copilot CLI on top of dependency-free Python 3.10+ command-line tools and an MCP server. Beyond authoring, it queries a generated index to inject only the ADRs relevant to the task at hand, interviews the author one question at a time until a proposed decision is ready for human acceptance, checks accepted decisions against the diff at commit and pull-request time, and flags decision drift and retirement candidates. Template options: MADR (default), Nygard, canonical (adr-kit's seven-section format), convertible between profiles.

## Publications

### Academia (Peer-Reviewed, Pre-Prints)

- ["Using LLMs in Generating Design Rationale for Software Architecture Decisions"](https://arxiv.org/abs/2504.20781), ACM TOSEM
- ["AI Assistance for Architectural Decision Making: Domain-Driven Context and Prompt Engineering"](https://alexandria.unisg.ch/entities/publication/5dfefd0e-90ec-4a6f-b28e-6219fee64350), IDEA-ARCH at ECSA 2026
- ["What Will Remain Human in Software Architecture? A Focus Group Report"](https://arxiv.org/abs/2609.30334), EuroPLoP 2026 focus group report (preprint)
- ["Artificial Intelligence for Software Engineering: From Probable to Provable"](https://cacm.acm.org/opinion/artificial-intelligence-for-software-engineering-from-probable-to-provable/)

### Practice (White Papers, Blog Posts)

- ["Attention Is the New Big-O: A Systems Design Approach to Prompt Engineering"](https://alexchesser.medium.com/attention-is-the-new-big-o-9c68e1ae9b27)
- ["Spec-Driven Development with Semantic Anchors"](https://llm-coding.github.io/Semantic-Anchors/spec-driven-development)
- ["Harness engineering for coding agent users"](https://martinfowler.com/articles/harness-engineering.html)

To be continued...

<!-- markdownlint-disable-next-line MD053 -- the reference stands in the info admonition, which markdownlint reads as a code block -->
[^1]: please fill in a keyword of your choice
