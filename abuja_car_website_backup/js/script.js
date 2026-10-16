// Sample car inventory data
const carInventory = [
    {
        id: 1,
        make: "Toyota",
        model: "Camry",
        year: 2022,
        price: 2850000,
        mileage: 15000,
        fuelType: "Petrol",
        transmission: "Automatic",
        bodyType: "Sedan",
        image: "https://via.placeholder.com/300x200?text=Toyota+Camry+2022",
        features: ["Leather Seats", "Sunroof", "Navigation", "Backup Camera"]
    },
    {
        id: 2,
        make: "Honda",
        model: "CR-V",
        year: 2021,
        price: 3200000,
        mileage: 22000,
        fuelType: "Petrol",
        transmission: "Automatic",
        bodyType: "SUV",
        image: "https://via.placeholder.com/300x200?text=Honda+CR-V+2021",
        features: ["All-Wheel Drive", "Panoramic Roof", "Apple CarPlay", "Heated Seats"]
    },
    {
        id: 3,
        make: "Mercedes-Benz",
        model: "C-Class",
        year: 2023,
        price: 4500000,
        mileage: 5000,
        fuelType: "Diesel",
        transmission: "Automatic",
        bodyType: "Sedan",
        image: "https://via.placeholder.com/300x200?text=Mercedes+C-Class+2023",
        features: ["AMG Package", "Burmeister Sound", "Adaptive Cruise", "Wireless Charging"]
    },
    {
        id: 4,
        make: "Ford",
        model: "Ranger",
        year: 2022,
        price: 3800000,
        mileage: 18000,
        fuelType: "Diesel",
        transmission: "Manual",
        bodyType: "Truck",
        image: "https://via.placeholder.com/300x200?text=Ford+Ranger+2022",
        features: ["4x4 Capability", "Towing Package", "Bed Liner", "Off-Road Tires"]
    },
    {
        id: 5,
        make: "Lexus",
        model: "RX 350",
        year: 2022,
        price: 4200000,
        mileage: 12000,
        fuelType: "Hybrid",
        transmission: "Automatic",
        bodyType: "SUV",
        image: "https://via.placeholder.com/300x200?text=Lexus+RX+350+2022",
        features: ["Hybrid Powertrain", "Mark Levinson Audio", "Heated/Ventilated Seats", "Panoramic View Monitor"]
    },
    {
        id: 6,
        make: "BMW",
        model: "X5",
        year: 2021,
        price: 4800000,
        mileage: 25000,
        fuelType: "Petrol",
        transmission: "Automatic",
        bodyType: "SUV",
        image: "https://via.placeholder.com/300x200?text=BMW+X5+2021",
        features: ["M Sport Package", "Adaptive Suspension", "Harman Kardon Sound", "Panoramic Sky Lounge"]
    }
];

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
    const inventoryGrid = document.getElementById('inventoryGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const contactForm = document.getElementById('contactForm');

    // Initialize
    let displayedCars = 3; // Initial number of cars to show
    let currentFilter = 'all';

    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            currentFilter = btn.dataset.filter;
            displayedCars = 3; // Reset to initial count when filtering
            renderInventory();
        });
    });

    // Load more functionality
    loadMoreBtn.addEventListener('click', () => {
        displayedCars += 3; // Load 3 more cars
        renderInventory();

        // Hide button if all cars are displayed
        if (displayedCars >= getFilteredCars().length) {
            loadMoreBtn.style.display = 'none';
        }
    });

    // Form submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;

        // Here you would typically send this data to a server
        // For now, we'll just show an alert and reset the form
        alert(`Thank you, ${name}! Your message has been sent. We'll get back to you soon.`);
        contactForm.reset();
    });

    // Initial render
    renderInventory();

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Functions
    function getFilteredCars() {
        if (currentFilter === 'all') {
            return carInventory;
        }
        return carInventory.filter(car => car.bodyType.toLowerCase() === currentFilter);
    }

    function renderInventory() {
        const filteredCars = getFilteredCars();
        const carsToShow = filteredCars.slice(0, displayedCars);

        inventoryGrid.innerHTML = '';

        if (carsToShow.length === 0) {
            inventoryGrid.innerHTML = '<p class="no-results">No cars found matching your selection.</p>';
            loadMoreBtn.style.display = 'none';
            return;
        }

        carsToShow.forEach(car => {
            const carCard = document.createElement('div');
            carCard.className = 'car-card';
            carCard.innerHTML = `
                <div class="car-image">
                    <img src="${car.image}" alt="${car.make} ${car.model}">
                    <div class="car-badge">${car.bodyType}</div>
                </div>
                <div class="car-info">
                    <h3>${car.make} ${car.model}</h3>
                    <div class="car-details">
                        <p><span>${car.year}</span> • <span>${car.mileage.toLocaleString()} km</span> • <span>${car.fuelType}</span></p>
                        <p><span>${car.transmission}</span> • <span>${formatPrice(car.price)}</span></p>
                    </div>
                    <div class="car-features">
                        ${car.features.slice(0, 3).map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                    </div>
                    <button class="btn-primary btn-sm">View Details</button>
                </div>
            `;
            inventoryGrid.appendChild(carCard);
        });

        // Show/hide load more button
        if (displayedCars >= filteredCars.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
        }
    }

    function formatPrice(price) {
        return `₦${price.toLocaleString()}`;
    }
});

// Add some additional CSS for car cards (since we're adding them dynamically)
const style = document.createElement('style');
style.textContent = `
    .inventory-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 2rem;
        margin-bottom: 3rem;
    }

    .car-card {
        background: white;
        border-radius: 15px;
        overflow: hidden;
        box-shadow: 0 5px 15px rgba(0,0,0,0.08);
        transition: transform 0.3s, box-shadow 0.3s;
        display: flex;
        flex-direction: column;
        height: 100%;
    }

    .car-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 10px 25px rgba(0,0,0,0.15);
    }

    .car-image {
        position: relative;
        height: 200px;
        overflow: hidden;
    }

    .car-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s;
    }

    .car-card:hover .car-image img {
        transform: scale(1.05);
    }

    .car-badge {
        position: absolute;
        top: 10px;
        left: 10px;
        background-color: rgba(52, 152, 219, 0.9);
        color: white;
        padding: 3px 8px;
        border-radius: 12px;
        font-size: 0.8rem;
        font-weight: 600;
    }

    .car-info {
        padding: 1.5rem;
        flex-grow: 1;
        display: flex;
        flex-direction: column;
    }

    .car-info h3 {
        margin-bottom: 1rem;
        color: #2c3e50;
        font-size: 1.4rem;
    }

    .car-details {
        display: flex;
        justify-content: space-between;
        margin-bottom: 1rem;
        color: #7f8c8d;
        font-size: 0.9rem;
    }

    .car-details span {
        display: inline-flex;
        align-items: center;
        gap: 3px;
    }

    .car-features {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
    }

    .feature-tag {
        background-color: #ecf0f1;
        color: #2c3e50;
        padding: 3px 8px;
        border-radius: 12px;
        font-size: 0.8rem;
        font-weight: 500;
    }

    .btn-sm {
        padding: 0.75rem 1.5rem;
        font-size: 0.9rem;
        align-self: flex-start;
    }

    .no-results {
        text-align: center;
        padding: 3rem;
        color: #7f8c8d;
        grid-column: 1 / -1;
    }

    @media (max-width: 768px) {
        .inventory-grid {
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        }

        .car-image {
            height: 180px;
        }
    }

    @media (max-width: 480px) {
        .inventory-grid {
            grid-template-columns: 1fr;
        }
    }
`;
document.head.appendChild(style);