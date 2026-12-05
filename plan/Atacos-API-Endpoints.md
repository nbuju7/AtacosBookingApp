## Atacos API Endpoints

### Overview
This document outlines the RESTful API endpoints required for the Atacos platform, organized by functional areas. All endpoints will use JSON formatting and require authentication where noted.

---

### Authentication (Base: `/auth`)
1. **POST /auth/login**
   - **Description:** Passenger/Driver/Company login
   - **Request:** { email, password }
   - **Response:** { token, userType, userId }

2. **POST /auth/register**
   - **Description:** Company/Driver registration
   - **Request:** { companyDetails/driverDetails }
   - **Response:** { success, userId }

---

### Company Management (Base: `/companies`)
1. **POST /companies**
   - **Description:** Create new company profile
   - **Auth:** Admin only
   - **Request:** { name, email, phone, address }
   - **Response:** { companyId }

2. **GET /companies/{id}**
   - **Description:** Get company details
   - **Response:** { id, name, email, vehicleCount }

---

### Driver Management (Base: `/drivers`)
1. **POST /drivers**
   - **Description:** Register new driver under a company
   - **Request:** { companyId, name, email, phone, vehicleType, capacity }
   - **Response:** { driverId }

2. **PATCH /drivers/{id}/status**
   - **Description:** Update driver availability
   - **Request:** { status: "active/inactive" }
   - **Response:** { success }

---

### Vehicle Management (Base: `/vehicles`)
1. **POST /vehicles**
   - **Description:** Add vehicle to driver's fleet
   - **Request:** { driverId, type, capacity, photos }
   - **Response:** { vehicleId }

2. **GET /vehicles/available**
   - **Description:** List available vehicles (passenger-facing)
   - **Query Params:** ?type=sedan&capacity=4
   - **Response:** [ { id, type, capacity, location } ]

---

### Booking System (Base: `/bookings`)
1. **POST /bookings**
   - **Description:** Create new booking
   - **Request:** { passengerId, vehicleId, pickupTime, dropoffLocation, flightNumber }
   - **Response:** { bookingId, fare }

2. **GET /bookings/{id}**
   - **Description:** Check booking status
   - **Response:** { id, status, driverDetails, vehicleDetails }

---

### Next Steps
1. **Implementation:** Develop endpoints in Node.js/Express or Python/Django.
2. **Testing:** Create Postman collection for validation.
3. **Documentation:** Publish API specs using Swagger/OpenAPI.