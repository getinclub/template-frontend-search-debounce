const searchModule = require('./search');

describe('Search Bar Debouncing', () => {
  let originalFetch;

  beforeAll(() => {
    originalFetch = global.fetch;
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve([{ id: 1, name: 'Result' }]),
      })
    );
  });

  afterAll(() => {
    global.fetch = originalFetch;
  });

  beforeEach(() => {
    document.body.innerHTML = `
      <input id="search-input" type="text" />
      <div id="search-results"></div>
    `;
    jest.useFakeTimers();
    jest.clearAllMocks();
    jest.resetModules();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should only call API once after 300ms of inactivity', () => {
    // Require module to bind the listener to JSDOM elements
    const search = require('./search');
    const input = document.getElementById('search-input');
    
    // Simulate rapid typing: "h", "he", "hel", "hell", "hello"
    const words = ['h', 'he', 'hel', 'hell', 'hello'];
    words.forEach((word) => {
      input.value = word;
      input.dispatchEvent(new Event('input'));
      jest.advanceTimersByTime(50); // Less than 300ms interval
    });

    // Currently no API requests should be sent if debounce is working
    expect(global.fetch).not.toHaveBeenCalled();

    // Advance by the remaining debounce delay
    jest.advanceTimersByTime(300);

    // Expecting only 1 fetch call with final query
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch).toHaveBeenCalledWith('/api/search?q=hello');
  });

  it('should implement a generic debounce function', () => {
    const { debounce } = require('./search');
    if (typeof debounce !== 'function') {
      throw new Error('debounce function is not exported or implemented');
    }
    const callback = jest.fn();
    const debounced = debounce(callback, 200);

    debounced('a');
    debounced('b');
    debounced('c');

    expect(callback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(200);

    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith('c');
  });

  it('should cancel previous timers on subsequent calls', () => {
    const { debounce } = require('./search');
    if (typeof debounce !== 'function') {
      throw new Error('debounce function is not exported or implemented');
    }
    const callback = jest.fn();
    const debounced = debounce(callback, 300);

    debounced();
    jest.advanceTimersByTime(150);
    debounced();
    jest.advanceTimersByTime(150);
    expect(callback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(150);
    expect(callback).toHaveBeenCalledTimes(1);
  });
});
