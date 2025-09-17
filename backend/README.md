# Shipment Management System Backend

A logistics shipment management system with role-based access for shippers, carriers, and admins.

## System Architecture

This system follows a modular architecture with:

- **Authentication System**: JWT-based with role-based access control
- **Socket.IO Integration**: Real-time updates for shipment status and location
- **GeoJSON**: Location tracking and geospatial queries
- **Validation**: Request validation with Joi schemas
- **Error Handling**: Centralized error handling with custom error classes

## Features

- User authentication with role-based access control
- Shipment creation and management
- Real-time shipment status updates with Socket.IO
- GeoJSON location tracking
- Secure API with JWT authentication

## Setup

1. Clone the repository
2. Install dependencies:

```
npm install
```

3. Create a `.env` file in the root directory with the following variables:

```
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/shipment-system

# JWT Authentication
JWT_SECRET=your_jwt_secret_key_here
JWT_LIFETIME=30d

# Admin Registration
ADMIN_SECRET_KEY=your_admin_secret_key_here

# Client URL for CORS
CLIENT_URL=http://localhost:5173
```

4. Start the development server:

```
npm run dev
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register as shipper or carrier
- `POST /api/auth/register-admin` - Register as admin (requires admin secret key)
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user info

### Shipments

- `POST /api/shipments` - Create new shipment (shipper only)
- `GET /api/shipments` - Get shipments (filtered by role)
- `GET /api/shipments/:id` - Get single shipment details
- `PATCH /api/shipments/:id/status` - Update shipment status (carrier only)
- `GET /api/shipments/distance` - Find shipments by distance (admin only)

## User Roles

### Shipper

- Create shipment requests
- View own shipments

### Carrier

- View available shipments
- Update shipment status

### Admin

- Manage all shipments
- Manage all users
- Access advanced features
