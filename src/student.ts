import { DataStore, StJeanEvent } from './models/main.js';

// 1. Elements Selection - Using optional chaining to prevent null errors
const eventsGrid = document.getElementById('events-grid') as HTMLDivElement;
const filterCategory = document.getElementById('filter-category') as HTMLSelectElement;
const filterDate = document.getElementById('filter-date') as HTMLInputElement;
const btnReset = document.getElementById('btn-reset-filters') as HTMLButtonElement;

// 2. Auth Check
const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
if (!currentUser) {
    window.location.href = 'login.html';
}

/**
 * 3. Primary Render Function
 * This replaces initView and displayEvents to avoid confusion.
 */
function renderEvents(filterOptions?: { category?: string, date?: string }) {
    if (!eventsGrid) {
        console.error("Target element #events-grid not found in HTML.");
        return;
    }

    // Always get fresh data from the DataStore (which now reads from LocalStorage)
    let events = DataStore.getAllEvents();

    // Apply Filters
    if (filterOptions?.category && filterOptions.category !== 'all') {
        events = events.filter(e => e.category === filterOptions.category);
    }
    if (filterOptions?.date) {
        events = events.filter(e => e.date === filterOptions.date);
    }

    // Clear current grid
    eventsGrid.innerHTML = '';

    if (events.length === 0) {
        eventsGrid.innerHTML = '<p class="empty-msg">No events found matching your criteria.</p>';
        return;
    }

    // Generate HTML for each event
    events.forEach(event => {
        const card = document.createElement('div');
        card.className = 'event-card';
        
        // Ensure event is a real instance of StJeanEvent to use methods
        const isExpired = typeof event.isExpired === 'function' ? event.isExpired() : false;
        
        card.innerHTML = `
            <div class="event-content">
                <span class="category-badge">${event.category}</span>
                <h3>${event.title}</h3>
                <p class="description">${event.description.substring(0, 100)}${event.description.length > 100 ? '...' : ''}</p>
                <div class="event-details">
                    <span>📍 ${event.location}</span>
                    <span>📅 ${event.date}</span>
                    <span>👥 Max: ${event.maxCapacity}</span>
                </div>
                <button class="btn-register" ${isExpired ? 'disabled' : ''} data-id="${event.id}">
                    ${isExpired ? 'Passed' : 'Register Now'}
                </button>
            </div>
        `;

        // Add Registration Event Listener
        const regBtn = card.querySelector('.btn-register');
        regBtn?.addEventListener('click', () => handleRegistration(event.id));

        eventsGrid.appendChild(card);
    });
}

/**
 * 4. Handle Registration Logic
 */
function handleRegistration(eventId: number) {
    const result = DataStore.registerUser(eventId, currentUser.id, currentUser.fullName);
    
    if (result.success) {
        alert("Success: " + result.message);
        renderEvents(); // Refresh UI to show updated capacity/status
    } else {
        alert("Error: " + result.message);
    }
}

// 5. Event Listeners
filterCategory?.addEventListener('change', () => {
    renderEvents({ category: filterCategory.value, date: filterDate.value });
});

filterDate?.addEventListener('change', () => {
    renderEvents({ category: filterCategory.value, date: filterDate.value });
});

btnReset?.addEventListener('click', () => {
    if (filterCategory) filterCategory.value = 'all';
    if (filterDate) filterDate.value = '';
    renderEvents();
});

// 6. Initial Render & Refresh on focus
// This ensures that if the admin adds an event in another tab, it shows up here
window.addEventListener('focus', () => renderEvents());
window.addEventListener('DOMContentLoaded', () => renderEvents());