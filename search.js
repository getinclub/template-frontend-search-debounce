// Current implementation
// DO NOT change fetchSearchResults
function fetchSearchResults(query) {
  console.log(`🔍 Fetching results for: ${query}`);
  // Actual API call happens here
  return fetch(`/api/search?q=${encodeURIComponent(query)}`)
    .then(res => res.json());
}

// Search input handler
// This is called on every keystroke — FIX IT
function handleSearchInput(event) {
  const query = event.target.value;
  if (query.length > 0) {
    fetchSearchResults(query)
      .then(results => renderResults(results));
  }
}

// Mock renderResults for DOM updates
function renderResults(results) {
  const container = document.getElementById('search-results');
  if (container) {
    container.innerHTML = JSON.stringify(results);
  }
}

// TODO: Implement debounce function
function debounce(fn, delay) {
  // Your code here
}

// TODO: Create debounced version of handleSearchInput
// Replace the event listener below
const searchInput = typeof document !== 'undefined' ? document.getElementById('search-input') : null;
if (searchInput) {
  searchInput.addEventListener('input', handleSearchInput);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    fetchSearchResults,
    handleSearchInput,
    debounce,
    renderResults
  };
}
