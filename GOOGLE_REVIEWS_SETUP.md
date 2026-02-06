# Google Reviews Integration Setup

## Setup Instructions

### 1. Get Your Google Place ID
1. Go to [Google Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id)
2. Search for "Smile Health Dental, 888 Meadowlands Dr E #49, Ottawa, ON K2C 3R2"
3. Copy your Place ID (it looks like: `ChIJXXXXXXXXXXXXXXXXXXXXXX`)

### 2. Get Google Places API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Places API (New)** or **Places API**
4. Go to **Credentials** and create an **API Key**
5. Restrict your API key:
   - **Application restrictions**: Set to HTTP referrers (for production)
   - **API restrictions**: Restrict to Places API only

### 3. Configure Your Application
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Add your API credentials to `.env`:
   ```
   VITE_GOOGLE_PLACES_API_KEY=YOUR_API_KEY_HERE
   ```

3. Update the Place ID in `src/lib/googlePlaces.ts`:
   ```typescript
   const PLACE_ID = "YOUR_PLACE_ID_HERE";
   ```

### 4. API Pricing
- Google Places API provides reviews with the following pricing:
  - **Place Details** (includes reviews): $17 per 1,000 requests
  - **Free tier**: $200 monthly credit (≈11,764 requests)
  - For a website, caching reviews is recommended to minimize API calls

### 5. Best Practices
- **Cache reviews**: Store fetched reviews in localStorage or use React Query with a long cache time
- **Fallback data**: The component includes fallback reviews if the API fails
- **Rate limiting**: Implement rate limiting to avoid excessive API calls
- **Update frequency**: Fetch new reviews once per day or less

### 6. Testing
After setup, the reviews will automatically load from Google when users visit your homepage.

### 7. Alternative: Server-Side Fetching
For better performance and security:
1. Move API calls to a backend server
2. Cache reviews in a database
3. Update reviews periodically (e.g., daily cron job)
4. Serve cached reviews to the frontend

This approach:
- Reduces API costs
- Keeps your API key secure
- Improves page load speed
- Provides consistent data

## Current Status
The component has fallback reviews that display if:
- No API key is configured
- API request fails
- No reviews are available

The fallback ensures your site always displays reviews while you complete the API setup.
