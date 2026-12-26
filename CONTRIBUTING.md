# Contributing to CSA Study Desk

Open index.html in a browser. No install or account is required. Use a fresh browser profile for testing to keep your study scores separate.

## First contributions

- Review a confusing answer against public ServiceNow documentation and link the source in your pull request.
- Improve keyboard navigation or small-screen layout. Include the steps to reproduce the issue.
- Suggest an original practice scenario with an explanation of why the closest alternative is wrong.

## Question bank

In index.html the data block has six domains separated by a line containing #. Each line uses Term|Task|Explanation. Keep related terms in groups of six because distractors come from the same group. Add a full group at a time. Keep terms unique and stable because local progress uses them as keys. Use plain text only, with no markup, code, backticks or delimiters inside fields. Do not include real exam questions, copied practice banks, private instance data or credentials.

## Verification

Run node test.cjs with Node 20 or newer from the repository root. Update the expected concept count when adding groups. Also check a single choice, a two-choice prompt, a flashcard, a reload during a mock and both color themes. Tests check structure and scoring. Human review is required for accuracy and ambiguous distractors.

Fork the project, create a branch and open a pull request explaining what changed and how you tested it. Keep each change focused.
