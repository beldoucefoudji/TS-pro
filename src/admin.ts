import { DataStore } from './models/main.js';

// 1. Elements Selection (Match the IDs in your HTML)
const eventForm = document.getElementById('event-form') as HTMLFormElement;
const messageDiv = document.getElementById('form-message');

// 2. Auth Check
const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
if (!currentUser || currentUser.role !== 'Admin') {
    alert("Access Denied. Admins only.");
    window.location.href = 'login.html';
}

// 3. Form Submission
if (eventForm) {
    eventForm.addEventListener('submit', (e: Event) => {
        e.preventDefault();

        // Get values manually by ID (matching your HTML)
        const titleVal = (document.getElementById('title') as HTMLInputElement).value;
        const descVal = (document.getElementById('description') as HTMLTextAreaElement).value;
        const dateVal = (document.getElementById('date') as HTMLInputElement).value;
        const locVal = (document.getElementById('location') as HTMLInputElement).value;
        const catVal = (document.getElementById('category') as HTMLSelectElement).value;
        const capVal = parseInt((document.getElementById('capacity') as HTMLInputElement).value);

        try {
            // Save using DataStore
            const newEvent = DataStore.addEvent({
                title: titleVal,
                description: descVal,
                date: dateVal,
                location: locVal,
                category: catVal as any,
                maxCapacity: capVal,
                organizerId: currentUser.id
            });

            if (newEvent) {
                if (messageDiv) {
                    messageDiv.innerHTML = `<p style="color: green;">Success! Event published.</p>`;
                }
                alert("Event Created Successfully!");
                
                // Redirect to the Student View page to see the result
                // Update this path to match your actual file location
                window.location.href = "student.html"; 
            }
        } catch (error) {
            console.error("Error:", error);
            if (messageDiv) messageDiv.innerHTML = `<p style="color: red;">Error saving event.</p>`;
        }
    });
    function renderAdminEvents() {
    const adminGrid = document.getElementById('admin-events-grid');
    if (!adminGrid) return;

    const events = DataStore.getAllEvents();
    adminGrid.innerHTML = '';

    events.forEach(event => {
        const row = document.createElement('div');
        row.className = 'admin-event-item';
        row.innerHTML = `
            <span>${event.title} (${event.date})</span>
            <button class="btn-delete" data-id="${event.id}">Delete Event</button>
        `;

        // Add click listener for deletion
        row.querySelector('.btn-delete')?.addEventListener('click', () => {
            if (confirm(`Are you sure you want to delete "${event.title}"?`)) {
                DataStore.deleteEvent(event.id);
                renderAdminEvents(); // Refresh the list immediately
            }
        });

        adminGrid.appendChild(row);
    });
}function showParticipants(eventId: number) {
    // 1. Get all registrations
    const allRegs = DataStore.getAllRegistrations();
    
    // 2. Filter for this specific event
    const eventParticipants = allRegs.filter(reg => reg.eventId === eventId);
    
    // 3. Display the list (e.g., in an alert or a dedicated modal/div)
    if (eventParticipants.length === 0) {
        alert("No students have registered for this event yet.");
    } else {
        const names = eventParticipants.map(p => `- ${p.userFullName}`).join('\n');
        alert(`Participants for this event:\n${names}`);
    }
}
function renderAdminManagement() {
    const listContainer = document.getElementById('admin-events-list');
    const countDisplay = document.getElementById('total-events');
    if (!listContainer) return;

    const events = DataStore.getAllEvents();
    if (countDisplay) countDisplay.textContent = `${events.length} Events Total`;

    listContainer.innerHTML = ''; 

    events.forEach(event => {
        const card = document.createElement('div');
        card.className = 'admin-card';

        card.innerHTML = `
            <div class="event-info">
                <h4>${event.title}</h4>
                <p>📍 ${event.location} | 📅 ${event.date}</p>
            </div>
            <div class="admin-actions">
                <button class="btn-manage btn-view-list" data-id="${event.id}">
                    👥 View Registered
                </button>
                <button class="btn-manage btn-delete-event" data-id="${event.id}">
                    🗑️ Delete
                </button>
            </div>
        `;

        // Action: View Participants
        card.querySelector('.btn-view-list')?.addEventListener('click', () => {
            const participants = DataStore.getAllRegistrations().filter(r => r.eventId === event.id);
            if (participants.length === 0) {
                alert("No one has registered for this event yet.");
            } else {
                const list = participants.map(p => p.userFullName).join("\n");
                alert(`Registered Students for ${event.title}:\n\n${list}`);
            }
        });

        // Action: Delete Event
        card.querySelector('.btn-delete-event')?.addEventListener('click', () => {
            if (confirm(`Are you sure you want to permanently delete "${event.title}"?`)) {
                DataStore.deleteEvent(event.id);
                renderAdminManagement(); // Refresh UI
            }
        });

        listContainer.appendChild(card);
    });
}


// Run this when the admin page loads
window.addEventListener('DOMContentLoaded', renderAdminManagement);
}