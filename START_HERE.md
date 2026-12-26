# Choose a first contribution

Pick one task that interests you. [Search existing issues](https://github.com/vivekb854-blip/servicenow-csa-simulator/issues) first. If someone is already working on it, coordinate in the issue. To start a new discussion, use a task link below and describe your proposed change. You can also submit a focused pull request directly.

## Content review

### [Clarify access control examples](https://github.com/vivekb854-blip/servicenow-csa-simulator/issues/new?title=Clarify+access+control+examples)

In index.html, locate the Field read ACL and Field write ACL entries. Improve the explanations with a short example where a user can view a value but cannot edit it. Distinguish record access from field access. Link the official documentation you checked in your pull request.

### [Explain coalescing with a sample import](https://github.com/vivekb854-blip/servicenow-csa-simulator/issues/new?title=Explain+coalescing+with+a+sample+import)

Use fictional employee IDs to show one matching and one new row in the Coalesce explanation. State the assumptions about the transform map and cite official documentation. Check that the explanation fits a mobile flashcard.

## Interface improvements

### [Announce the selected question to keyboard users](https://github.com/vivekb854-blip/servicenow-csa-simulator/issues/new?title=Improve+question+focus+for+keyboard+users)

After Next, Back or a question-grid jump, move focus to the new question heading. Do not steal focus during timer ticks or option selection. Test with only the keyboard and document the browser and steps.

### [Make long matching answers easier to review](https://github.com/vivekb854-blip/servicenow-csa-simulator/issues/new?title=Separate+matching+answers+in+review)

In explain(), display each correct pairing on a separate line. Keep single-answer feedback compact. Verify both themes at 360px width and include a screenshot using sample data.

## Automated tests

### [Test resuming a timed exam](https://github.com/vivekb854-blip/servicenow-csa-simulator/issues/new?title=Test+timed+exam+resume)

In test.cjs, save a selected answer, current position and flag. Start a fresh VM context with the same mock storage. Assert that these values and the original deadline survive reload. Avoid real waits.

### [Test incomplete multi-select answers](https://github.com/vivekb854-blip/servicenow-csa-simulator/issues/new?title=Test+partial+multi-select+submission)

Submit a mock with just one correct choice selected on a two-answer question. Assert that it earns zero credit, enters mistake review and can later be cleared with a fully correct answer. Check the recorded session total.

## Send your change

1. Fork the project and create a branch on your fork.
2. Edit only the files needed for your task. Follow [the data and testing guide](CONTRIBUTING.md).
3. Open a pull request against main. Include what you changed, why, and what you checked. Mention the issue number if one exists.
4. Respond to review comments. Please keep real exam content and private information out of public submissions.
