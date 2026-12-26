---
description: Create or update an IFS entity schema source file
argument-hint: "<entity-name> [entity specification]"
---

Create a new IFS entity named `$1`, or update it if it already exists.

Initial entity specification:

```text
${@:2}
```

## Monorepo scope and paths

This prompt manages IFS Standards entities only, not entities in other workspace packages.

- Locate the monorepo root containing `pnpm-workspace.yaml` and `ifs-standards/package.json`. All repository paths below are relative to that root, not the prompt directory or the current working directory.
- Read and follow root `AGENTS.md` and any applicable package-local instructions before inspecting schemas.
- Keep all schema creation, updates, and style-reference lookups inside `ifs-standards/src/entities/`.
- Run the generation command from the monorepo root. If the current working directory differs, explicitly set the command's working directory or change to the monorepo root first.

## Goal

Create or update this source file:

- `ifs-standards/src/entities/<kebab-case-entity-name>/<kebab-case-entity-name>.schema.json`

Do not create or manually edit an `.mdx` file for the entity. Do not read `.mdx` files as input or use them to decide schema changes.

Use only existing `*.schema.json` files in `ifs-standards/src/entities/` as style references before creating or updating schema files. If the target schema already exists, read it first and preserve compatible existing fields unless the user asks to change/remove them.

## Source of truth

- `*.schema.json` files are the only source of truth for entities.
- `.mdx` docs, classes, indexes, and every other derived artifact must be generated from `*.schema.json` files.
- Never create or generate entity examples, example instance files, `examples/` directories, or JSON Schema `examples` annotations. This prohibition also applies to basic related-entity schemas and derived generation.
- Never reverse-engineer or update a schema from an `.mdx` file.

## Flat entity fields (no inline object subschemas)

- Do not introduce inline object subschemas for property values or array items. This includes anonymous objects, configuration bags, and maps keyed by dynamic names. Do not hide these shapes behind local `$defs`, composition, or JSON-encoded strings. Inline objects lose field-level DTO typing, and some map constraints such as `propertyNames` break OpenAPI generation.
- Flatten simple groups into top-level scalar fields or arrays of scalars. For example, use `periodStart` and `periodEnd` instead of `period.start` and `period.end`.
- For repeated structured records or independently identifiable concepts, reuse or propose a separate concrete entity. Classify its connections first. For structural references only, use a direct entity `$ref` or typed `Id` for a single reference and apply the cardinality rules below for collections. For example, use `AssessmentWeight` records with `metricId` and `weight` instead of a metric-keyed map.
- This restriction concerns the shape of field values, not the root entity object, inherited `allOf`, or conditional validation of flat fields. Preserve unrelated existing fields on updates.

## Structural entity collections by cardinality

First classify the connection using the rules below. These conventions do not apply to influence links modeled through `Relationship` or to primitive lists. For a structural collection, determine whether the same child can belong to multiple parents in this role. A plural name, array, or single allowed target type does not answer that question. If unclear, ask before writing.

### One-to-many: child holds the parent ID

- On the many side, use one writable, typed `<parent>Id` as the only source of truth (e.g. `Occurrence.whenId` targeting `When`). Require it for exactly one parent; leave it optional for zero or one. Do not infer mandatory membership from exclusivity alone.
- On the one side, expose only an optional, read-only inverse collection (e.g. `When.occurrences`), derived by finding children whose `whenId` matches the parent's `id`. Never add `When.occurrenceIds`, persist a second list, or use `x-ifs-expands` for this inverse. Parent-side minimum counts require cross-record validation, not `required` on a derived field.
- Set `items.$ref` to the child schema’s canonical `$id`. The generator resolves the child key by convention (`whenId` for `When`, `parentScopeId` for a self-referencing `Scope` hierarchy). If the connection needs a different or ambiguous key, explain the tooling change needed before editing; do not invent annotations or bypass validation.
- Preserve existing contracts unless migration is explicitly requested or approved. Before moving a relation, identify both schemas, existing data to backfill, and affected constraints and consumers. Do not silently convert existing pairs or migrate unrelated schemas.

### Many-to-many: paired fields on one side

For a directly maintained collection whose members can belong to multiple parents, define the following pair on one authoritative side only, even if the user names only one field or declines inference. Do not duplicate the writable association on the opposite side.

- **`<singular>Ids`** (e.g. `performerIds`): the authoritative, writable array of unique ID strings. Set `uniqueItems: true` on the array and `type: "string"`, `x-ifs-id: true`, and the appropriate ID `pattern` on `items`. Apply the relation's requiredness (including conditional requirements) and cardinality constraints to this field. An optional relation does not require an ID array.
- **`<plural>`** (e.g. `performers`): the optional expanded array of corresponding entities. Set `readOnly: true` on the array and never require it. Derive it from the IDs, not from a second writable or independently persisted list. JSON Schema alone cannot enforce synchronization or prevent writes.
- On each expanded array set `"x-ifs-expands"` to the sibling ID field name (e.g. `"x-ifs-expands": "performerIds"`). The ID item pattern is the source of truth for allowed types. `pnpm --filter ifs-standards entities` derives expanded `items` from it; do not maintain the reference list manually.
- **Keep entity collections open unless the relation requires specific types.** Use the standard any-entity ID pattern for open collections such as `Measurement.sourceIds`. The generator uses a single `items.$ref` to the shared `Entity` schema to validate common fields, not as a concrete relationship endpoint. Never enumerate all known types for an open collection.
- Restrict the ID pattern only when the user or domain requires it. One specific type generates `items.$ref` (e.g. `metricIds` targets `Metric`). A necessary allowlist generates `items.oneOf`, allowing mixed lists (e.g. `TaskExecution.performerIds` accepts `Member`, `Intelligence`, `Group`, and `Organization`). Do not infer an exhaustive list from examples or relax existing constraints without approval.
- On updates, check directly maintained many-to-many collections for incomplete pairs. Get approval for migrations that change existing writable fields, requiredness, or validation constraints unless the user already requested those exact changes. Do not migrate unrelated schemas.

## Connection modeling and Relationship approval

Review every proposed connection **including fields explicitly requested by the user**, even when inference is disabled. Do this for the initial specification and again for fields supplied in follow-up answers. A proposed name, `Id`/`Ids` suffix, object type, or array does not settle the modeling choice.

Ask: **When tracing the consequences of a decision or action, should we follow this connection to find who or what might be affected, directly or indirectly?** Classify each connection by its meaning, not its cardinality, storage model, extra attributes, or independent lifecycle. Use one authoritative representation per fact.

- **Structural reference:** The link only describes composition, configuration, organization, or what a record refers to. Use a named reference or the appropriate collection convention above without `Relationship` approval. For example, `Measurement.metricId` identifies what was measured and an `OperationExecution` references the operation it executes. Do not treat every reference as a path of influence.
- **Relationship of influence:** The link creates a potential path of impact through authority, responsibility, dependency, or exposure to consequences. Examples include ownership of a place, employment, management of a public resource, dependence on a water source, and delegation of authority. Recommend a first-class `Relationship` **instead of a direct field or collection**, even if the link has no additional properties. The `Relationship` identifies the association and carries its own attributes and lifecycle; its `RelationshipType` defines meaning, directionality, symmetry, and permitted source and target types.

The graph of influence identifies potentially affected parties. A path alone does not establish actual impact or require anyone's approval of a decision. Those are separate assessments.

A dedicated record is not a third kind of connection. For example, a `Delegation` may record terms and revocation rules, while the grant of authority is a path of influence. Classify each fact separately. If an existing record already represents the same grant, explain the overlap and resolve which representation is authoritative with the user before proposing changes. Never maintain two independent versions of the same fact.

If unclear, ask a numbered question about meaning: “Does `sourceIds` identify the inputs used to compute a measurement, or resources the community depends on whose loss could affect it?”

Whenever you recommend representing a connection with a `Relationship` object:

1. Name the proposed field if any, the concrete endpoints, the relationship type and direction, and the potential impact a traversal would reveal. For example: “A decision about a place could affect its owner. Should we model `Member` → owns → `Place` through `Relationship` and an ownership `RelationshipType` instead of adding `Place.ownerId`?”
2. If the user hasn't already explicitly approved that specific connection being modeled with `Relationship`, ask for approval and wait before applying it.
3. General permission to infer fields or create/update schemas is not approval to use `Relationship`. Proceed only when the user explicitly approves the specific recommendation; a new or materially changed recommendation needs its own approval.
4. Preserve existing fields unless migration is explicitly approved. If the user declines, leave the influence link out of the change. Do not fall back to a direct field unless clarification establishes a structural meaning.

This prompt edits entity schemas only. For an approved influence link, omit the proposed endpoint field and report the intended `RelationshipType` and any follow-up needed. Do not create `Relationship` records, edit predefined `RelationshipType` objects, or hand-edit generated `x-ifs-relationships` annotations. If no schema changes remain, report the modeling decision without writing files or running generation.

## Interaction flow

### Step 1: Check context before asking

First search recursively under `ifs-standards/src/entities/` for `<kebab-case-entity-name>.schema.json`. Generation may nest entity folders under their sole owner. Update an existing schema in place rather than creating a duplicate.

Use what the user already said and infer obvious details from context and existing schemas. Never restate the request for confirmation or ask permission to do what the user requested.

Ask only if an unresolved choice materially affects the schema or a specific approval above is still missing. Group those questions in one numbered list for `pi-questions-helper` and wait. Otherwise proceed directly.

Accepted input syntax (not modeling decisions; `stewardIds` and `owner` below suggest influence and require review before implementation):

- `id: string - globally unique entity identifier`
- `id - globally unique entity identifier` (no type specified)
- `id` (no type or description specified)
- `createdAt: string(date-time) - creation timestamp`
- `stewardIds: array<string> - stewards responsible for this entity`
- `permissions: array<Permission> - permission entities related to this entity`
- `owner: Member - member entity that owns this entity`
- `status: enum(draft, active, revoked) - lifecycle state`

### Step 2: Interpret the request and any answers

1. Parse each user-defined property name, type, format/enum/items if present, and description. Apply the connection modeling rules before choosing structural references and cardinality. If a new `Relationship` recommendation arises, ask for specific approval and wait before writing any files.
2. For concrete entities, compose the shared `Entity` schema and refine `id`/`entityType`. Do not ask about `updatedAt`. Inherit it by default and preserve existing local requirements unless a change is requested. Base required fields remain inherited.
3. For any `object`, `array<object>`, PascalCase type, or description suggesting another entity object, check `ifs-standards/src/entities/` for a matching `*.schema.json` file before writing files. Match both singular and plural names, e.g. `permissions` -> `permission`, `roles` -> `role`. Ignore `.mdx` files completely.
   Apply direct references, cardinality rules, and automatic creation of missing related schemas **only to structural connections**. An influence recommendation alone never triggers these steps.

4. ID values and ID-based references use the same string form: `EntityType/ID`. The local `ID` may be a number, a meaningful name, or another stable unique identifier; it is not limited to numbers. Prefer a meaningful name when appropriate, e.g. `Organization/Everly` for the organization Everly; otherwise use a numeric identifier such as `Organization/2` or `Member/1`. The full ID is always a string, and the entity-type prefix must match the schema's casing (currently PascalCase). Apply this to `id`, related IDs, `basedOn`, and heterogeneous pointers; arrays contain these strings.
5. Name identifier fields with `Id` (singular) or `Ids` (plural), not `Ref`, `Reference`, or `Refs`. Do not add `ifsId`.
6. Only concrete entities can be relationship endpoints; abstract `Entity` cannot. For a direct entity-object field, reference the entity type with `$ref`; do not embed the related object's shape inside the current entity schema.
7. For a direct entity-object field, if the referenced entity exists, use a JSON Schema `$ref` to that entity schema `$id`. If the referenced entity does not exist, create a basic schema for it under `ifs-standards/src/entities/<kebab-case-related-entity>/<kebab-case-related-entity>.schema.json` and then `$ref` it. The basic related-entity schema must compose `Entity` and add concrete refinements; add other fields only when supplied or approved.
8. Apply the flat entity fields rule to requested and inferred properties, including configuration data. If the intended flat fields or related entity are unclear, offer alternatives in a numbered question before writing.
9. For structural collections, inspect both sides and identify the authoritative field. For a standalone single structural reference, ask a concise follow-up if entity-object vs ID-string intent is ambiguous.
10. If the user asks you to infer and add extra fields or relations:

- Think through the entity in the IFS context.
- Add likely required fields unless contradicted by the user.
- Add useful optional fields unless contradicted by the user.
- Classify inferred connections too. Add direct references only for structural links. For influence links, recommend `Relationship` and obtain specific approval before writing files.
- If a structural reference targets a missing entity, create a basic related-entity schema for it and reference it.
- Keep ID fields as strings in `EntityType/ID` form, not expanded entity objects.
- Explain inferred fields and relations in the final report.

11. Otherwise, stay within the requested scope:

- Use only inherited base fields and explicitly selected properties, including the fields dictated by the selected relation's cardinality. Refine `id` and `entityType` only for concrete entities.

### Step 3: Create or update schema files

1. Create the entity directory using kebab-case if missing.
2. Create the JSON Schema file, or update the existing schema file in place if it already exists.
3. Create basic schemas for missing types required by structural references only.
4. Do not create or manually update `.mdx` documentation; derived docs are generated from schemas.

## Canonical IFS URL routes

Follow the canonical URL conventions in root `AGENTS.md`:

- `baseUrl`: `https://ifs-standards.org/v0.1/`
- `entitySchemaRoute`: `https://ifs-standards.org/v0.1/schemas/entities/`
- `defaulObjectsRoute`: `https://ifs-standards.org/v0.1/defaults/`

Build entity schema `$id` values from `entitySchemaRoute` plus `<kebab-case-entity-name>.schema.json`; entity `$ref` values must match the referenced schema's `$id`. Entity-type documentation URLs use `entitySchemaRoute`; predefined-object documentation URLs use `defaulObjectsRoute`. Preserve the trailing slash when joining prefixes and suffixes. These public routes do not change repository paths: schemas remain under `ifs-standards/src/entities/` and predefined objects under `ifs-standards/src/defaults/`. This route guidance does not authorize editing instance data.

## JSON Schema rules

- Use JSON Schema draft 2020-12.
- Set `$schema` to `https://json-schema.org/draft/2020-12/schema`.
- Set `$id` to `https://ifs-standards.org/v0.1/schemas/entities/<kebab-case-entity-name>.schema.json`.
- Use a human-readable `title` in PascalCase / title case.
- Every schema (including abstract and basic related entities) must have its own nonempty top-level `description` explaining what the entity represents. On creation or update, write one if missing. This documents the type, not an instance.
- Do not add `properties.description` to satisfy this documentation requirement. Preserve existing instance descriptions and their requiredness. Add an instance field only when explicitly requested for that entity.
- Set `type` to `object`.
- All IFS entity schemas must use `additionalProperties: true`; never close them with `additionalProperties: false` or `unevaluatedProperties: false`.
- Every concrete schema, including basic related entities, must include `{"$ref":"https://ifs-standards.org/v0.1/schemas/entities/entity.schema.json"}` in `allOf`. Preserve existing conditional branches; keep payloads flat.
- When the user explicitly requests an abstract entity, set `"x-ifs-abstract": true` at the schema root. Do not enforce a concrete `id` prefix or a fixed `entityType` discriminator. Abstract entities are for inheritance, not direct instantiation.
- `Entity` is abstract (`x-ifs-abstract: true`), with a generic ID pattern and no fixed discriminator; never generate a resource/table for it or edit it unless requested.
- Convert collected properties into valid JSON Schema `properties`.
- For entity-object references, prefer absolute `$ref` values matching schema `$id`, not relative file paths. Example: `"$ref": "https://ifs-standards.org/v0.1/schemas/entities/permission.schema.json"`.
- For one-to-many, verify the child ID pattern and requiredness, and that any supported inverse is read-only and resolves through that field. For many-to-many, verify the writable IDs, optional read-only expansion, and `x-ifs-expands` pairing. After generation, check that collection items reference the intended types.
- For single structural entity-object properties, use direct `$ref`. Example: `"metric": { "$ref": "https://ifs-standards.org/v0.1/schemas/entities/metric.schema.json" }`.
- Mark locally defined ID string schemas with `"x-ifs-id": true`; inherited `basedOn` already carries this metadata. For ID arrays, put the marker on the string schema in `items`, not on the array.
- Define every ID's standard JSON Schema `pattern` using the JSON-escaped examples below:
  - Known entity type: `"pattern": "^Member/[^/\\s]+$"`. Replace `Member` with the owning type for `id`, or the target type for related IDs.
  - Several allowed types: `"pattern": "^(Member|Role)/[^/\\s]+$"`.
  - Any entity type: `"pattern": "^[A-Z][A-Za-z0-9]*/[^/\\s]+$"` for locally defined heterogeneous IDs; `basedOn` inherits this pattern.
  - Anchor with `^` and `$`; require a nonempty local ID without slashes or whitespace. JSON requires `\\` to represent a regex backslash.
  - For ID arrays, put both `pattern` and `"x-ifs-id": true` on `items`. Preserve allowed nulls with `"type": ["string", "null"]`; the pattern constrains only strings.
- Do not use `format: "ifs-ref"` or bare `format: "uuid"` for IDs.
- Inherit `id`, `entityType`, `basedOn`, `entityDocumentationUrl`, and `createdAt` from `Entity`; only `basedOn` is optional. Do not duplicate `basedOn`, `entityDocumentationUrl`, or `createdAt` definitions, or repeat base fields in local `required`. `updatedAt` is optional on `Entity`; do not redeclare it locally.
- Use `ifs-standards/scripts/entity-schema.ts` to inspect effective fields and requiredness; inherited fields are not missing fields.
- For concrete entities, `id` uses the entity's PascalCase type prefix. Do not add a separate `ifsId` or default ID values.
- Concrete schemas locally refine `id` with their typed prefix pattern and `entityType` with `type: "string"` and `const` equal to the exact title. Requiredness comes from `Entity`. `allOf` intersects constraints; refinements never replace or weaken the base.
- For missing concrete types required by structural references, use the same base composition and concrete refinements.
- Before generation, check all new or changed fields, including array items and fields on new related entities, for inline object subschemas. Replace them with flat fields or named entity references.
- Local `required` lists only additional required fields, based on user instructions and approved inference.
- Keep property descriptions short and consistent with the unified ID format.

## Derived artifact rules

Do not write `.mdx` documentation directly. If docs, classes, indexes, or other derived files are needed, generate them from `*.schema.json` files via the project generation command. Never generate entity examples or run an example generator. Schemas flow outward; derived artifacts never flow back into schemas.

### Step 4: Regenerate derived entity artifacts

After approved schema file creation/update is complete, run from the monorepo root:

```bash
pnpm --filter ifs-standards entities
```

## Output after creation/update

After writing schema files, regenerating derived artifacts, and finally regenerating `generate-order.json`, report:

- Created or updated files, including any basic related-entity schemas
- Final properties, including inherited fields
- Required fields, including inherited requirements
- Any inferred fields or relations, distinguishing structural references from influence links and noting any deferred work
- Any missing related entities created as basic schemas
- `pnpm --filter ifs-standards entities` result
