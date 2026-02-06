// js/admin-contacts.js - Admin contacts page functionality

document.addEventListener('DOMContentLoaded', () => {
    const contactsBody = document.getElementById('contactsBody');
    const emptyState = document.getElementById('emptyState');
    const searchInput = document.getElementById('searchInput');
    const exportCSVBtn = document.getElementById('exportCSV');
    const exportJSONBtn = document.getElementById('exportJSON');
    const clearAllBtn = document.getElementById('clearAll');

    // Load and display contacts
    function loadContacts(contacts = null) {
        const data = contacts || ContactStorage.getAllContacts();

        if (data.length === 0) {
            contactsBody.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        contactsBody.innerHTML = data.map(contact => `
            <tr>
                <td>${contact.id}</td>
                <td>${new Date(contact.timestamp).toLocaleString()}</td>
                <td>${contact.fullname}</td>
                <td><a href="mailto:${contact.email}">${contact.email}</a></td>
                <td><a href="tel:${contact.phone}">${contact.phone}</a></td>
                <td class="message-cell">${contact.message}</td>
                <td>
                    <button class="btn-delete" onclick="deleteContact(${contact.id})">🗑️ Delete</button>
                </td>
            </tr>
        `).join('');
    }

    // Delete contact
    window.deleteContact = function (id) {
        if (confirm('Are you sure you want to delete this contact?')) {
            ContactStorage.deleteContact(id);
            loadContacts();
        }
    };

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            if (query) {
                const results = ContactStorage.searchContacts(query);
                loadContacts(results);
            } else {
                loadContacts();
            }
        });
    }

    // Export to CSV
    if (exportCSVBtn) {
        exportCSVBtn.addEventListener('click', () => {
            const csv = ContactStorage.exportToCSV();
            if (csv) {
                const filename = `contacts_${new Date().toISOString().split('T')[0]}.csv`;
                ContactStorage.downloadFile(csv, filename, 'text/csv');
                alert('✅ Contacts exported to CSV successfully!');
            } else {
                alert('❌ No contacts to export.');
            }
        });
    }

    // Export to JSON
    if (exportJSONBtn) {
        exportJSONBtn.addEventListener('click', () => {
            const json = ContactStorage.exportToJSON();
            const contacts = JSON.parse(json);
            if (contacts.length > 0) {
                const filename = `contacts_${new Date().toISOString().split('T')[0]}.json`;
                ContactStorage.downloadFile(json, filename, 'application/json');
                alert('✅ Contacts exported to JSON successfully!');
            } else {
                alert('❌ No contacts to export.');
            }
        });
    }

    // Clear all contacts
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', () => {
            if (confirm('⚠️ Are you sure you want to delete ALL contacts? This cannot be undone!')) {
                if (confirm('⚠️ Final confirmation: Delete all contacts?')) {
                    ContactStorage.clearAllContacts();
                    loadContacts();
                    alert('✅ All contacts have been deleted.');
                }
            }
        });
    }

    // Initial load
    loadContacts();
});
