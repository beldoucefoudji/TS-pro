export class User {
    constructor(id, fullName, username, email, password, role) {
        this.id = id;
        this.fullName = fullName;
        this.username = username;
        this.email = email;
        this.password = password;
        this.role = role;
    }
}
export class StJeanEvent {
    constructor(id, title, description, date, location, category, maxCapacity, organizerId) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.date = date;
        this.location = location;
        this.category = category;
        this.maxCapacity = maxCapacity;
        this.organizerId = organizerId;
    }
    isExpired() {
        return new Date(this.date) < new Date();
    }
}
export class Registration {
    constructor(id, eventId, userId, userFullName, registrationDate) {
        this.id = id;
        this.eventId = eventId;
        this.userId = userId;
        this.userFullName = userFullName;
        this.registrationDate = registrationDate;
    }
}
export class DataStore {
    static get users() { return this.loadData('users', User); }
    static get events() { return this.loadData('events', StJeanEvent); }
    static get registrations() { return this.loadData('registrations', Registration); }
    static getNextId(items) {
        return items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
    }
    static saveData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }
    static loadData(key, className) {
        const data = localStorage.getItem(key);
        const rawArray = data ? JSON.parse(data) : [];
        return rawArray.map((item) => Object.assign(Object.create(className.prototype), item));
    }
    static signUp(fullName, username, email, password) {
        const currentUsers = this.users;
        if (currentUsers.some(u => u.username === username || u.email === email))
            return false;
        const newUser = new User(this.getNextId(currentUsers), fullName, username, email, password, 'Student');
        this.saveData('users', [...currentUsers, newUser]);
        return true;
    }
    static login(username, password) {
        return this.users.find(u => u.username === username && u.password === password);
    }
    static addEvent(data) {
        const newEvent = new StJeanEvent(this.getNextId(this.events), data.title, data.description, data.date, data.location, data.category, data.maxCapacity, data.organizerId);
        this.saveData('events', [...this.events, newEvent]);
        return newEvent;
    }
    static deleteEvent(eventId) {
        this.saveData('events', this.events.filter(e => e.id !== eventId));
        this.saveData('registrations', this.registrations.filter(r => r.eventId !== eventId));
    }
    static getAllEvents() { return this.events; }
    static getAllRegistrations() { return this.registrations; }
    static registerUser(eventId, userId, userFullName) {
        const event = this.events.find(e => e.id === eventId);
        if (!event)
            return { success: false, message: "Event not found." };
        if (event.isExpired())
            return { success: false, message: "Registration failed: Date has passed." };
        if (this.registrations.filter(r => r.eventId === eventId).length >= event.maxCapacity)
            return { success: false, message: "Registration failed: Event is full." };
        if (this.registrations.some(r => r.eventId === eventId && r.userId === userId))
            return { success: false, message: "Registration failed: Already registered." };
        const newReg = new Registration(this.getNextId(this.registrations), eventId, userId, userFullName, new Date().toISOString());
        this.saveData('registrations', [...this.registrations, newReg]);
        return { success: true, message: "Registration successful!" };
    }
}
(() => {
    const currentUsers = JSON.parse(localStorage.getItem('users') || '[]');
    if (!currentUsers.some((u) => u.role === 'Admin')) {
        currentUsers.push(new User(1, "System Admin", "admin", "admin@institutsaintjean.org", "123", 'Admin'));
        localStorage.setItem('users', JSON.stringify(currentUsers));
    }
})();
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    if (themeBtn)
        themeBtn.textContent = '☀️ Light Mode';
}
themeBtn?.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    if (themeBtn)
        themeBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});
//# sourceMappingURL=main.js.map