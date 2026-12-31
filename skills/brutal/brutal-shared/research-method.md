# Research Method

Use this reference when preparing, performing, or resuming item research.
The calling skill supplies the confirmed outline, field definitions, output
directory, date range, and report behavior.

## Prepare And Resume

Read `outline.yaml`, `fields.yaml`, and existing `progress.yaml`. Work through
items in outline order. Resolve each item's result path using its recorded slug,
or replace spaces with underscores and remove special characters from its name.
Ensure each item has a distinct, nonempty filename before writing; disambiguate
collisions with the item's outline position and record the slug in progress.

Reconcile each saved JSON result against its outlined item and required fields.
A result counts as completed only when it parses, contains every required field,
and lists uncertain fields in an `uncertain` array. Accept the existing flat or
category-nested structures used by the report generator. Keep valid results;
retry missing, malformed, or incomplete results. File existence and old progress
labels alone do not prove completion.

Maintain `progress.yaml` with overall `status`, `started`, `total_items`, and
an `items` entry for every outlined item containing `name`, `slug`, and
`status`. Preserve useful existing metadata. Item states are `pending`,
`in_progress`, `completed`, or `failed`; record a concise reason for failures.
Saved valid results determine completion after interruption.
Use overall status `in_progress` while researching the remaining items.

## Research One Item

1. Set the item to `in_progress` and save progress.
2. Read its complete outline entry and field definitions. Select the relevant
   search strategies below and develop varied queries using names, technical
   terms, versions, and dates. Search and inspect sources directly.
3. Prefer primary sources for factual claims. Check publication dates and
   versions, compare independent evidence, and distinguish verified facts from
   inference or uncertainty. Preserve supporting source links in the result.
4. Write the item's JSON using the defined fields and detail levels. Keep field
   values in English. Mark uncertain values with `[uncertain]` and list every
   uncertain field in the `uncertain` array.
5. Read the written JSON back and validate parsing, required fields, uncertainty
   coverage, and item identity. Correct invalid output before marking complete.
6. Save the item as `completed` in progress, then proceed to the next item.
   If research cannot be completed, save `failed` with the missing evidence or
   access problem and continue the other items. A shared access failure that
   prevents further research should be reported with resumable progress.

Set overall status to `completed` only when every outlined item validates;
otherwise use `partial` after the pass. Reports based on partial research must
identify missing items and coverage limits.

## Search Strategies

Choose the strategies relevant to the topic.

### GitHub Debug Strategy

**Trigger**: Software bugs, error debugging, issue lookup, version-specific problems

**Sources**: GitHub Issues (open and closed)

**Query Strategy**:
- Search for exact error messages in quotes
- Look for issue templates that match the problem pattern
- Find workarounds, not just explanations
- Check if it's a known bug with existing patches or PRs
- Look for similar issues even if not exact matches
- Identify if the issue is version-specific
- Search for both the library name + error and more general descriptions
- Check closed issues for resolution patterns

### General Web Strategy

**Trigger**: General information, news, product comparisons, best practices

**Sources**:
- Reddit (r/programming, r/webdev, r/javascript, topic-specific subreddits) - real-world experiences
- Official documentation and changelogs - authoritative information
- Blog posts and tutorials - detailed explanations
- Hacker News - high-quality technical discourse
- Dev.to - developer community with technical articles
- Medium - technical blog platform with in-depth articles
- Discord - official discussion channels for open source projects
- X/Twitter - technical announcements and discussions from developers

**Query Strategy**:
- Look for official recommendations first
- Cross-reference with community consensus
- Find examples from production codebases
- Identify anti-patterns and common pitfalls
- Note evolving best practices and deprecated approaches
- Create structured comparisons with clear criteria
- Find real-world usage examples and case studies
- Look for performance benchmarks and user experiences
- Identify trade-offs and decision factors
- Consider scalability, maintenance, and learning curve

### Academic Papers Strategy

**Trigger**: Paper search, academic research, algorithm fundamentals

**Sources**:
- Google Scholar (scholar.google.com) - comprehensive academic search engine
- arXiv (arxiv.org) - preprints in physics, math, CS, and related fields
- Hugging Face Papers (huggingface.co/papers) - trending ML/AI papers with community upvotes
- bioRxiv (biorxiv.org) - preprints in biology and life sciences
- ResearchGate (researchgate.net) - academic social network with papers and author profiles
- Semantic Scholar (semanticscholar.org) - AI-powered academic search
- ACM Digital Library and IEEE Xplore - CS and engineering papers

**Query Strategy**:
- Use Google Scholar as primary source with advanced search operators
- Search by author names, paper titles, DOI numbers, institutions, and publication years
- Use quotation marks for exact titles and author name combinations
- Include year ranges to find seminal works and recent publications
- Look for related papers and citation patterns to identify seminal works
- Search for preprints on arXiv, bioRxiv, and institutional repositories
- Check author profiles and ResearchGate for publications and PDFs
- Identify open-access versions and legal paper download sources
- Track citation networks to understand research evolution
- Note impact factors, h-index, and citation counts for relevance assessment
- Search for conference proceedings, journals, and workshop papers

### Stack Overflow Strategy

**Trigger**: Programming Q&A, code implementation, API usage

**Sources**:
- Stack Overflow and other Stack Exchange sites - technical Q&A
- Technical forums and discussion boards - community wisdom

**Query Strategy**:
- Search for exact error messages and API signatures
- Look for accepted answers and highly-voted alternatives
- Check for version-specific solutions and deprecated approaches
- Cross-reference with official documentation
- Note common pitfalls mentioned in answers
