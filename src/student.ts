import { DataStore, StJeanEvent } from './models/main.js';


const eventsGrid = document.getElementById('events-grid') as HTMLDivElement;
const filterCategory = document.getElementById('filter-category') as HTMLSelectElement;
const filterDate = document.getElementById('filter-date') as HTMLInputElement;
const btnReset = document.getElementById('btn-reset-filters') as HTMLButtonElement;


const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
if (!currentUser) {
    window.location.href = 'login.html';
}


function renderEvents(filterOptions?: { category?: string, date?: string }) {
    if (!eventsGrid) {
        console.error("Target element #events-grid not found in HTML.");
        return;
    }


    let events = DataStore.getAllEvents();

  
    if (filterOptions?.category && filterOptions.category !== 'all') {
        events = events.filter(e => e.category === filterOptions.category);
    }
    if (filterOptions?.date) {
        events = events.filter(e => e.date === filterOptions.date);
    }

    
    eventsGrid.innerHTML = '';

    if (events.length === 0) {
        eventsGrid.innerHTML = '<p class="empty-msg">No events found matching your criteria.</p>';
        return;
    }

    
    events.forEach(event => {
        const card = document.createElement('div');
        card.className = 'event-card';
        
       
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

        
        const regBtn = card.querySelector('.btn-register');
        regBtn?.addEventListener('click', () => handleRegistration(event.id));

        eventsGrid.appendChild(card);
    });
}


function handleRegistration(eventId: number) {
    const result = DataStore.registerUser(eventId, currentUser.id, currentUser.fullName);
    
    if (result.success) {
        alert("Success: " + result.message);
        renderEvents(); 
    } else {
        alert("Error: " + result.message);
    }
}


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


window.addEventListener('focus', () => renderEvents());
window.addEventListener('DOMContentLoaded', () => renderEvents());