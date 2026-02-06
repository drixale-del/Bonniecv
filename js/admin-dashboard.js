// js/admin-dashboard.js - Dashboard statistics and recent contacts

document.addEventListener('DOMContentLoaded', () => {
    const totalContactsEl = document.getElementById('totalContacts');
    const todayContactsEl = document.getElementById('todayContacts');
    const recentContactsEl = document.getElementById('recentContacts');

    // Load statistics
    function loadStats() {
        const contacts = ContactStorage.getAllContacts();

        // Total contacts
        if (totalContactsEl) {
            totalContactsEl.textContent = contacts.length;
        }

        // Today's contacts
        if (todayContactsEl) {
            const today = new Date().toDateString();
            const todayCount = contacts.filter(contact =>
                new Date(contact.timestamp).toDateString() === today
            ).length;
            todayContactsEl.textContent = todayCount;
        }

        // Recent contacts (last 5)
        if (recentContactsEl) {
            const recent = contacts.slice(-5).reverse();

            if (recent.length === 0) {
                recentContactsEl.innerHTML = '<p class="empty-message">No contact messages yet.</p>';
            } else {
                recentContactsEl.innerHTML = recent.map(contact => `
                    <div class="recent-item">
                        <div class="recent-header">
                            <strong>${contact.fullname}</strong>
                            <span class="recent-date">${new Date(contact.timestamp).toLocaleString()}</span>
                        </div>
                        <div class="recent-body">
                            <p><strong>Email:</strong> ${contact.email}</p>
                            <p><strong>Phone:</strong> ${contact.phone}</p>
                            <p><strong>Message:</strong> ${contact.message.substring(0, 100)}${contact.message.length > 100 ? '...' : ''}</p>
                        </div>
                    </div>
                `).join('');
            }
        }
    }

    // Initial load
    loadStats();

    // Refresh stats every 30 seconds
    setInterval(loadStats, 30000);
});
