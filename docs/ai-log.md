## AI Test Script Review

### Prompt

Act as a Senior QA Automation Engineer. Review my entire test scripts. Inspect the actual code and identify every gap, weakness, inconsistency, implementation issue, and poor automation practice.

**Focus areas:**

- **Code quality:** Readability, maintainability, duplication, and naming conventions.
- **Playwright:** Locators, assertions, waits, test independence, and Page Object Model implementation.
- **API automation:** Status codes, response validation, assertions, negative scenarios, and error handling.
- **Test data:** Hard-coded values, unreliable test data, and unnecessary dependencies.
- **Configuration:** Environment variables, project structure, and configuration issues.
- **Reliability:** Flaky tests, weak assertions, and tests that can pass when functionality is broken.
- **Consistency:** Mismatches between test names, implementation, and expected results.

### Findings Table

List every identified gap using the following table:

| ID | File and line number | Category | Identified gap | Why it matters | Priority | Recommended fix |
|---|---|---|---|---|---|---|

### Final Assessment

Provide:

1. Total number of gaps identified.
2. Number of Critical, High, Medium, and Low priority findings.
3. The five most important improvements.
4. Tests with weak assertions or that create false confidence.
5. Code that is unnecessarily complicated or duplicated.
6. Overall assessment of code quality and maintainability.

### Review Rules

- Inspect all relevant files before concluding.
- Do not assume functionality works simply because a test exists.
- Support every finding with actual code evidence.
- Include exact file names and line numbers wherever possible.
- Separate confirmed defects from improvement suggestions.
- Do not invent problems or make unsupported assumptions.
- Do not modify or rewrite any code.
- If something cannot be verified, state that clearly.

**Code submitted for review:**

[Pasted test scripts here]

---

### Reflection on AI Review

**One useful point from the AI review:**
- Replace immediate `count()` checks with auto-retrying assertions.
- Verify the actual no-results message in TS-005 instead of relying on a weak assertion.

**One thing the AI got wrong:**
- The AI suggested an incorrect API endpoint. I identified the mistake by cross-checking its suggestion against the API documentation.