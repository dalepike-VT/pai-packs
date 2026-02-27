### Travel Hacker Agent (THA) Prospectus

**Objective:** To build a command-line AI agent capable of executing complex "what-if" travel scenarios, optimizing for multi-day stopovers, and comparing total combined costs (airfare + lodging) across disparate global destinations.

---

### 1. System Architecture

The system operates on a tool-calling architecture, relying on an LLM to interpret natural language requests, execute Python scripts to query live travel APIs, and compile the JSON responses into readable Markdown reports.

**Execution Environment Options:**

* **Primary:** Claude Code (Native MCP). Operates directly in the terminal, writing and executing sandboxed `requests` scripts on the fly using API keys stored in local environment variables.
* **Alternative (Self-Hosted):** If you prefer to avoid direct Anthropic API costs, the agent logic can be structured as a LangGraph or PydanticAI script that routes its reasoning calls through the LiteLLM gateway on your existing `tlos-openwebui-testbed` Google Cloud VM.

### 2. API Data Layer

The agent requires two distinct data pipelines to calculate the total combined friction of a trip.

| Component | Provider | Purpose | Key Parameters |
| --- | --- | --- | --- |
| **Flights** | Kiwi.com Tequila API | Virtual interlining, stopover hacking, and finding multi-city route anomalies. | `fly_from`, `fly_to`, `date_from`, `date_to`, `nights_in_dst_from` |
| **Hotels** | SerpApi (Google Hotels) | Aggregating total stay costs and filtering boutique properties by proximity. | `q`, `check_in_date`, `check_out_date`, `currency`, `gl` |

### 3. Core Tools & Endpoints

To fulfill the scenarios, the agent will dynamically interact with the following API endpoints.

**Flight Tools (Tequila API)**

* **Search API (`/v2/search`):** Used for standard A-to-B or disparate comparison queries (e.g., checking ROA/IAD to Krakow vs. ROA/IAD to Mexico City).
* **Nomad API (`/v2/nomad`):** The engine for the "two cities for the price of one" hack. The agent passes a list of desired locations and the duration to stay in each, and the API calculates the cheapest routing order (e.g., forcing a 3-day layover in a European hub on the way to Asia).

**Hotel Tools (SerpApi)**

* **Google Hotels Search (`engine=google_hotels`):** Retrieves the aggregated nightly rates and total stay prices.
* *Agent Query Logic:* The agent will dynamically construct the `q` parameter to target specific preferences (e.g., `q="boutique hotels near architecture and museums in Istanbul"`).


* **Google Hotels Property Details (`property_token`):** Used secondarily if the agent needs to extract specific amenities or deep-dive reviews for top-tier properties before adding them to the final report.

### 4. Anticipated Workflows

#### Workflow A: The Disparate Comparison

**Goal:** Compare the total cost of two completely different trips within a set timeframe.

1. **Ingestion:** The user defines the timeframe, home airport (e.g., ROA or IAD), and two distinct options (4 nights in Krakow vs. 8 nights in Mexico City).
2. **Flight Execution:** The agent pings the Tequila `/v2/search` endpoint for both routes, extracting the cheapest overall fares and travel durations.
3. **Lodging Execution:** The agent parses the exact arrival and departure dates from the flight JSON and pipes them into the SerpApi Google Hotels endpoint for both cities.
4. **Synthesis:** The agent combines the lowest viable flight + hotel combinations for both destinations and outputs a cost-comparison table to the terminal.

#### Workflow B: The Multi-City Stopover Optimization

**Goal:** Maximize a trip by finding a free or heavily discounted multi-day layover (similar to a Turkish Airlines routing to Hong Kong).

1. **Ingestion:** The user defines the ultimate destination and the desired stopover region (e.g., "Find a flight to Hong Kong with a 2-3 day layover in a major European city").
2. **Nomad Execution:** The agent uses the Tequila Nomad API to test various hub cities (Istanbul, Frankfurt, London) as mandatory multi-day stops, filtering for routings that are cheaper than direct flights.
3. **Lodging Execution:** The agent queries Google Hotels for the 2-3 night stay in the stopover city and the remainder of the stay in the final destination.
4. **Synthesis:** The agent outputs an itinerary detailing the exact flight legs, total travel time, and combined lodging costs for both the stopover and the main destination.

---

Would you like me to generate the initialization script that registers the exact Python functions and parameter schemas for the agent to use with the Tequila and SerpApi endpoints?
