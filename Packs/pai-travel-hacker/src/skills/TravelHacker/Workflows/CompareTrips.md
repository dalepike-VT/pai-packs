# Workflow: Compare Trips

Side-by-side cost comparison of two destinations including flights and hotels.

## Steps

### 1. Resolve Parameters
- Extract both destination cities from the user's request
- Resolve city names to IATA codes (use domain knowledge in SKILL.md for common codes)
- Confirm travel dates and duration
- Default origin: {{HOME_AIRPORT}}

### 2. Search Flights (parallel)
Run both searches simultaneously:

```bash
python .claude/skills/TravelHacker/Tools/TravelTools.py search-flights \
  --origin {{HOME_AIRPORT}} --destination [CITY_A_CODE] --departure [DATE] --return [RETURN_DATE]
```

```bash
python .claude/skills/TravelHacker/Tools/TravelTools.py search-flights \
  --origin {{HOME_AIRPORT}} --destination [CITY_B_CODE] --departure [DATE] --return [RETURN_DATE]
```

### 3. Extract Flight Winners
From each result set, identify the best option balancing price and travel time.
Note the exact departure/arrival dates for hotel searches.

### 4. Search Hotels (parallel)
Using the flight dates from Step 3:

```bash
python .claude/skills/TravelHacker/Tools/TravelTools.py search-hotels \
  --city-code [CITY_A_CODE] --check-in [ARRIVAL_DATE] --check-out [DEPARTURE_DATE]
```

```bash
python .claude/skills/TravelHacker/Tools/TravelTools.py search-hotels \
  --city-code [CITY_B_CODE] --check-in [ARRIVAL_DATE] --check-out [DEPARTURE_DATE]
```

### 5. Synthesize and Present
- Calculate totals: flight + hotel for each destination
- Render comparison table using the template from SKILL.md
- Include a recommendation with brief rationale
- Note any trade-offs (travel time, number of stops, hotel quality)

## Notes
- If the user mentions flexible dates, search a few date combinations and present the best
- If one destination requires significantly more travel time, note the time cost alongside the dollar cost
- Always show the per-night hotel rate alongside the total so the user can adjust stay length
