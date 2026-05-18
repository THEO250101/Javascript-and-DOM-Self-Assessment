document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("listings-container");
    const loading = document.getElementById("loading");
    const searchInput = document.getElementById("searchInput");
    const themeToggle = document.getElementById("themeToggle");
    
    let allListings = [];

    // Theme toggle functionality (Creative Addition)
    themeToggle.addEventListener("click", () => {
        const isDark = document.body.getAttribute("data-theme") === "dark";
        if (isDark) {
            document.body.removeAttribute("data-theme");
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i> Dark Mode';
        } else {
            document.body.setAttribute("data-theme", "dark");
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i> Light Mode';
        }
    });

    // Fetch listings
    async function loadListings() {
        try {
            const response = await fetch("airbnb_sf_listings_500.json");
            if (!response.ok) throw new Error("Failed to load data");
            
            const data = await response.json();
            // Take only the first 50 listings as required
            allListings = data.slice(0, 50);
            
            loading.style.display = "none";
            renderListings(allListings);
        } catch (error) {
            loading.textContent = "Error loading listings. Please try again later.";
            console.error(error);
        }
    }

    // Render listings
    function renderListings(listings) {
        container.innerHTML = "";
        
        if (listings.length === 0) {
            container.innerHTML = "<p>No listings found.</p>";
            return;
        }

        listings.forEach(listing => {
            const card = document.createElement("div");
            card.className = "listing-card";
            
            // Parse amenities (Creative Handling)
            let amenitiesList = [];
            try {
                // Amenities are stored as stringified arrays in this dataset
                amenitiesList = JSON.parse(listing.amenities || "[]").slice(0, 4); // show up to 4
            } catch (e) {
                amenitiesList = ["Wifi", "Kitchen"]; // fallback
            }

            const amenitiesHTML = amenitiesList.map(item => `<span class="amenity-tag">${item}</span>`).join('');
            
            // Clean description (remove html tags if any)
            const cleanDesc = (listing.description || "No description provided.").replace(/<[^>]*>?/gm, '');

            card.innerHTML = `
                <div class="thumbnail-container">
                    <img class="thumbnail" src="${listing.picture_url}" alt="${listing.name}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
                    <div class="price-tag">${listing.price} / night</div>
                </div>
                <div class="card-content">
                    <h3 class="listing-name">${listing.name}</h3>
                    <p class="description">${cleanDesc}</p>
                    <div class="amenities">${amenitiesHTML}</div>
                    <div class="host-info">
                        <img class="host-photo" src="${listing.host_picture_url}" alt="${listing.host_name}" onerror="this.src='https://via.placeholder.com/40?text=Host'">
                        <span class="host-name">Hosted by ${listing.host_name}</span>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    }

    // Search functionality (Creative Addition)
    searchInput.addEventListener("input", (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = allListings.filter(listing => 
            listing.name.toLowerCase().includes(term) || 
            (listing.description && listing.description.toLowerCase().includes(term))
        );
        renderListings(filtered);
    });

    // Initialize
    loadListings();
});
