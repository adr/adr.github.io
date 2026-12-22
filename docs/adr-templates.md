# ADR Templates

The following UML class diagram shows that many templates for ADR capturing exist, including (but not limited to) MADR, YADR, Nygardian ADRs, and Y-Statements:

```mermaid
---
  config:
    # Mermaid 12 lays out with ELK by default: right-angled edges that meet in one triangle.
    layout: dagre
    class:
      hideEmptyMembersBox: true
    flowchart:
      curve: linear
---
classDiagram
  direction TB
  class ADR {
    <<abstract>>
  }
  class MADRMetamodel {
    <<abstract>>
  }
  ADR <|-- MADRMetamodel
  MADRMetamodel <|-- MADR
  MADRMetamodel <|-- YADR
  ADR <|-- NygardADR
  ADR <|-- Y-Statement
  ADR <|-- OtherADRTemplate
```

## Markdown Architectural Decision Records (MADR)

MADR is about architectural decisions that *matter* ([`[ˈmæɾɚ]`](https://en.wiktionary.org/wiki/matter#Pronunciation)). Olaf Zimmermann's [MADR Template Primer](https://www.ozimmer.ch/practices/2022/11/22/MADRTemplatePrimer.html) covers it in more depth. You can use MADR without installing software by populating the template in any text editor. Additionally, a [VS Code extension](https://marketplace.visualstudio.com/items?itemName=StevenChen.vscode-adr-manager) is available, though it may be outdated and lack support for the latest features. [Other tools](adr-tooling.md#madr-template) are also available.

MADR provides a [full](https://github.com/adr/madr/blob/4.0.0/template/adr-template.md?plain=1) and a [minimal](https://github.com/adr/madr/blob/4.0.0/template/adr-template-minimal.md?plain=1) template, both of which now come in an annotated and a bare format. The rationale for this decision is documented in the [template decisions](https://github.com/adr/madr/tree/4.0.0/template#decisions).

We think that the *considered options* with their pros and cons are crucial to understand the reasons for choosing a particular design. Therefore, the [Markdown Architectural Decision Records (MADR)](https://adr.github.io/madr/) project in this organization includes such tradeoff analysis information. It also suggests metadata such as decision makers and confirmation in addition to decision status.

## YAML ADRs (YADR)

[YADR](https://github.com/adr/yadr) shares its metamodel with MADR, but uses YAML instead of Markdown as its syntax. This makes the decision records easy to process and validate with tools.

YADR provides a [full](https://github.com/adr/yadr/blob/main/templates/yadr-template-full.yaml) and a [bare](https://github.com/adr/yadr/blob/main/templates/yadr-template-bare.yaml) template, a [usage example](https://github.com/adr/yadr/blob/main/examples/use-yaml-as-adr-syntax.yaml), and a [JSON schema](https://github.com/adr/yadr/blob/main/schemas/yadr-schema.json) for validation. The repository also contains [YAML ports of other templates](https://github.com/adr/yadr/tree/main/templates/other-yaml-templates), namely Nygard ADR and Y-Statement.

## Nygard ADR

An ADR consists of title, status, context, decision, and consequences according to "Documenting Architecture Decisions" by [@mtnygard](https://github.com/mtnygard). <!-- From the Nygard post: "Context This section describes the forces at play, including technological, political, social, and project local." and "We should use a lightweight text formatting language like Markdown or Textile." -->

The original [blog post from 2011](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) suggests this structure, and a [Markdown rendering](https://github.com/architecture-decision-record/architecture-decision-record/blob/main/locales/en-001/templates/decision-record-template-by-michael-nygard/index.md) is also available.

## Y-Statement

In short, the Y-statement is as follows:

> In the context of `<use case/user story>`, facing `<concern>` we decided for `<option>` to achieve `<quality>`, accepting `<downside>`.

The long form of it is as follows (extra section "because"):

> In the context of `<use case/user story>`,
> facing `<concern>`,
> we decided for `<option>`
> and neglected `<other options>`,
> to achieve `<system qualities/desired consequences>`,
> accepting `<downside/undesired consequences>`,
> because `<additional rationale>`.

cards42 has adopted the Y-statement template in its German [ADR card](https://cards42.org#adr); the English version is similar, but adds state information.
Finally, you can find more explanations and examples on Medium: [Y-Statements - A Light Template for Architectural Decision Capturing](https://medium.com/@docsoc/y-statements-10eb07b5a177).

## Other ADR templates

Numerous other ADR formats exist, many of which are also featured in [@joelparkerhenderson's GitHub repository](https://github.com/joelparkerhenderson/architecture_decision_record).

The [template](http://www.iso-architecture.org/42010/templates/) for [ISO/IEC/IEEE 42010:2011](https://en.wikipedia.org/wiki/ISO/IEC_42010), the international standard for architecture descriptions of systems and software engineering, suggests nine information items for ADRs its Appendix A. It also identifies areas to consider when identifying key decisions.

Where the templates above are prose-first, the [Decision Reasoning Format (DRF)](https://github.com/reasoning-formats/reasoning-formats) is schema-first: decisions are YAML documents validated against a JSON Schema, with the reasoning broken into named fields (constraints, objectives, assumptions, tensions, and the synthesis that resolves them) rather than free text. That makes the trade-off analysis queryable and lets a CI job reject a record that is internally inconsistent. A companion [Context Reasoning Format (CRF)](https://github.com/reasoning-formats/reasoning-formats/tree/main/crf) models organizational context - policies, systems, facts - as a graph that decisions reference, so a record can be checked against the constraints in force when it was made.
