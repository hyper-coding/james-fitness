# Authentication System Documentation

## Overview

The James Fitness application now has a complete, production-ready authentication system that:
- ✅ Stores user credentials securely in the database (not localStorage)
- ✅ Uses bcrypt for password hashing
- ✅ Implements JWT tokens for session management
- ✅ Stores tokens in HTTP-only cookies (secure, XSS-resistant)
- ✅ Includes automatic session validation
- ✅ Provides route protection with middleware
- ✅ Includes user context for easy access to user data across the app

## Architecture

### Components

#### 1. **Database Schema** (`prisma/schema.prisma`)
```prisma
model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  password  String   (hashed with bcrypt)
  phone     String?
  plan      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

#### 2. **JWT Utilities** (`lib/jwt.ts`)
Handles token creation, verification, and cookie management:
- `signToken(payload)` - Creates a new JWT token (30-day expiry)
- `verifyToken(token)` - Validates and decodes JWT tokens
- `setAuthCookie(token)` - Sets HTTP-only secure cookie
- `getAuthToken()` - Retrieves token from cookies
- `clearAuthCookie()` - Removes token on logout
- `getCurrentSession()` - Gets current user from token

#### 3. **API Endpoints**

##### Login (`app/api/login/route.ts`)
- **POST** `/api/login`
- Request: `{ email, password }`
- Response: `{ message, user }`
- Sets HTTP-only JWT cookie automatically

##### Register (`app/api/register/route.ts`)
- **POST** `/api/register`
- Request: `{ name, email, password, phone, plan }`
- Response: `{ message, user }`
- Sets HTTP-only JWT cookie automatically
- Sends welcome emails to user and gym owner
- Passwords are hashed with bcrypt before storing

##### Logout (`app/api/logout/route.ts`)
- **POST** `/api/logout`
- Clears the authentication cookie

##### Session (`app/api/session/route.ts`)
- **GET** `/api/session`
- Returns current user data from database
- Requires valid JWT token

#### 4. **Auth Context & Hook** (`components/auth-context.tsx`)
Provides user state and auth functions to the entire app:

```typescript
interface AuthContextType {
  user: User | null
  loading: boolean
  isAuthenticated: boolean
  logout: () => Promise<void>
  refreshSession: () => Promise<void>
}
```

Usage in components:
```typescript
const { user, loading, isAuthenticated, logout, refreshSession } = useAuth()
```

#### 5. **Middleware** (`middleware.ts`)
Protects routes by verifying JWT tokens:
- Protected routes require valid token
- Invalid/expired tokens redirect to login
- Public routes are accessible without authentication

Protected routes:
- `/dashboard`
- `/profile`
- `/settings`
- `/workout`
- `/more-info`
- `/workflow`

## Security Features

### Password Security
- ✅ Passwords hashed with bcrypt (10 salt rounds)
- ✅ Never stored in plaintext
- ✅ Never sent back to client

### Token Security
- ✅ JWT tokens signed with HS256
- ✅ Tokens stored in HTTP-only cookies (not localStorage)
- ✅ Cookies are Secure flag enabled (HTTPS in production)
- ✅ SameSite: Lax protection against CSRF
- ✅ 30-day expiration time

### Session Management
- ✅ Automatic session validation on page load
- ✅ Token verification on protected routes
- ✅ Expired tokens automatically cleared on middleware

## Usage Examples

### Login Page
```typescript
'use client'

import { useRouter } from 'next/navigation'

handleSubmit = async (e) => {
  const response = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  
  if (response.ok) {
    // JWT cookie is set automatically by server
    router.push('/')
  }
}
```

### Register Page
```typescript
'use client'

import { useRouter } from 'next/navigation'

handleSubmit = async (e) => {
  const response = await fetch('/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, phone, plan }),
  })
  
  if (response.ok) {
    // JWT cookie is set automatically by server
    router.push('/')
  }
}
```

### Protected Component
```typescript
'use client'

import { useAuth } from '@/components/auth-context'
import { useRouter } from 'next/navigation'

export default function ProfilePage() {
  const { user, loading, isAuthenticated, logout } = useAuth()
  const router = useRouter()

  if (loading) return <div>Loading...</div>
  if (!isAuthenticated) return router.push('/login')

  return (
    <div>
      <h1>Welcome, {user!.name}!</h1>
      <p>Email: {user!.email}</p>
      <p>Plan: {user!.plan}</p>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
```

### Using Auth Hook
```typescript
'use client'

import { useAuth } from '@/components/auth-context'

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()

  if (isAuthenticated) {
    return (
      <div>
        Welcome, {user!.name}!
        <button onClick={logout}>Logout</button>
      </div>
    )
  }

  return <a href="/login">Login</a>
}
```

## Environment Setup

### Required Environment Variables

```env
# JWT Configuration (from .env)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Database (SQLite)
DATABASE_URL="file:./dev.db"

# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
OWNER_EMAIL=gym-owner-email@gmail.com
```

### Development Setup

1. Install dependencies:
```bash
npm install jose
```

2. Set up environment variables in `.env`

3. Run database migrations (if needed):
```bash
npx prisma migrate deploy
```

4. Start dev server:
```bash
npm run dev
```

## Database Queries

### Create User
```typescript
const user = await prisma.user.create({
  data: {
    name: 'John Doe',
    email: 'john@example.com',
    password: hashedPassword, // bcrypt.hash()
    phone: '1234567890',
    plan: 'pro'
  }
})
```

### Find User
```typescript
const user = await prisma.user.findUnique({
  where: { email: 'john@example.com' }
})
```

### Update User
```typescript
const user = await prisma.user.update({
  where: { id: 1 },
  data: {
    name: 'Jane Doe',
    phone: '0987654321'
  }
})
```

### Delete User
```typescript
await prisma.user.delete({
  where: { id: 1 }
})
```

## Common Workflows

### Checking if User is Logged In
```typescript
const { isAuthenticated } = useAuth()

if (isAuthenticated) {
  // User is logged in
} else {
  // User is not logged in
}
```

### Getting Current User Data
```typescript
const { user } = useAuth()

console.log(user?.name)
console.log(user?.email)
console.log(user?.plan)
```

### Logging Out
```typescript
const { logout } = useAuth()

const handleLogout = async () => {
  await logout()
  // Automatically redirects after logout
}
```

### Refreshing Session
```typescript
const { refreshSession } = useAuth()

const handleRefresh = async () => {
  await refreshSession()
  // Re-fetches user data from server
}
```

## Troubleshooting

### Issue: "Not authenticated" error
**Solution**: Ensure JWT_SECRET is set in `.env` file and matches the value used in the app.

### Issue: Cookies not being set
**Solution**: 
- Check that JWT_SECRET is defined
- In production, ensure HTTPS is enabled (cookies require secure flag)
- Clear browser cookies and try again

### Issue: User redirected to login on protected routes
**Solution**:
- Check that JWT token is valid and not expired
- Verify token is being stored in HTTP-only cookie
- Check middleware.ts for correct protected route patterns

### Issue: User data not loading
**Solution**:
- Ensure `/api/session` endpoint is working
- Check that JWT token is valid
- Verify user exists in database

## Next Steps

### Recommended Enhancements

1. **Password Reset Flow**
   - Email verification
   - Reset token generation
   - Password update endpoint

2. **Email Verification**
   - Send verification email on signup
   - Email confirmation required before account activation

3. **Two-Factor Authentication (2FA)**
   - SMS or authenticator app support
   - TOTP implementation

4. **Social Login**
   - Google OAuth
   - GitHub OAuth
   - Facebook OAuth

5. **User Roles & Permissions**
   - Admin, Trainer, User roles
   - Role-based access control
   - Permission management

6. **Session Management**
   - Remember me functionality
   - Device management
   - Multi-device session handling

## Files Modified/Created

### Created Files:
- ✅ `lib/jwt.ts` - JWT utilities
- ✅ `components/auth-context.tsx` - Auth context provider
- ✅ `app/api/logout/route.ts` - Logout endpoint
- ✅ `app/api/session/route.ts` - Session endpoint
- ✅ `app/profile/page.tsx` - Profile page (protected)
- ✅ `middleware.ts` - Route protection middleware

### Modified Files:
- ✅ `app/api/login/route.ts` - Added JWT token generation
- ✅ `app/api/register/route.ts` - Added JWT token generation
- ✅ `app/login/page.tsx` - Removed localStorage
- ✅ `app/register/page.tsx` - Removed localStorage
- ✅ `app/layout.tsx` - Added AuthProvider wrapper
- ✅ `.env` - Added JWT_SECRET
- ✅ `.env.example` - Added JWT_SECRET documentation
- ✅ `package.json` - Added jose dependency

## Summary

The authentication system is now:
- ✅ **Secure**: Passwords hashed, tokens in HTTP-only cookies
- ✅ **Complete**: Login, register, logout, session management
- ✅ **User-friendly**: Automatic session detection, context-based access
- ✅ **Scalable**: Database-backed, middleware protected
- ✅ **Production-ready**: Error handling, validation, security best practices
