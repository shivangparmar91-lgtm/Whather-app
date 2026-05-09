// API URL - Change this to your deployed backend URL when deploying
const API_URL = 'https://whather-app-5hlk.onrender.com/api';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const loadingDiv = document.getElementById('loading');
const weatherResultDiv = document.getElementById('weatherResult');
const notificationDiv = document.getElementById('notification');

// State
let currentUser = null;

// Helper: Show Notification
function showNotification(message, type = 'success') {
    notificationDiv.textContent = message;
    notificationDiv.className = `notification ${type}`;
    notificationDiv.classList.remove('hidden');
    
    setTimeout(() => {
        notificationDiv.classList.add('hidden');
    }, 3000);
}

// Helper: Show Loading
function showLoading() {
    if (loadingDiv) loadingDiv.classList.remove('hidden');
    if (weatherResultDiv) weatherResultDiv.classList.add('hidden');
}

// Helper: Hide Loading
function hideLoading() {
    if (loadingDiv) loadingDiv.classList.add('hidden');
}

// Format Date
function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
}

// Fetch Weather Data
async function fetchWeather(city) {
    showLoading();
    try {
        const response = await fetch(`${API_URL}/weather/${city}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to fetch weather');
        }

        displayWeather(data);
    } catch (error) {
        showNotification(error.message, 'error');
    } finally {
        hideLoading();
    }
}

// Display Weather Data
function displayWeather(data) {
    const { current, forecast } = data;
    
    // Update Current Weather
    document.getElementById('cityName').textContent = current.city;
    document.getElementById('temperature').textContent = `${Math.round(current.temp)}°C`;
    document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${current.icon}@2x.png`;
    document.getElementById('weatherDesc').textContent = current.description;
    document.getElementById('feelsLike').textContent = `${Math.round(current.feels_like)}°C`;
    document.getElementById('humidity').textContent = `${current.humidity}%`;
    document.getElementById('windSpeed').textContent = `${current.wind_speed} m/s`;
    document.getElementById('pressure').textContent = `${current.pressure} hPa`;
    document.getElementById('visibility').textContent = `${current.visibility / 1000} km`;
    
    document.getElementById('currentDate').textContent = formatDate(new Date());

    // Update Forecast
    const forecastGrid = document.getElementById('forecastGrid');
    if (forecastGrid) {
        forecastGrid.innerHTML = '';
        forecast.forEach(day => {
            const card = document.createElement('div');
            card.className = 'forecast-card glass';
            card.innerHTML = `
                <p style="font-weight: 600;">${formatDate(day.date)}</p>
                <img src="https://openweathermap.org/img/wn/${day.icon}.png" alt="Icon">
                <p style="font-size: 1.2rem; font-weight: 700;">${Math.round(day.temp)}°C</p>
                <p style="color: var(--text-secondary); text-transform: capitalize; font-size: 0.85rem;">${day.description}</p>
            `;
            forecastGrid.appendChild(card);
        });
    }

    // Show result container
    weatherResultDiv.classList.remove('hidden');
    const forecastContainer = document.getElementById('forecastContainer');
    if (forecastContainer) forecastContainer.classList.remove('hidden');
    
    // Show Save button if on dashboard and logged in
    const saveFavBtn = document.getElementById('saveFavBtn');
    if (saveFavBtn && localStorage.getItem('token')) {
        saveFavBtn.style.display = 'block';
    }
}

// Handle Search
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        const city = searchInput.value.trim();
        if (city) {
            fetchWeather(city);
        } else {
            showNotification('Please enter a city name', 'error');
        }
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
}

// --- Authentication & Dashboard Logic ---

// Check Auth Status
function checkAuth() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));
    
    const path = window.location.pathname;
    
    if (token && user) {
        currentUser = user;
        const userNameEl = document.getElementById('userName');
        if (userNameEl) userNameEl.textContent = user.name;
        
        // If on login or register, redirect to dashboard
        if (path.includes('login.html') || path.includes('register.html')) {
            window.location.href = 'dashboard.html';
        }
    } else {
        // If on dashboard and not logged in, redirect to login
        if (path.includes('dashboard.html')) {
            window.location.href = 'login.html';
        }
    }
}

// Login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            
            const data = await response.json();
            
            if (!response.ok) throw new Error(data.message || 'Login failed');
            
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            showNotification('Login successful!');
            window.location.href = 'dashboard.html';
        } catch (error) {
            showNotification(error.message, 'error');
        }
    });
}

// Register
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        try {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });
            
            const data = await response.json();
            
            if (!response.ok) throw new Error(data.message || 'Registration failed');
            
            showNotification('Registration successful! Please log in.');
            window.location.href = 'login.html';
        } catch (error) {
            showNotification(error.message, 'error');
        }
    });
}

// Logout
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    });
}

// --- Favorites (Dashboard Only) ---

const favoritesList = document.getElementById('favoritesList');
const saveFavBtn = document.getElementById('saveFavBtn');

async function loadFavorites() {
    if (!favoritesList) return;
    
    try {
        const response = await fetch(`${API_URL}/favorites`, {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        
        const data = await response.json();
        
        if (!response.ok) throw new Error(data.message || 'Failed to load favorites');
        
        favoritesList.innerHTML = '';
        
        if (data.length === 0) {
            favoritesList.innerHTML = '<li style="color: var(--text-secondary); text-align: center;">No saved cities yet.</li>';
            return;
        }
        
        data.forEach(fav => {
            const li = document.createElement('li');
            li.className = 'favorite-item';
            li.innerHTML = `
                <span>${fav.city_name}</span>
                <button class="remove-fav" data-id="${fav.id}">&times;</button>
            `;
            
            // Click to search
            li.addEventListener('click', (e) => {
                if (!e.target.classList.contains('remove-fav')) {
                    searchInput.value = fav.city_name;
                    fetchWeather(fav.city_name);
                }
            });
            
            // Remove favorite
            const removeBtn = li.querySelector('.remove-fav');
            removeBtn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const id = removeBtn.getAttribute('data-id');
                await deleteFavorite(id);
            });
            
            favoritesList.appendChild(li);
        });
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

async function addFavorite(city) {
    try {
        const response = await fetch(`${API_URL}/favorites`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ city_name: city })
        });
        
        const data = await response.json();
        
        if (!response.ok) throw new Error(data.message || 'Failed to save city');
        
        showNotification('City saved to favorites!');
        loadFavorites();
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

async function deleteFavorite(id) {
    try {
        const response = await fetch(`${API_URL}/favorites/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        
        const data = await response.json();
        
        if (!response.ok) throw new Error(data.message || 'Failed to delete favorite');
        
        showNotification('City removed from favorites');
        loadFavorites();
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

if (saveFavBtn) {
    saveFavBtn.addEventListener('click', () => {
        const city = document.getElementById('cityName').textContent;
        if (city) {
            addFavorite(city);
        }
    });
}

// Run on load
checkAuth();
if (window.location.pathname.includes('dashboard.html')) {
    loadFavorites();
    // Load a default city
    fetchWeather('London');
}
