# Challenge: Search Bar Fires Excessive API Calls

Welcome to your GetIn Club Sandbox!

## The Scenario
Our product search bar fires an API request on every keystroke. For example, a user typing "wireless headphones" triggers 18 requests. This is putting a heavy load on our search API and causing rate-limit issues.

We need to debounce the input handler so that the API is called only after the user stops typing for 300ms.

## Constraints
- Do not change the `fetchSearchResults` function signature. Wrap it properly.
- Implement a generic `debounce(fn, delay)` helper function.
- Create a debounced version of the search handler and wire it up to the `#search-input` element's `input` event listener.

## Your Task
1. Look at `search.js` and implement the `debounce` function.
2. Update the event listener configuration so that `handleSearchInput` is debounced by `300ms` when user types in `#search-input`.
3. Commit your changes and push them to a new branch.
4. Open a Pull Request against the `main` branch.

Our automated CI/CD pipeline will grade your Pull Request instantly!
