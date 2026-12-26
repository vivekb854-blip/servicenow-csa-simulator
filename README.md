# CSA Study Desk

Practice ServiceNow Certified System Administrator concepts in your browser. No account, installation or paid subscription required.

**[Start practicing](https://vivekb854-blip.github.io/servicenow-csa-simulator/)** · [Pick a starter task](START_HERE.md) · [Contributing guide](CONTRIBUTING.md)

## How to study

- **Have ten minutes?** Pick a domain for a ten-question practice round. Check each answer to see the explanation.
- **Preparing for a full sitting?** Start a 60-question, 90-minute mock. Flag uncertain answers, revisit them using the question grid and submit for a domain breakdown. The timer continues after you close the tab.
- **Reviewing mistakes?** Retry missed concepts or open a flashcard deck. A correct retry removes the concept from your review list.

The dashboard saves scores and unfinished sessions in browser storage on this device. Clearing site data removes that history. Use one tab per session.

## What is covered?

The bank contains 192 concepts. Each can appear as a scenario, a reverse lookup or a two-answer matching exercise. That gives 576 prompt variants. Each mock samples 60 different primary concepts. Select both correct answers for credit on matching exercises.

| Domain | Blueprint weight | Questions per mock |
| --- | ---: | ---: |
| Platform Overview and Navigation | 7% | 4 |
| Instance Configuration | 10% | 6 |
| Configuring Applications for Collaboration | 20% | 12 |
| Self Service & Automation | 20% | 12 |
| Database Management and Platform Security | 30% | 18 |
| Data Migration and Integration | 13% | 8 |

Independent, unofficial study aid. The distribution approximates the [ServiceNow CSA blueprint](https://learning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554). Practice results cannot predict certification outcomes. Community review of content is welcome.

## Help improve a question

Find one unclear prompt? [Open a report](https://github.com/vivekb854-blip/servicenow-csa-simulator/issues/new) with the domain, exact simulator wording, suggested correction and an official documentation link. Please leave out personal details, customer data and real exam material.

You can also [choose a small project](START_HERE.md) and send a pull request. Content reviewers, accessibility testers and first-time contributors are welcome.

## Run locally

Download or clone the repository and open **index.html** in a browser. There are no build steps. With Node.js 20 or newer, run the scoring and question-bank checks from the repository folder.

~~~sh
node test.cjs
~~~

See the [contribution guide](CONTRIBUTING.md) for the data format and manual checks. Released under the [MIT license](LICENSE).
