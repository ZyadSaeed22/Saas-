# Shipment Management System

A full-stack logistics shipment management system with role-based access control.

## Features

- **User Authentication** with role-based access (Shipper, Carrier, Admin)
- **Real-time Updates** using Socket.IO
- **Interactive Maps** for shipment tracking with Google Maps
- **Responsive UI** built with React and Tailwind CSS
- **RESTful API** built with Node.js and Express
- **MongoDB** database with Mongoose ODM
- **Docker** containerization for easy deployment

## System Architecture

### Backend

- **Node.js + Express**: RESTful API
- **MongoDB + Mongoose**: Database with GeoJSON support
- **JWT**: Authentication and authorization
- **Socket.IO**: Real-time updates
- **Joi**: Request validation

### Frontend

- **React**: UI components and state management
- **React Router**: Navigation
- **Tailwind CSS**: Styling
- **Google Maps API**: Map integration
- **Socket.IO Client**: Real-time updates
- **Axios**: API requests

## Setup Instructions

### Prerequisites

- Docker and Docker Compose
- Google Maps API key

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd shipment-management-system
   ```

2. Create an `.env` file in the root directory based on `.env.example`:

   ```bash
   cp .env.example .env
   ```

3. Update the `.env` file with your configuration:

   - Generate a secure JWT_SECRET
   - Set your ADMIN_SECRET_KEY for admin registration
   - Add your Google Maps API key (VITE_GOOGLE_MAPS_API_KEY)

4. Build and start the containers:

   ```bash
   docker-compose up -d
   ```

5. The application will be available at:
   - Frontend: http://localhost
   - Backend API: http://localhost/api
   - MongoDB: localhost:27017

## Usage

### User Roles

1. **Shipper**

   - Create shipment requests
   - View own shipments and their status
   - Track shipments on the map

2. **Carrier**

   - View available shipments
   - Accept shipments and update their status
   - Update current location during transit

3. **Admin**
   - Manage all shipments and users
   - View all shipments on the map
   - Access advanced features

### API Endpoints

#### Authentication

- `POST /api/auth/register`: Register as shipper or carrier
- `POST /api/auth/register-admin`: Register as admin (requires admin secret key)
- `POST /api/auth/login`: Login and get JWT token

#### Shipments

- `POST /api/shipments`: Create new shipment (shipper only)
- `GET /api/shipments`: Get shipments based on role
- `GET /api/shipments/:id`: Get shipment details
- `PATCH /api/shipments/:id/status`: Update shipment status (carrier only)

## Development

To run the application in development mode:

1. Start the backend:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

2. Start the frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## License

MIT
