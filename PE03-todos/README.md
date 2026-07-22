# PE03 - todos

A React Native (Expo) todo list app built across two parts: adding todos to a list, and filtering that list by status.

# Input

The user types into a single controlled text field. Each keystroke updates state and logs the text to the terminal. Pressing Submit turns that text into a new todo. Tapping Done or Delete on a row, or an All, Active, or Complete tab, is further input that changes existing todos or the visible filter.

# Process

Submitting trims the text, rejects empty input, and appends an object holding a title, a sequential index, and `complete: false` to an immutable copy of the todos array, then clears the input. Done toggles completion for the matching index; Delete filters that index out. Choosing a tab updates a type value used to derive which todos show: all, only incomplete, or only completed. Every add, toggle, and delete is logged.

# Output

The screen shows the heading, input, Submit button, and filtered todo rows, with completed items struck through, followed by the filter tabs at the bottom. The terminal logs each input change and todos array update as evidence the state logic works.
