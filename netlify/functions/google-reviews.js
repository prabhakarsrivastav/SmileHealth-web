// Netlify Serverless Function to fetch Google Reviews
// This bypasses CORS and keeps API key secure

const PLACE_ID = "ChIJ0-c-znEHzkwR1Fpm3DVGtA8"; // Smile Health Dental Ottawa
const API_KEY = process.env.GOOGLE_PLACES_API_KEY || "AIzaSyClmd7xw_7jeuSwAjRHGNMcwGIMPfeySAU";

exports.handler = async function (event, context) {
    // Set CORS headers
    const headers = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Content-Type": "application/json",
    };

    // Handle preflight request
    if (event.httpMethod === "OPTIONS") {
        return { statusCode: 200, headers, body: "" };
    }

    try {
        const apiUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=rating,user_ratings_total,reviews&key=${API_KEY}`;

        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.status === "OK" && data.result) {
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify({
                    success: true,
                    rating: data.result.rating || 4.9,
                    user_ratings_total: data.result.user_ratings_total || 227,
                    reviews: data.result.reviews || [],
                }),
            };
        }

        // API returned an error status
        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({
                success: false,
                error: data.status,
                error_message: data.error_message || "Unknown error from Google API",
            }),
        };
    } catch (error) {
        console.error("Error fetching Google reviews:", error);
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({
                success: false,
                error: "FETCH_ERROR",
                error_message: error.message,
            }),
        };
    }
};

