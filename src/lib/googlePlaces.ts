// Google Places API integration for fetching reviews
// Uses CORS proxy for local dev and Netlify serverless function for production

const PLACE_ID = "ChIJ0-c-znEHzkwR1Fpm3DVGtA8"; // Smile Health Dental Ottawa
const API_KEY = "AIzaSyClmd7xw_7jeuSwAjRHGNMcwGIMPfeySAU";

export interface GoogleReview {
  author_name: string;
  author_url?: string;
  language?: string;
  profile_photo_url?: string;
  rating: number;
  relative_time_description: string;
  text: string;
  time: number;
}

export interface PlaceDetails {
  rating: number;
  user_ratings_total: number;
  reviews: GoogleReview[];
}

// Check if we're on Netlify (production) or local dev
const isNetlify = typeof window !== 'undefined' &&
  (window.location.hostname.includes('netlify') ||
    window.location.hostname.includes('smilehealthdental') ||
    !window.location.hostname.includes('localhost'));

// Helper function to fetch reviews with a specific sort order
async function fetchReviewsWithSort(sortOrder: 'most_relevant' | 'newest'): Promise<{ reviews: GoogleReview[], rating: number, total: number } | null> {
  const apiUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=rating,user_ratings_total,reviews&reviews_sort=${sortOrder}&key=${API_KEY}`;

  // Try multiple CORS proxies in order of reliability
  // api.codetabs.com is confirmed working for this site
  const corsProxies = [
    `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(apiUrl)}`,
    `https://api.allorigins.win/get?url=${encodeURIComponent(apiUrl)}`,
    `https://corsproxy.io/?${encodeURIComponent(apiUrl)}`,
    `https://proxy.cors.sh/${apiUrl}`,
    `https://api.cors.lol/?url=${encodeURIComponent(apiUrl)}`,
    `https://corsproxy.org/?${encodeURIComponent(apiUrl)}`,
    `https://cors-proxy.htmldriven.com/?url=${encodeURIComponent(apiUrl)}`,
  ];

  for (const proxyUrl of corsProxies) {
    try {
      const response = await fetch(proxyUrl);
      if (!response.ok) continue;

      let data;

      // allorigins returns data in a 'contents' field as string
      if (proxyUrl.includes('allorigins')) {
        const wrapper = await response.json();
        if (wrapper.contents) {
          data = JSON.parse(wrapper.contents);
        }
      } else {
        data = await response.json();
      }

      if (data && data.status === "OK" && data.result) {
        return {
          reviews: data.result.reviews || [],
          rating: data.result.rating || 4.9,
          total: data.result.user_ratings_total || 227,
        };
      }
    } catch (error) {
      console.warn(`Proxy ${proxyUrl.split('?')[0]} failed, trying next...`);
      continue;
    }
  }

  return null;
}

export async function fetchGoogleReviews(): Promise<PlaceDetails | null> {
  try {
    // Try Netlify function first (works in production)
    if (isNetlify) {
      try {
        const response = await fetch("/.netlify/functions/google-reviews");
        if (response.ok) {
          const text = await response.text();
          // Check if response is actually JSON
          if (text.startsWith('{') || text.startsWith('[')) {
            const data = JSON.parse(text);
            if (data.success) {
              return {
                rating: data.rating,
                user_ratings_total: data.user_ratings_total,
                reviews: data.reviews,
              };
            }
          } else {
            console.warn("Netlify function returned non-JSON response, falling back to proxy");
          }
        }
      } catch (netlifyError) {
        console.warn("Netlify function error, falling back to proxy:", netlifyError);
      }
    }

    // Fetch reviews with both sort orders to get up to 10 unique reviews
    const [relevantResult, newestResult] = await Promise.all([
      fetchReviewsWithSort('most_relevant'),
      fetchReviewsWithSort('newest'),
    ]);

    if (!relevantResult && !newestResult) {
      throw new Error("Both API calls failed");
    }

    // Combine reviews and remove duplicates based on author_name
    const allReviews: GoogleReview[] = [];
    const seenAuthors = new Set<string>();

    // Add relevant reviews first (they're usually higher quality)
    if (relevantResult?.reviews) {
      for (const review of relevantResult.reviews) {
        if (!seenAuthors.has(review.author_name)) {
          seenAuthors.add(review.author_name);
          allReviews.push(review);
        }
      }
    }

    // Add newest reviews (may include different reviewers)
    if (newestResult?.reviews) {
      for (const review of newestResult.reviews) {
        if (!seenAuthors.has(review.author_name)) {
          seenAuthors.add(review.author_name);
          allReviews.push(review);
        }
      }
    }

    // Reviews fetched successfully

    return {
      rating: relevantResult?.rating || newestResult?.rating || 4.9,
      user_ratings_total: relevantResult?.total || newestResult?.total || 227,
      reviews: allReviews,
    };
  } catch (error) {
    console.error("Error fetching Google reviews:", error);
    return null;
  }
}
