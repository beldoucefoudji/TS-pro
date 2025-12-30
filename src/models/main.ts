
export type UserRole = 'Admin' | 'Student';
export type EventCategory = 'conference' | 'sport' | 'workshop' | 'other';

export class User {
    constructor(
        public id: number,
        public fullName: string,
        public username: string,
        public email: string,
        public password: string,
        public role: UserRole
    ) {}
}

export class StJeanEvent {
    constructor(
        public id: number,
        public title: string,
        public description: string,
        public date: string, 
        public location: string,
        public category: EventCategory,
        public maxCapacity: number,
        public organizerId: number
    ) {}

    public isExpired(): boolean {
        return new Date(this.date) < new Date();
    }
}

export class Registration {
    constructor(
        public id: number,
        public eventId: number,
        public userId: number,
        public userFullName: string,
        public registrationDate: string
    ) {}
}


export class DataStore {
    private static get users(): User[] { return this.loadData('users', User); }
    private static get events(): StJeanEvent[] { return this.loadData('events', StJeanEvent); }
    private static get registrations(): Registration[] { return this.loadData('registrations', Registration); }

    private static getNextId(items: { id: number }[]): number {
        return items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
    }

    private static saveData(key: string, data: any): void {
        localStorage.setItem(key, JSON.stringify(data));
    }

    private static loadData<T>(key: string, className: any): T[] {
        const data = localStorage.getItem(key);
        const rawArray = data ? JSON.parse(data) : [];
        return rawArray.map((item: any) => Object.assign(Object.create(className.prototype), item));
    }

    static signUp(fullName: string, username: string, email: string, password: string): boolean {
        const currentUsers = this.users;
        if (currentUsers.some(u => u.username === username || u.email === email)) return false;
        const newUser = new User(this.getNextId(currentUsers), fullName, username, email, password, 'Student');
        this.saveData('users', [...currentUsers, newUser]);
        return true;
    }

    static login(username: string, password: string): User | undefined {
        return this.users.find(u => u.username === username && u.password === password);
    }

    static addEvent(data: Omit<StJeanEvent, 'id' | 'isExpired'>): StJeanEvent {
        const newEvent = new StJeanEvent(this.getNextId(this.events), data.title, data.description, data.date, data.location, data.category, data.maxCapacity, data.organizerId);
        this.saveData('events', [...this.events, newEvent]);
        return newEvent; 
    }

    static deleteEvent(eventId: number): void {
        this.saveData('events', this.events.filter(e => e.id !== eventId));
        this.saveData('registrations', this.registrations.filter(r => r.eventId !== eventId));
    }

    static getAllEvents(): StJeanEvent[] { return this.events; }
    static getAllRegistrations(): Registration[] { return this.registrations; }

    static registerUser(eventId: number, userId: number, userFullName: string): { success: boolean, message: string } {
        const event = this.events.find(e => e.id === eventId);
        if (!event) return { success: false, message: "Event not found." };
        if (event.isExpired()) return { success: false, message: "Registration failed: Date has passed." };
        if (this.registrations.filter(r => r.eventId === eventId).length >= event.maxCapacity) return { success: false, message: "Registration failed: Event is full." };
        if (this.registrations.some(r => r.eventId === eventId && r.userId === userId)) return { success: false, message: "Registration failed: Already registered." };

        const newReg = new Registration(this.getNextId(this.registrations), eventId, userId, userFullName, new Date().toISOString());
        this.saveData('registrations', [...this.registrations, newReg]);
        return { success: true, message: "Registration successful!" };
    }

    static {
        const currentUsers = JSON.parse(localStorage.getItem('users') || '[]');
        if (!currentUsers.some((u: any) => u.role === 'Admin')) {
            currentUsers.push(new User(1, "System Admin", "admin", "admin@institutsaintjean.org", "123", 'Admin'));
            localStorage.setItem('users', JSON.stringify(currentUsers));
        }
    }
}

const themeBtn = document.getElementById('theme-toggle') as HTMLButtonElement;
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    if (themeBtn) themeBtn.textContent = '☀️ Light Mode';
}

themeBtn?.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    if (themeBtn) themeBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});