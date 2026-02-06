// js/contact-form.js

// Contact Form WhatsApp Integration
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const whatsappNumber = '254794862787'; // Kenya format: +254 794862787

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form values
            const fullname = document.getElementById('fullname').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();

            // Basic validation
            if (!fullname || !email || !phone || !message) {
                alert('Please fill in all required fields.');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Phone validation (basic)
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(phone)) {
                alert('Please enter a valid phone number.');
                return;
            }

            // Format message for WhatsApp
            const whatsappMessage = `*New Contact Form Submission*\n\n` +
                `*Name:* ${fullname}\n` +
                `*Email:* ${email}\n` +
                `*Phone:* ${phone}\n\n` +
                `*Message:*\n${message}`;

            // Encode message for URL
            const encodedMessage = encodeURIComponent(whatsappMessage);

            // Create WhatsApp API URL
            const whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;

            // Save contact to localStorage
            if (window.ContactStorage) {
                ContactStorage.saveContact({
                    fullname,
                    email,
                    phone,
                    message
                });
                console.log('Contact saved to storage');
            }

            // Show loading state
            const submitBtn = contactForm.querySelector('.btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Open WhatsApp in new tab
            window.open(whatsappURL, '_blank');

            // Show success message
            setTimeout(() => {
                alert(`Thank you, ${fullname}! Your message is being sent to WhatsApp.\n\nPlease complete the send in the WhatsApp window that just opened.`);

                // Reset form
                contactForm.reset();

                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1000);

            // Log for debugging
            console.log('WhatsApp URL:', whatsappURL);
            console.log('Form Data:', { fullname, email, phone, message });
        });
    }
});
