// js/contact-storage.js - Contact form storage management

const ContactStorage = {
    STORAGE_KEY: 'portfolio_contacts',

    // Save a new contact
    saveContact(contactData) {
        const contacts = this.getAllContacts();
        const newContact = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            ...contactData
        };
        contacts.push(newContact);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(contacts));
        return newContact;
    },

    // Get all contacts
    getAllContacts() {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },

    // Get contact by ID
    getContactById(id) {
        const contacts = this.getAllContacts();
        return contacts.find(contact => contact.id === id);
    },

    // Delete contact by ID
    deleteContact(id) {
        const contacts = this.getAllContacts();
        const filtered = contacts.filter(contact => contact.id !== id);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filtered));
        return true;
    },

    // Delete all contacts
    clearAllContacts() {
        localStorage.removeItem(this.STORAGE_KEY);
        return true;
    },

    // Get contact count
    getContactCount() {
        return this.getAllContacts().length;
    },

    // Search contacts
    searchContacts(query) {
        const contacts = this.getAllContacts();
        const lowerQuery = query.toLowerCase();
        return contacts.filter(contact =>
            contact.fullname.toLowerCase().includes(lowerQuery) ||
            contact.email.toLowerCase().includes(lowerQuery) ||
            contact.phone.includes(lowerQuery) ||
            contact.message.toLowerCase().includes(lowerQuery)
        );
    },

    // Export to CSV
    exportToCSV() {
        const contacts = this.getAllContacts();
        if (contacts.length === 0) {
            return null;
        }

        // CSV headers
        const headers = ['ID', 'Date', 'Full Name', 'Email', 'Phone', 'Message'];
        const csvRows = [headers.join(',')];

        // Add data rows
        contacts.forEach(contact => {
            const row = [
                contact.id,
                new Date(contact.timestamp).toLocaleString(),
                `"${contact.fullname}"`,
                contact.email,
                contact.phone,
                `"${contact.message.replace(/"/g, '""')}"` // Escape quotes
            ];
            csvRows.push(row.join(','));
        });

        return csvRows.join('\n');
    },

    // Export to JSON
    exportToJSON() {
        const contacts = this.getAllContacts();
        return JSON.stringify(contacts, null, 2);
    },

    // Download file
    downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
};

// Make available globally
window.ContactStorage = ContactStorage;
