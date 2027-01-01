# AfterSpend

**AfterSpend — Personal AI Expense Tracker (Educational Project)**

AfterSpend is a browser-based expense tracker that helps organize transactions, explore spending, and refine merchant categories. Its helper uses local rules and the data saved in the browser; it does not call an external AI service.

## Features

- Add an expense or paste multiple statement lines for sorting.
- Automatically categorize transactions and show prediction confidence.
- Correct categories to teach reusable merchant rules.
- Review totals, category breakdowns, and searchable transactions.
- Ask the local helper questions about spending or use it to add expenses and update categories or a budget.
- Switch between supported regions and fictional demo modes, with local sample data and category rules.
- Clear saved browser data from the app after confirming the action.

## Data and privacy

Expenses, budget settings, selected region, and learned rules are stored in this browser using `localStorage`. Data is not synced to an account or sent to a bank, external AI service, or currency API. Clearing browser site data or using another browser/device may remove or separate saved information.

Do not enter bank passwords, PINs, one-time codes, card security codes, or other sensitive credentials. The app includes local checks intended to block credential-like entries and mask some long number sequences, but these checks are not a substitute for careful handling of sensitive information.

## Educational disclaimer

AfterSpend is an educational personal-budgeting project, not professional financial, tax, investment, or legal advice. Use it for learning and personal tracking only; verify important information independently.

## Bugs and feedback

To report a bug or suggest an improvement, open an issue in this project's GitHub repository. Include the steps to reproduce the issue and what you expected to happen. Do not include passwords, account details, private transaction records, or other sensitive information in reports.
