// js/admin-settings.js - Settings page functionality

document.addEventListener('DOMContentLoaded', () => {
    const passwordForm = document.getElementById('passwordForm');
    const siteForm = document.getElementById('siteForm');
    const exportAllDataBtn = document.getElementById('exportAllData');
    const clearAllDataBtn = document.getElementById('clearAllData');

    // Password change
    if (passwordForm) {
        passwordForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const current = document.getElementById('currentPassword').value;
            const newPass = document.getElementById('newPassword').value;
            const confirm = document.getElementById('confirmPassword').value;

            // Get stored password (default is '2005')
            const storedPassword = localStorage.getItem('admin_password') || '2005';

            if (current !== storedPassword) {
                alert('❌ Current password is incorrect!');
                return;
            }

            if (newPass !== confirm) {
                alert('❌ New passwords do not match!');
                return;
            }

            if (newPass.length < 4) {
                alert('❌ Password must be at least 4 characters!');
                return;
            }

            // Save new password
            localStorage.setItem('admin_password', newPass);
            alert('✅ Password updated successfully!');
            passwordForm.reset();
        });
    }

    // Site settings
    if (siteForm) {
        // Load saved settings
        const savedTitle = localStorage.getItem('site_title');
        const savedEmail = localStorage.getItem('admin_email');

        if (savedTitle) document.getElementById('siteTitle').value = savedTitle;
        if (savedEmail) document.getElementById('adminEmail').value = savedEmail;

        siteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const title = document.getElementById('siteTitle').value;
            const email = document.getElementById('adminEmail').value;

            localStorage.setItem('site_title', title);
            localStorage.setItem('admin_email', email);

            alert('✅ Site settings saved successfully!');
        });
    }

    // Theme selector
    const themeRadios = document.querySelectorAll('input[name="theme"]');
    themeRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'dark') {
                document.body.classList.add('dark-mode');
                localStorage.setItem('theme', 'dark');
            } else {
                document.body.classList.remove('dark-mode');
                localStorage.setItem('theme', 'light');
            }
        });
    });

    // Export all data
    if (exportAllDataBtn) {
        exportAllDataBtn.addEventListener('click', () => {
            const json = ContactStorage.exportToJSON();
            const filename = `portfolio_data_${new Date().toISOString().split('T')[0]}.json`;
            ContactStorage.downloadFile(json, filename, 'application/json');
            alert('✅ All data exported successfully!');
        });
    }

    // Clear all data
    if (clearAllDataBtn) {
        clearAllDataBtn.addEventListener('click', () => {
            if (confirm('⚠️ Are you sure you want to delete ALL data? This cannot be undone!')) {
                if (confirm('⚠️ Final confirmation: This will delete all contacts permanently!')) {
                    ContactStorage.clearAllContacts();
                    alert('✅ All data has been cleared.');
                }
            }
        });
    }
});
