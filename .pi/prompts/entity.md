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
- Read and follow root `AGENTS.md` and any applicable package-local instructions before inspecting schemas or asking the questionnaire.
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
- For repeated structured records or independently identifiable concepts, reuse or propose a separate concrete entity. Use a direct entity `$ref` or typed `Id` for a single relation and paired fields for an entity collection (see below). For example, use `AssessmentWeight` records with `metricId` and `weight` instead of a metric-keyed map.
- This restriction concerns the shape of field values, not the root entity object, inherited `allOf`, or conditional validation of flat fields. Preserve unrelated existing fields on updates.

## Paired fields for entity collections

Every named list of related entities must have two fields representing **one relation**, even if the user names only one field or declines inference. This applies to both references and composed child entities, not single relations or primitive lists such as URLs, labels, or coordinates.

- **`<singular>Ids`** (e.g. `performerIds`): the authoritative, writable array of unique ID strings. Set `uniqueItems: true` on the array and `type: "string"`, `x-ifs-id: true`, and the appropriate ID `pattern` on `items`. Apply the relation's requiredness (including conditional requirements) and cardinality constraints to this field. An optional relation does not require an ID array.
- **`<plural>`** (e.g. `performers`): the optional expanded array of corresponding entities. Set `readOnly: true` on the array and never require it. Derive it from the IDs, not from a second writable or independently persisted list. JSON Schema alone cannot enforce synchronization or prevent writes.
- On each expanded array set `"x-ifs-expands"` to the sibling ID field name (e.g. `"x-ifs-expands": "performerIds"`). The ID item pattern is the source of truth for allowed types. `pnpm --filter ifs-standards entities` derives expanded `items` from it; do not maintain the reference list manually.
- **Keep entity collections open unless the relation requires specific types.** Use the standard any-entity ID pattern for open collections such as `Measurement.sourceIds`. The generator uses a single `items.$ref` to the shared `Entity` schema to validate common fields, not as a concrete relationship endpoint. Never enumerate all known types for an open collection.
- Restrict the ID pattern only when the user or domain requires it. One specific type generates `items.$ref` (e.g. `voteIds` targets `Vote`). A necessary allowlist generates `items.oneOf`, allowing mixed lists (e.g. `TaskExecution.performerIds` accepts `Member`, `Intelligence`, `Group`, and `Organization`). Do not infer an exhaustive list from examples or relax existing constraints without approval.
- On updates, check the target schema for incomplete pairs. Include required migrations in the questionnaire and get approval before changing existing writable fields, requiredness, or validation constraints. Do not migrate unrelated schemas.

## Connection modeling and Relationship approval

Classify each connection by its meaning, not by the number of possible relationships between the two entity types:

- **Fixed-purpose connection:** the meaning is defined by a named schema field. Use a named single reference or paired collection fields as appropriate; do not introduce a generic `Relationship` object. Examples: `Change.changeItemIds` / `Change.changeItems` connects change items, `Comment.subjectId` identifies what a comment is about, and `Comment.authorId` identifies its author. These are modeling examples, not instructions to add fields automatically.
- **Variable-purpose connection:** the meaning is selected for each association through a `RelationshipType`. Consider a `Relationship` object when, for example, a member may reside in, work in, or represent a place. Having many possible connections between the same entity types does not make every connection generic: `Organization.createdById` is still a fixed-purpose reference.
- **Specialized connection:** when the connection carries specific domain data or rules, prefer a dedicated entity such as `Delegation` or `Vote`, with named references, rather than reducing it to a generic `Relationship`.

Whenever you recommend representing a connection with a `Relationship` object:

1. Explain the proposed source and target types, relationship meaning/type, and why this is preferable to a named field or a dedicated entity.
2. Ask explicitly whether the user approves that specific connection being modeled with `Relationship`. Include the recommendation and approval question in the initial numbered questionnaire when known; if discovered later, ask a numbered follow-up and wait before applying it.
3. General permission to infer fields or create/update schemas is not approval to use `Relationship`. Proceed only when the user explicitly approves the specific recommendation; a new or materially changed recommendation needs its own approval.
4. Do not silently replace existing named fields with generic relationships, add a generic relationship alongside the same authoritative field, or introduce associated `RelationshipType` definitions without approval. If the user declines, agree on a named-field or specialized-entity alternative before applying it.

This prompt edits entity schemas, not instance data. Approval of a modeling recommendation does not authorize creating persisted `Relationship` records or changing other workspaces.

## Interaction flow

Do not create or update files immediately. First interview the user in one batch so `pi-questions-helper` can extract every question and help the user answer them at once.

Important interaction rules:

- In the first assistant response, ask all needed questions together as a numbered list.
- After the numbered questions, stop and wait for the user's next message.
- Do not create or update files in the first response.
- The next user message may be a `pi-questions-helper` draft such as "Here are my answers to your questions:". Parse those answers.
- If answers are sufficient and the user granted final approval, proceed to schema creation or update only after any proposed `Relationship` modeling has also received specific approval.
- If required answers are missing or ambiguous, ask only the missing follow-up questions and wait.
- If the user did not grant final approval, present the final property plan and ask for approval before writing files.
- If project rules require a trace footer, include it after the numbered questions.

### Step 1: First response questionnaire

First search recursively under `ifs-standards/src/entities/` for `<kebab-case-entity-name>.schema.json`. Generation may nest entity folders under their sole owner. Update an existing schema in place rather than creating a duplicate.

If it does not exist, briefly restate what you understand about the entity from the name and specification, then ask this numbered creation questionnaire, append any specific `Relationship` recommendations and approval questions, and wait:

1. Is this meaning correct? If not, what should change?
2. What user-defined properties should this entity include? Reply with one property per line using `name: type - description`, or say `none`.
3. Which of the user-defined properties are required? List names, or say `infer` / `none`.
4. Should I intelligently infer recommended IFS fields, required properties, and possible relations from the entity purpose? Reply `yes` or `no`.
5. Do you approve me to create the schema file(s) immediately after applying your answers and any requested inference? Reply `yes` or `no`.

If it exists, read the existing schema first, briefly summarize current fields, then ask this update questionnaire, append any specific `Relationship` recommendations and approval questions, and wait:

1. What should change? List fields to add/change/remove using `name: type - description`, or describe the desired behavior.
2. Should existing compatible fields stay unchanged? Reply `yes` unless you want removals/renames.
3. Which new or changed fields should be required? List names, or say `infer` / `none` / `unchanged`.
4. Should I infer small related updates from the requested change? Reply `yes` or `no`.
5. Do you approve me to update the schema immediately after applying your answers? Reply `yes` or `no`.

Accepted property examples:

- `id: string - globally unique entity identifier`
- `id - globally unique entity identifier` (no type specified)
- `id` (no type or description specified)
- `createdAt: string(date-time) - creation timestamp`
- `stewardIds: array<string> - stewards responsible for this entity`
- `permissions: array<Permission> - permission entities related to this entity`
- `owner: Member - member entity that owns this entity`
- `status: enum(draft, active, revoked) - lifecycle state`

### Step 2: Parse the answer batch

After the user answers:

1. Parse each user-defined property name, type, format/enum/items if present, and description.
2. For concrete entities, compose the shared `Entity` schema and refine `id`/`entityType`. Do not ask about `updatedAt`. Inherit it by default and preserve existing local requirements unless a change is requested. Base required fields remain inherited.
3. For any `object`, `array<object>`, PascalCase type, or description suggesting another entity object, check `ifs-standards/src/entities/` for a matching `*.schema.json` file before writing files. Match both singular and plural names, e.g. `permissions` -> `permission`, `roles` -> `role`. Ignore `.mdx` files completely.
4. IDs and references are the same string value: `EntityType/ID`. The local `ID` may be a number, a meaningful name, or another stable unique identifier; it is not limited to numbers. Prefer a meaningful name when appropriate, e.g. `Organization/Everly` for the organization Everly; otherwise use a numeric identifier such as `Organization/2` or `Member/1`. The full ID is always a string, and the entity-type prefix must match the schema's casing (currently PascalCase). Apply this to `id`, related IDs, `basedOn`, and heterogeneous pointers; arrays contain these strings.
5. Name identifier fields with `Id` (singular) or `Ids` (plural), not `Ref`, `Reference`, or `Refs`. Do not add `ifsId`.
6. Treat each concrete entity schema as one database object type; abstract `Entity` is not a database object type. If a property represents a relation to another database object/entity type, reference that entity type with `$ref`; do not embed the related object's shape inside the current entity schema.
7. If the referenced entity exists, use a JSON Schema `$ref` to that entity schema `$id`. If the referenced entity does not exist, create a basic schema for it under `ifs-standards/src/entities/<kebab-case-related-entity>/<kebab-case-related-entity>.schema.json` and then `$ref` it. The basic related-entity schema must compose `Entity` and add concrete refinements; add other fields only when supplied or approved.
8. Apply the flat entity fields rule to requested and inferred properties, including configuration data. If the intended flat fields or related entity are unclear, propose alternatives in the numbered questionnaire before writing.
9. For entity collections, plan both fields together. For a single relation, ask a concise follow-up if entity-object vs ID-string intent is ambiguous.
10. If the user answered `yes` to inference:

- Think through the entity in the IFS context.
- Add likely required fields unless contradicted by the user.
- Add useful optional fields unless contradicted by the user.
- Add useful fixed-purpose references to other entities under `ifs-standards/src/entities/`. For any inferred connection better modeled with `Relationship`, recommend it and obtain specific approval under the connection-modeling rules before applying it.
- If a useful relation targets a missing entity, create a basic related-entity schema for it and reference it.
- Keep ID fields as strings in `EntityType/ID` form, not expanded entity objects.
- Explain inferred fields and relations in the final report.

11. If the user answered `no` to inference:

- Use only inherited base fields and explicitly selected properties, including both fields for each selected entity collection. Refine `id` and `entityType` only for concrete entities.

12. If the user approved immediate creation/update and explicitly approved every proposed `Relationship` modeling choice, create or update the schema file(s). If a proposed `Relationship` choice is still pending, ask for that approval and wait before writing files.
13. If the user did not approve immediate creation/update, show the final property plan and ask for approval.

### Step 3: Create or update schema files

Only after approval:

1. Create the entity directory using kebab-case if missing.
2. Create the JSON Schema file, or update the existing schema file in place if it already exists.
3. Create any basic related-entity schema files needed for referenced entity types that do not already exist.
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
- Set `type` to `object`.
- All IFS entity schemas must use `additionalProperties: true`; never close them with `additionalProperties: false` or `unevaluatedProperties: false`.
- Every concrete schema, including basic related entities, must include `{"$ref":"https://ifs-standards.org/v0.1/schemas/entities/entity.schema.json"}` in `allOf`. Preserve existing conditional branches; keep payloads flat.
- When the user explicitly requests an abstract entity, set `"x-ifs-abstract": true` at the schema root. Do not enforce a concrete `id` prefix or a fixed `entityType` discriminator. Abstract entities are for inheritance, not direct instantiation.
- `Entity` is abstract (`x-ifs-abstract: true`), with a generic ID pattern and no fixed discriminator; never generate a resource/table for it or edit it unless requested.
- Convert collected properties into valid JSON Schema `properties`.
- For entity-object references, prefer absolute `$ref` values matching schema `$id`, not relative file paths. Example: `"$ref": "https://ifs-standards.org/v0.1/schemas/entities/permission.schema.json"`.
- For entity collections, follow the paired fields rule above. Before generation, verify both fields, their requiredness, read-only status, and `x-ifs-expands` pairing. After generation, check that expanded item references match the ID target types.
- For single entity-object properties, use direct `$ref`. Example: `"owner": { "$ref": "https://ifs-standards.org/v0.1/schemas/entities/member.schema.json" }`.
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
- If a referenced concrete entity is missing, create its basic schema before generation using the same base composition and concrete refinements.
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
- Any inferred fields or relations
- Any missing related entities created as basic schemas
- `pnpm --filter ifs-standards entities` result
