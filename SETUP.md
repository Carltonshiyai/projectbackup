# ArtMarket Setup Guide

## Fixed Issues

### Backend Issues Fixed:
1. ✅ **Route Registration**: Fixed missing route imports and registration in Flask app
2. ✅ **CORS Configuration**: Added proper CORS support with credentials
3. ✅ **JWT Authentication**: Fixed user lookup callback with error handling
4. ✅ **API Endpoints**: Corrected cart and wishlist API endpoint structure
5. ✅ **Model Schemas**: Fixed circular import issues in cart and wishlist models
6. ✅ **Swagger Documentation**: Properly organized API namespaces

### Frontend Issues Fixed:
1. ✅ **Authentication Endpoints**: Fixed signup/login API endpoint URLs
2. ✅ **Cart Context**: Updated to use correct API endpoints
3. ✅ **Wishlist Context**: Updated to use correct API endpoints with fallback
4. ✅ **Image Upload**: Fixed upload endpoint URL
5. ✅ **Authentication Context**: Fixed property name consistency

## Quick Start

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Setup environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Setup PostgreSQL database:**
   ```bash
   # Create database
   createdb artgallery
   
   # Run migrations
   flask db upgrade
   ```

5. **Start the backend:**
   ```bash
   python start_dev.py
   ```

   Or manually:
   ```bash
   python main.py
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the frontend:**
   ```bash
   npm run dev
   ```

## Testing

### Backend API Testing

Run the test script to verify all endpoints:
```bash
cd backend
python test_api.py
```

### Manual Testing

1. **Health Check**: http://localhost:5000/health
2. **API Documentation**: http://localhost:5000/api/docs/
3. **Frontend**: http://localhost:3000 or http://localhost:5173

## Key Features Working

### Authentication
- ✅ User registration (artist/collector roles)
- ✅ User login with JWT tokens
- ✅ Role-based access control

### Artwork Management
- ✅ Gallery view with pagination
- ✅ Artist artwork CRUD operations
- ✅ Image upload with Cloudinary
- ✅ Category filtering

### Shopping Features
- ✅ Cart functionality (add/remove/update)
- ✅ Wishlist functionality
- ✅ Order management
- ✅ Payment integration (Stripe)

### User Dashboards
- ✅ Artist dashboard with stats
- ✅ Collector dashboard
- ✅ Order tracking
- ✅ Notifications

## Environment Variables

### Backend (.env)
```
FLASK_ENV=development
SECRET_KEY=your-secret-key
JWT_SECRET_KEY=your-jwt-secret
DATABASE_URL=postgresql://user:pass@localhost:5432/artgallery
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
SENDGRID_API_KEY=your-sendgrid-key
STRIPE_SECRET_KEY=your-stripe-secret
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:5000
```

## Database Schema

The application uses PostgreSQL with the following main tables:
- `users` - User accounts with roles
- `artworks` - Artwork listings
- `carts` & `cart_items` - Shopping cart
- `wishlists` & `wishlist_items` - User wishlists
- `orders` & `order_items` - Purchase orders
- `payments` - Payment records
- `notifications` - User notifications

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Artworks
- `GET /api/artworks/` - Gallery with pagination
- `GET /api/artworks/{id}` - Single artwork details

### Artist Operations
- `GET /api/artists/artworks` - Artist's artworks
- `POST /api/artists/artworks` - Create artwork
- `PUT /api/artists/artworks/{id}` - Update artwork
- `DELETE /api/artists/artworks/{id}` - Delete artwork
- `POST /api/artists/upload-image` - Upload image

### Cart & Wishlist
- `GET /api/cart/` - Get user cart
- `POST /api/cart/` - Add to cart
- `PATCH /api/cart/{artwork_id}` - Update cart item
- `DELETE /api/cart/{artwork_id}` - Remove from cart
- `GET /api/wishlist/` - Get user wishlist
- `POST /api/wishlist/` - Add to wishlist
- `DELETE /api/wishlist/{artwork_id}` - Remove from wishlist

### Orders
- `GET /api/orders/` - Get user orders
- `POST /api/orders/` - Create order
- `GET /api/orders/{id}` - Get order details

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure PostgreSQL is running
   - Check database credentials in .env
   - Create database if it doesn't exist

2. **CORS Errors**
   - Check CORS_ORIGINS in backend .env
   - Ensure frontend URL is included

3. **Authentication Issues**
   - Check JWT_SECRET_KEY is set
   - Verify token is being sent in Authorization header

4. **Image Upload Issues**
   - Configure Cloudinary credentials
   - Check file size limits

### Development Tips

1. **Use the development startup script** for easier backend setup
2. **Check the API documentation** at `/api/docs/` for endpoint details
3. **Use the test script** to verify API functionality
4. **Check browser console** for frontend errors
5. **Check backend logs** for server-side issues

## Production Deployment

For production deployment:
1. Set proper environment variables
2. Use a production database
3. Configure proper CORS origins
4. Set up SSL/HTTPS
5. Use a production WSGI server (gunicorn)
6. Configure proper logging