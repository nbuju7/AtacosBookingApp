# Plan: Airport Booking App (Atacos) - Architecture & UX

## Context
We are architecting "Atacos", an airport taxi booking platform. The initial target is 100 users, with a design and UX philosophy inspired by AllRide Cab and GO (Japan Taxi), focusing on simplicity, efficiency, and airport-transfer specific needs (flight tracking, luggage capacity, clear meeting points). 

This service will exclusively serve Julius Nyerere International Airport (JNIA) in Dar es Salaam, Tanzania, focusing on arrivals at the International Terminal and transporting passengers to various locations throughout the city. 

**Key Functionality:**
- **Company/Driver Onboarding:** Airport taxi companies and individual drivers can register their profiles and vehicles (with details like vehicle type, capacity, and photos).
- **Passenger Choice:** Passengers can book directly through a company or view available vehicles across companies, filtering by vehicle type and real-time availability.

The system will handle passengers from multiple international airlines.
## Architecture Strategy
- **Scalability:** Built for 100 users initially but architected with horizontal scalability in mind.
- **Service Segregation:** Clear separation between User, Driver, and Admin services.
- **Airport Focus:** Integrating features like flight number entry and real-time flight tracking to adjust pickup times.

## UX Principles (Inspired by GO and AllRide)
- **User Section:** Minimalistic booking form (3-clicks to book), clear airport terminal meeting point instructions.
- **Driver Section:** Simplified "Job Card" UI – focus on pickup/dropoff instructions, flight status, and route navigation.
- **Admin Section:** Operational dashboard with a "Traffic Light" system for critical alerts (e.g., missed pickups, late drivers).

## Architecture Strategy
- **Scalability:** Built for 100 users initially but architected with horizontal scalability in mind.
- **Service Segregation:** Clear separation between User, Driver, and Admin services.
- **Airport Focus:** Integrating features like flight number entry and real-time flight tracking to adjust pickup times.
 Critical Files to Modify
- `src/app/App.jsx` (Routing and Layout updates)
- `src/components/BookingForm.jsx` (New component for airport booking)
- `src/pages/FlightTracking.jsx` (Integration for flight status)

## Verification
- Run local development server.
- Perform an end-to-end booking flow: User (Book) -> Admin (Assign) -> Driver (View Job/Complete).
- Verify the UX flow meets airport transfer standards (flight integration and meeting instructions).

---

## Next Steps
- Implement the baseline architecture as defined.
- Design and implement the "Airport Booking" UI component.
