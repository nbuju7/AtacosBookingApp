## Database Schema for Atacos Platform

### Overview
This document outlines the database schema for the Atacos platform, designed to support airport taxi services, focusing on passenger bookings, driver management, and company registration.

---

### Tables

#### 1. Companies
- **ID** (Primary Key)
- **Name**
- **Email**
- **Phone**
- **Address**
- **Vehicle Count**

#### 2. Drivers
- **ID** (Primary Key)
- **Company ID** (Foreign Key)
- **Name**
- **Email**
- **Phone**
- **Address**
- **Vehicle Type**
- **Capacity**
- **Status** (Active/Inactive)

#### 3. Vehicles
- **ID** (Primary Key)
- **Driver ID** (Foreign Key)
- **Vehicle Type**
- **Capacity**
- **Status** (Available/Booked)
- **Location**

#### 4. Bookings
- **ID** (Primary Key)
- **Passenger ID** (Foreign Key)
- **Driver ID** (Foreign Key)
- **Vehicle ID** (Foreign Key)
- **Pickup Date/Time**
- **Dropoff Date/Time**
- **Fare**
- **Status** (Pending/Completed)

---

### Relationships

- **Companies** and **Drivers:** One company can have multiple drivers.
- **Drivers** and **Vehicles:** One driver can manage multiple vehicles.
- **Vehicles** and **Bookings:** One vehicle can be booked at a time.

---

### Next Steps
1. **Database Design:** Create the tables and relationships in the database.
2. **API Integration:** Develop APIs for company/driver registration, vehicle catalog, and booking management.
3. **Testing:** Implement unit tests for individual components and integration tests for the entire system.