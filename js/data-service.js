/**
 * Data Service
 * Fetches mock JSON data using fetch() API.
 * Simulates network requests with artificial delays.
 * 
 * Demonstrates: fetch(), async/await, Promises, try/catch, error handling
 */

// Base path to data directory (adjust if served from different root)
const DATA_PATH = './data';

/**
 * Simulate network delay to make the app feel realistic.
 * Demonstrates: Promise
 * 
 * @param {number} ms - Delay in milliseconds
 * @returns {Promise<void>}
 */
function delay(ms = 500) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Fetch JSON data from a file with simulated network delay.
 * Demonstrates: async/await, fetch(), try/catch/finally
 * 
 * @param {string} filename - JSON filename (e.g., 'flights.json')
 * @returns {Promise<any>} Parsed JSON data
 * @throws {Error} If fetch fails
 */
async function fetchData(filename) {
  try {
    // Simulate network latency
    await delay(300 + Math.random() * 400);

    const response = await fetch(`${DATA_PATH}/${filename}`);

    if (!response.ok) {
      throw new Error(`Failed to load ${filename}: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error(`DataService Error: ${error.message}`);
    throw error; // Re-throw so calling code can handle it
  }
}

/**
 * Load all flights data.
 * @returns {Promise<Array>}
 */
export async function loadFlights() {
  return await fetchData('flights.json');
}

/**
 * Load all airports data.
 * @returns {Promise<Array>}
 */
export async function loadAirports() {
  return await fetchData('airports.json');
}

/**
 * Load all airlines data.
 * @returns {Promise<Array>}
 */
export async function loadAirlines() {
  return await fetchData('airlines.json');
}

/**
 * Load all data at once (flights + airports + airlines).
 * Demonstrates: Promise.all() for parallel fetching
 * 
 * @returns {Promise<{flights: Array, airports: Array, airlines: Array}>}
 */
export async function loadAllData() {
  const [flights, airports, airlines] = await Promise.all([
    loadFlights(),
    loadAirports(),
    loadAirlines()
  ]);
  return { flights, airports, airlines };
}
