# Netlify Deployment Configuration Guide
# ============================================

## Steps to Deploy on Netlify:

### 1. Environment Variables (Set in Netlify Dashboard)
- Navigate to: Settings → Build & Deploy → Environment
- Add these environment variables:

| Variable | Value | Description |
|----------|-------|-------------|
| NODE_ENV | production | Production environment |
| JWT_SECRET | [CHANGE_THIS] | Secure JWT signing key |
| JWT_EXPIRES_IN | 7d | JWT token expiration |
| DATABASE_PATH | ./bd-ticketpro.db | Database file location |
| ALLOWED_ORIGINS | https://your-domain.com | Comma-separated allowed origins |

### 2. Build Settings (Already Configured)
- Build command: `npm run build:netlify`
- Publish directory: `dist/spa`
- Functions directory: `netlify/functions`

### 3. Runtime Settings
- Node version: 18 (configured in netlify.toml)
- npm version: 9 (configured in netlify.toml)

### 4. Database Setup
- SQLite database will be created at: `./bd-ticketpro.db`
- Database is automatically initialized on first run
- Seed data is created for development/testing

### 5. API Functions
The following Netlify Functions are configured:
- `/api/*` → Express API server (main app logic)
- `/.netlify/functions/api/:splat` → API routes
- `/.netlify/functions/health` → Health check endpoint

### 6. Security Headers
The following security headers are configured:
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: geolocation=(), microphone=(), camera=()

### 7. Caching Strategy
Static assets are cached with max-age=31536000 (1 year):
- /assets/*
- /*.js
- /*.css

### 8. Troubleshooting

**Issue: Database connection error**
- Check DATABASE_PATH environment variable
- Ensure the database directory exists

**Issue: CORS errors**
- Set ALLOWED_ORIGINS to your domain
- Include both http and https if needed

**Issue: Build fails**
- Check Node version compatibility
- Verify all dependencies are listed in package.json
- Check build logs in Netlify dashboard

### 9. Monitoring
- Health check: GET `/.netlify/functions/health`
- API status: GET `/api/ping`
- Logs: Available in Netlify dashboard → Functions

### 10. Production Checklist
- [ ] JWT_SECRET is changed from default
- [ ] ALLOWED_ORIGINS includes your domain
- [ ] Database is configured correctly
- [ ] API functions are building without errors
- [ ] Health check endpoint returns 200 OK
- [ ] CORS is properly configured
- [ ] Security headers are in place
- [ ] SSL certificate is valid
