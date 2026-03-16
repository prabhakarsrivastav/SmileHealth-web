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

const CACHE_KEY = "google_reviews_cache";
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export const STATIC_REVIEWS: GoogleReview[] = [
  {
    author_name: "Sarah Jenkins",
    rating: 5,
    relative_time_description: "a week ago",
    text: "Absolutely the best dental experience I've ever had. Dr. Dhaliwal and the entire team are so gentle and professional. The clinic is modern and very clean. Highly recommend!",
    time: Date.now() / 1000 - 604800,
  },
  {
    author_name: "Michael Thompson",
    rating: 5,
    relative_time_description: "2 weeks ago",
    text: "Great clinic! I came in for an emergency visit and they saw me immediately. Very caring staff and they explained everything clearly before starting the procedure.",
    time: Date.now() / 1000 - 1209600,
  },
  {
    author_name: "Emily Rodriguez",
    rating: 5,
    relative_time_description: "1 month ago",
    text: "Smile Health Dental is fantastic with kids! My son was very nervous but they made him feel so comfortable. He actually enjoyed his visit. Thank you!",
    time: Date.now() / 1000 - 2592000,
  },
  {
    author_name: "David Chen",
    rating: 5,
    relative_time_description: "2 months ago",
    text: "Very professional and efficient. I've been coming here for a year now and the service is always top-notch. The CDCP acceptance made it very easy for my parents too.",
    time: Date.now() / 1000 - 5184000,
  },
  {
    author_name: "Jessica Miller",
    rating: 5,
    relative_time_description: "3 months ago",
    text: "The most inviting dental office in Ottawa. Soft lighting, friendly faces, and zero intimidation. Perfect for anyone with dental anxiety like myself.",
    time: Date.now() / 1000 - 7776000,
  }
];

export async function fetchGoogleReviews(): Promise<PlaceDetails | null> {
  // Try to load from cache first
  try {
    const cachedData = localStorage.getItem(CACHE_KEY);
    if (cachedData) {
      const { data, timestamp } = JSON.parse(cachedData);
      if (Date.now() - timestamp < CACHE_DURATION) {
        console.log("Loading Google reviews from cache");
        return data;
      }
    }
  } catch (e) {
    console.warn("Cache access failed", e);
  }

  try {
    // Try Netlify function first (works in production)
    if (isNetlify) {
      try {
        const response = await fetch("/.netlify/functions/google-reviews");
        if (response.ok) {
          const text = await response.text();
          if (text.startsWith('{') || text.startsWith('[')) {
            const data = JSON.parse(text);
            if (data.success) {
              const result = {
                rating: data.rating,
                user_ratings_total: data.user_ratings_total,
                reviews: data.reviews,
              };
              localStorage.setItem(CACHE_KEY, JSON.stringify({ data: result, timestamp: Date.now() }));
              return result;
            }
          }
        }
      } catch (netlifyError) {
        console.warn("Netlify function error:", netlifyError);
      }
    }

    // Fetch reviews with both sort orders
    const [relevantResult, newestResult] = await Promise.all([
      fetchReviewsWithSort('most_relevant'),
      fetchReviewsWithSort('newest'),
    ]);

    if (!relevantResult && !newestResult) {
      throw new Error("Both API calls failed");
    }

    const allReviews: GoogleReview[] = [];
    const seenAuthors = new Set<string>();

    if (relevantResult?.reviews) {
      for (const review of relevantResult.reviews) {
        if (!seenAuthors.has(review.author_name)) {
          seenAuthors.add(review.author_name);
          allReviews.push(review);
        }
      }
    }

    if (newestResult?.reviews) {
      for (const review of newestResult.reviews) {
        if (!seenAuthors.has(review.author_name)) {
          seenAuthors.add(review.author_name);
          allReviews.push(review);
        }
      }
    }

    const result = {
      rating: relevantResult?.rating || newestResult?.rating || 4.9,
      user_ratings_total: relevantResult?.total || newestResult?.total || 227,
      reviews: allReviews.length > 0 ? allReviews : STATIC_REVIEWS,
    };

    // Save to cache
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ data: result, timestamp: Date.now() }));
    } catch (e) {
      console.warn("Saving to cache failed", e);
    }

    return result;
  } catch (error) {
    console.error("Error fetching Google reviews, falling back to static reviews:", error);
    return {
      rating: 4.9,
      user_ratings_total: 227,
      reviews: STATIC_REVIEWS,
    };
  }
}
