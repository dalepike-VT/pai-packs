#!/usr/bin/env python3
"""TravelHacker CLI - Amadeus flight and hotel search for PAI.

Pure data fetcher. All reasoning and synthesis happens in Claude Code.
Output is JSON to stdout, errors to stderr.

Usage:
    python TravelTools.py search-flights --origin ROA --destination KRK --departure 2026-10-15 --return 2026-10-22
    python TravelTools.py search-hotels --city-code KRK --check-in 2026-10-15 --check-out 2026-10-19
    python TravelTools.py search-multi-city --segments "ROA,IST,2026-10-15;IST,HKG,2026-10-18;HKG,ROA,2026-10-25"

Environment:
    AMADEUS_CLIENT_ID     - Amadeus Self-Service API client ID
    AMADEUS_CLIENT_SECRET - Amadeus Self-Service API client secret
"""

import argparse
import json
import os
import sys

from amadeus import Client, ResponseError


def get_client():
    """Create authenticated Amadeus client from environment variables."""
    client_id = os.getenv("AMADEUS_CLIENT_ID")
    client_secret = os.getenv("AMADEUS_CLIENT_SECRET")

    if not client_id or not client_secret:
        print(
            "Error: AMADEUS_CLIENT_ID and AMADEUS_CLIENT_SECRET must be set.",
            file=sys.stderr,
        )
        sys.exit(1)

    return Client(client_id=client_id, client_secret=client_secret)


def search_flights(args):
    """Search for flight offers between two airports."""
    client = get_client()

    params = {
        "originLocationCode": args.origin,
        "destinationLocationCode": args.destination,
        "departureDate": args.departure,
        "adults": args.adults,
        "currencyCode": "USD",
        "max": 5,
    }

    if args.return_date:
        params["returnDate"] = args.return_date

    try:
        response = client.shopping.flight_offers_search.get(**params)
    except ResponseError as e:
        print(f"Amadeus API error: {e}", file=sys.stderr)
        sys.exit(1)

    offers = []
    for offer in response.data:
        itineraries = []
        for itin in offer.get("itineraries", []):
            segments = []
            for seg in itin.get("segments", []):
                segments.append(
                    {
                        "departure": seg["departure"]["iataCode"],
                        "arrival": seg["arrival"]["iataCode"],
                        "departureTime": seg["departure"]["at"],
                        "arrivalTime": seg["arrival"]["at"],
                        "carrier": seg["carrierCode"],
                        "flightNumber": seg["carrierCode"] + seg["number"],
                        "duration": seg.get("duration", ""),
                    }
                )
            itineraries.append(
                {
                    "duration": itin.get("duration", ""),
                    "segments": segments,
                }
            )

        offers.append(
            {
                "price": offer["price"]["grandTotal"],
                "currency": offer["price"]["currency"],
                "itineraries": itineraries,
                "numberOfBookableSeats": offer.get("numberOfBookableSeats"),
            }
        )

    print(json.dumps(offers, indent=2))


def search_hotels(args):
    """Two-step hotel search: find hotels in city, then get offers."""
    client = get_client()

    # Step 1: Find hotel IDs in the city
    try:
        hotels_response = client.reference_data.locations.hotels.by_city.get(
            cityCode=args.city_code
        )
    except ResponseError as e:
        print(f"Amadeus API error (hotel list): {e}", file=sys.stderr)
        sys.exit(1)

    hotel_ids = [h["hotelId"] for h in hotels_response.data[:20]]

    if not hotel_ids:
        print(json.dumps([]))
        return

    # Step 2: Get offers for those hotels
    try:
        offers_response = client.shopping.hotel_offers_search.get(
            hotelIds=hotel_ids,
            checkInDate=args.check_in,
            checkOutDate=args.check_out,
            adults=args.adults,
            currency="USD",
        )
    except ResponseError as e:
        print(f"Amadeus API error (hotel offers): {e}", file=sys.stderr)
        sys.exit(1)

    properties = []
    for hotel in offers_response.data[:5]:
        hotel_info = hotel.get("hotel", {})
        offer = hotel.get("offers", [{}])[0] if hotel.get("offers") else {}
        price_info = offer.get("price", {})

        properties.append(
            {
                "name": hotel_info.get("name", "Unknown"),
                "hotelId": hotel_info.get("hotelId", ""),
                "rating": hotel_info.get("rating", "N/A"),
                "totalPrice": price_info.get("total", "N/A"),
                "currency": price_info.get("currency", "USD"),
                "checkIn": offer.get("checkInDate", args.check_in),
                "checkOut": offer.get("checkOutDate", args.check_out),
            }
        )

    print(json.dumps(properties, indent=2))


def search_multi_city(args):
    """Multi-segment flight search for stopover routing via POST."""
    client = get_client()

    # Parse segments: "ROA,IST,2026-10-15;IST,HKG,2026-10-18;HKG,ROA,2026-10-25"
    segments = []
    for seg_str in args.segments.split(";"):
        parts = seg_str.strip().split(",")
        if len(parts) != 3:
            print(
                f"Error: Each segment needs origin,destination,date. Got: {seg_str}",
                file=sys.stderr,
            )
            sys.exit(1)
        segments.append(
            {
                "id": str(len(segments) + 1),
                "originLocationCode": parts[0].strip(),
                "destinationLocationCode": parts[1].strip(),
                "departureDate": parts[2].strip(),
            }
        )

    body = {
        "originDestinations": segments,
        "travelers": [{"id": "1", "travelerType": "ADULT"}]
        * args.adults,
        "sources": ["GDS"],
        "searchCriteria": {"maxFlightOffers": 5},
    }

    # Fix traveler IDs
    for i, t in enumerate(body["travelers"]):
        t["id"] = str(i + 1)

    try:
        response = client.shopping.flight_offers_search.post(body)
    except ResponseError as e:
        print(f"Amadeus API error: {e}", file=sys.stderr)
        sys.exit(1)

    offers = []
    for offer in response.data:
        itineraries = []
        for itin in offer.get("itineraries", []):
            segments_out = []
            for seg in itin.get("segments", []):
                segments_out.append(
                    {
                        "departure": seg["departure"]["iataCode"],
                        "arrival": seg["arrival"]["iataCode"],
                        "departureTime": seg["departure"]["at"],
                        "arrivalTime": seg["arrival"]["at"],
                        "carrier": seg["carrierCode"],
                        "flightNumber": seg["carrierCode"] + seg["number"],
                        "duration": seg.get("duration", ""),
                    }
                )
            itineraries.append(
                {
                    "duration": itin.get("duration", ""),
                    "segments": segments_out,
                }
            )

        offers.append(
            {
                "price": offer["price"]["grandTotal"],
                "currency": offer["price"]["currency"],
                "itineraries": itineraries,
            }
        )

    print(json.dumps(offers, indent=2))


def main():
    parser = argparse.ArgumentParser(
        description="TravelHacker - Amadeus flight and hotel search CLI"
    )
    subparsers = parser.add_subparsers(dest="command", required=True)

    # search-flights
    flights = subparsers.add_parser("search-flights", help="Search flight offers")
    flights.add_argument("--origin", required=True, help="Origin IATA code (e.g. ROA)")
    flights.add_argument(
        "--destination", required=True, help="Destination IATA code (e.g. KRK)"
    )
    flights.add_argument(
        "--departure", required=True, help="Departure date (YYYY-MM-DD)"
    )
    flights.add_argument(
        "--return", dest="return_date", help="Return date (YYYY-MM-DD) for round-trip"
    )
    flights.add_argument("--adults", type=int, default=1, help="Number of adults")

    # search-hotels
    hotels = subparsers.add_parser("search-hotels", help="Search hotel offers")
    hotels.add_argument(
        "--city-code", required=True, help="City IATA code (e.g. KRK)"
    )
    hotels.add_argument(
        "--check-in", required=True, help="Check-in date (YYYY-MM-DD)"
    )
    hotels.add_argument(
        "--check-out", required=True, help="Check-out date (YYYY-MM-DD)"
    )
    hotels.add_argument("--adults", type=int, default=1, help="Number of adults")

    # search-multi-city
    multi = subparsers.add_parser(
        "search-multi-city", help="Multi-segment flight search"
    )
    multi.add_argument(
        "--segments",
        required=True,
        help='Segments as "origin,dest,date;origin,dest,date;..."',
    )
    multi.add_argument("--adults", type=int, default=1, help="Number of adults")

    args = parser.parse_args()

    if args.command == "search-flights":
        search_flights(args)
    elif args.command == "search-hotels":
        search_hotels(args)
    elif args.command == "search-multi-city":
        search_multi_city(args)


if __name__ == "__main__":
    main()
