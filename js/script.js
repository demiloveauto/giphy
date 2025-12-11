console.log("script.js loaded");

const API_KEY = '6zZKi59qLcJwBCQN5JpmiCNWz7BN7zwK';


let images = [];

async function fetchGifs(searchTerm = 'cats') {
	try {
		const q = encodeURIComponent(searchTerm);
		const endpoint = `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${q}&limit=25&offset=0&rating=g&lang=en`;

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

		// Preview in browser console with the search term
		console.log('searchTerm:', searchTerm, 'images:', images);
	} catch (err) {
		console.error('Error fetching Giphy data:', err);
	}
}


fetchGifs();


const gifContainer = document.querySelector('#gif-container');
const fetchBtn = document.querySelector('#fetch-gif-btn');
const searchInput = document.querySelector('#search-input');

if (fetchBtn) {
	fetchBtn.addEventListener('click', async (e) => {
		
		const term = searchInput && searchInput.value.trim() ? searchInput.value.trim() : 'cats';

		await fetchGifs(term);

		if (gifContainer) gifContainer.innerHTML = '';

		
		images.forEach(url => {
			if (!gifContainer) return;
			gifContainer.innerHTML += `<div class="col-3 mb-3"><img src="${url}" class="img-fluid" alt="gif"/></div>`;
		});
	});
} else {
	console.warn('Fetch button (#fetch-gif-btn) not found in DOM');
}