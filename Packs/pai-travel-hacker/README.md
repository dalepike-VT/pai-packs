---
name: pai-travel-hacker
pack-id: pai-travel-hacker
version: "1.0.0"
author: Dale Pike
type: skill
platform: agnostic
tier: Production
license: MIT
description: >
  Travel cost comparison with Amadeus GDS integration.
  Compares total trip costs (airfare + lodging), finds multi-city stopover deals,
  and builds side-by-side destination reports.
prerequisites:
  - python3
  - amadeus-python-sdk
api_keys:
  - AMADEUS_CLIENT_ID
  - AMADEUS_CLIENT_SECRET
---

# pai-travel-hacker

A skill that turns your AI agent into a travel hacking assistant. It searches live flight and hotel data via the Amadeus GDS, compares total trip costs (airfare + lodging), and finds multi-city stopover deals.

## What It Does

Two core workflows:

1. **Compare Trips** - Side-by-side cost comparison of two destinations. "Krakow vs Mexico City for a week in October" produces a table with flights, hotels, and total cost for each.

2. **Stopover Hack** - Multi-city routing with deliberate stopovers. "Fly to Hong Kong with 3 days in Istanbul" finds routings through airline hub cities that offer free stopover programs, then prices out the hotels.

It also handles simple lookups ("How much to fly to Lisbon in November?") without a workflow.

## Usage Examples

- "Compare flying to Krakow vs Mexico City in mid-October for about a week"
- "Find me a flight to Hong Kong with a 2-3 day stopover in Istanbul around October 15-25"
- "How much are flights to Lisbon in November?"

## Domain Knowledge

Built-in knowledge about:

- **Airline stopover programs** - Turkish Airlines (IST), Icelandair (KEF), TAP Portugal (LIS), Emirates (DXB), Singapore Airlines (SIN)
- **Virtual interlining** - Booking separate one-way tickets on different airlines
- **Multi-city routing** - Open-jaw itineraries that enable stopovers

## API Requirements

Uses the [Amadeus Self-Service APIs](https://developers.amadeus.com) (free tier):

- **Cost:** Free. No credit card required.
- **Rate limits:** 10 requests/second on free tier
- **Endpoints:** Flight Offers Search, Hotel List by City, Hotel Offers Search

To get credentials:
1. Sign up at https://developers.amadeus.com
2. Create an app in your dashboard
3. Copy the Client ID and Client Secret

## Prerequisites

- Python 3 with the `amadeus` package (`pip install amadeus` or `uv pip install amadeus`)
- Amadeus API credentials (free)

## License

MIT
