console.log("script.js loaded");

// Request URL for Giphy search (q=cats, limit=25, offset=0). Stored API key from .env inserted here.
const endpoint = "https://api.giphy.com/v1/gifs/search?api_key=6zZKi59qLcJwBCQN5JpmiCNWz7BN7zwK&q=cats&limit=25&offset=0&rating=g&lang=en";

// Array to hold original image URLs from the API response
let images = [];

async function fetchGifs() {
	try {
		const res = await fetch(endpoint);
		if (!res.ok) {
			console.error('Giphy fetch failed:', res.status, res.statusText);
			return;
		}
		const data = await res.json();

		// Safely extract original image URLs
		images = Array.isArray(data.data)
			? data.data.map(item => item && item.images && item.images.original && item.images.original.url).filter(Boolean)
			: [];

		// Preview in browser console
		console.log('images', images);
	} catch (err) {
		console.error('Error fetching Giphy data:', err);
	}
}

// Run when script loads
fetchGifs();