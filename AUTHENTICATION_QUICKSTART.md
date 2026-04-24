# Authentication System - Quick Start Guide

## Getting Started

### 1. Environment Setup
Make sure you have `JWT_SECRET` in your `.env` file:

```env
JWT_SECRET=your-super-secret-key-here
DATABASE_URL="file:./dev.db"
```

### 2. Start Development Server
```bash
npm run dev
```

The server will start at `http://localhost:3000`

### 3. Test Authentication

#### Create a New Account
1. Go to `http://localhost:3000/register`
2. Fill in the form:
   - Name: Your name
   - Email: your@email.com
   - Phone: (optional)
   - Password: your-password
   - Select a plan
3. Click "Create Account"
4. You'll be automatically logged in and redirected home

#### Log In
1. Go to `http://localhost:3000/login`
2. Enter your email and password
3. Click "Sign In"
4. You'll be logged in and redirected home

#### View Protected Page
After logging in, visit `http://localhost:3000/profile` to see your profile page

#### Log Out
Click "Logout" button on the profile page to log out

### 4. Database Inspection

View and manage users in the SQLite database:

```bash
# Using Prisma Studio
npx prisma studio
```

This opens a GUI where you can:
- View all users
- Edit user information
- Delete users
- Add new users manually

### 5. API Testing

Use any HTTP client (Postman, cURL, etc.) to test the endpoints:

#### Register
```bash
POST /api/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890",
  "plan": "pro"
}
```

#### Login
```bash
POST /api/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Session
```bash
GET /api/session
```
(Requires valid JWT cookie)

#### Logout
```bash
POST /api/logout
```

## Using Auth in Components

### Check Authentication Status
```typescript
'use client'
import { useAuth } from '@/components/auth-context'

export default function MyComponent() {
  const { isAuthenticated, user, loading } = useAuth()

  if (loading) return <div>Loading...</div>
  
  return (
    <div>
      {isAuthenticated ? (
        <p>Welcome, {user?.name}!</p>
      ) : (
        <p>Please log in</p>
      )}
    </div>
  )
}
```

### Log Out User
```typescript
const { logout } = useAuth()

<button onClick={logout}>Logout</button>
```

## Database Schema

Current User Model:
```prisma
model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  password  String   (bcrypt hashed)
  phone     String?
  plan      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## Protected Routes

The following routes are protected and require authentication:
- `/dashboard`
- `/profile` ✅ (Already created)
- `/settings`
- `/workout`
- `/more-info`
- `/workflow`

Unauthenticated users will be redirected to `/login`

## Security Notes

- ✅ JWT tokens expire after 30 days
- ✅ Passwords are hashed with bcrypt (10 rounds)
- ✅ Tokens stored in HTTP-only cookies (XSS safe)
- ✅ CSRF protection enabled with SameSite cookies
- ✅ All sensitive data excluded from responses

## Troubleshooting

### JWT_SECRET Error
If you get an error about JWT_SECRET:
1. Check `.env` file has `JWT_SECRET` defined
2. Restart dev server after changing `.env`

### Login Not Working
1. Make sure user exists in database (check with `npx prisma studio`)
2. Verify email and password are correct
3. Check browser console for error messages

### Can't Access Protected Routes
1. Make sure you're logged in first
2. Check that JWT token is in cookies (DevTools → Application → Cookies)
3. Try logging in again and refresh the page

### Email Not Sending
If registration emails aren't sending:
1. Check EMAIL_USER and EMAIL_PASS are correct in `.env`
2. For Gmail, use App Password instead of regular password
3. Check spam folder

## Next Steps

Once comfortable with the basic auth system, you can:
1. Add password reset functionality
2. Implement email verification
3. Add two-factor authentication
4. Create admin dashboard
5. Build role-based access control
6. Implement user preferences/settings

## File Locations

- Auth Context: `components/auth-context.tsx`
- JWT Utils: `lib/jwt.ts`
- Middleware: `middleware.ts`
- Login Page: `app/login/page.tsx`
- Register Page: `app/register/page.tsx`
- Profile Page: `app/profile/page.tsx`
- API Routes: `app/api/{login,register,logout,session}/route.ts`
- Full Docs: `AUTHENTICATION.md`
