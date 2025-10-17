# SoloLevelUp Backend API

Backend API server for the SoloLevelUp fitness platform.

## Features

- RESTful API endpoints
- User authentication (JWT ready)
- Workout management
- Nutrition tracking
- Progress monitoring
- Payment integration (Razorpay)
- Security with Helmet
- Rate limiting
- CORS enabled

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update environment variables in `.env`

## Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests

## API Endpoints

### Health Check
- `GET /` - API info
- `GET /api/health` - Health check

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create user

### Workouts
- `GET /api/workouts` - Get all workouts
- `POST /api/workouts` - Create workout

### Nutrition
- `GET /api/nutrition` - Get nutrition data
- `POST /api/nutrition` - Create nutrition entry

### Progress
- `GET /api/progress` - Get user progress

### Payments
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (to be connected)
- **Authentication:** JWT (to be implemented)
- **Payment:** Razorpay
- **Security:** Helmet, CORS, Express Rate Limit
- **Utilities:** Morgan (logging), Compression

## Next Steps

1. Connect MongoDB database
2. Implement JWT authentication middleware
3. Create database models (User, Workout, Nutrition, etc.)
4. Implement actual business logic for each endpoint
5. Add input validation with express-validator
6. Implement Razorpay payment flow
7. Add email functionality with Nodemailer
8. Write comprehensive tests

## Environment Variables

See `.env.example` for all required environment variables.

## License

MIT
