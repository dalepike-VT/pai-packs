# Workflow: Stopover Hack

Multi-city routing with a deliberate multi-day stopover to visit two cities
for roughly the price of one.

## Steps

### 1. Confirm Route and Suggest Hubs
- Identify origin, final destination, and desired stopover region
- Suggest hub cities from SKILL.md domain knowledge (airline stopover programs)
- Confirm dates and stopover duration (typically 2-4 nights)
- Default origin: {{HOME_AIRPORT}}

### 2. Search Multi-City Routing

```bash
python .claude/skills/TravelHacker/Tools/TravelTools.py search-multi-city \
  --segments "[ORIGIN],[STOPOVER],[DATE1];[STOPOVER],[FINAL],[DATE2];[FINAL],[ORIGIN],[DATE3]"
```

If the user wants to compare multiple stopover cities, run searches in parallel
for each candidate.

### 3. Parse Itinerary
From the results, extract:
- Per-leg flight details (carrier, duration, stops)
- Per-leg pricing where available
- Total combined price
- Layover and stopover durations

### 4. Search Hotels (parallel)
Search hotels for both the stopover city and the final destination:

```bash
python .claude/skills/TravelHacker/Tools/TravelTools.py search-hotels \
  --city-code [STOPOVER_CODE] --check-in [STOPOVER_ARRIVE] --check-out [STOPOVER_DEPART]
```

```bash
python .claude/skills/TravelHacker/Tools/TravelTools.py search-hotels \
  --city-code [FINAL_CODE] --check-in [FINAL_ARRIVE] --check-out [FINAL_DEPART]
```

### 5. Baseline Comparison (optional but recommended)
Search a direct round-trip for cost comparison:

```bash
python .claude/skills/TravelHacker/Tools/TravelTools.py search-flights \
  --origin [ORIGIN] --destination [FINAL] --departure [DATE1] --return [DATE3]
```

This lets the user see the true cost of the stopover: how much extra (if any)
they pay for the additional city.

### 6. Render Journey Timeline
- Use the Stopover Timeline template from SKILL.md
- Show each leg with dates, flights, and costs
- Show hotels for each city
- Present the grand total alongside the baseline direct flight cost
- Highlight the value proposition (e.g., "3 days in Istanbul for $120 more")

## Notes
- Turkish Airlines IST stopovers are often the best value for European/Asian routing
- For budget-conscious routing, check if the stopover city has a low-cost carrier leg from a nearby hub (e.g., Ryanair from a European city)
- Stopover duration sweet spot: 2-3 nights balances exploration vs. added hotel cost
