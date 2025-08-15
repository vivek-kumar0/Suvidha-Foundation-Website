document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    const emailInput = form.querySelector('input[name="email"]');
    const nameInput = form.querySelector('input[name="name"]');
    const phoneInput = form.querySelector('input[name="phone"]');
    const messageInput = form.querySelector('textarea[name="message"]');

    // Function to handle placeholder
    function handlePlaceholder(input, placeholderText) {
        input.setAttribute('placeholder', placeholderText);
        
        input.addEventListener('focus', function() {
            input.setAttribute('placeholder', '');
        });

        input.addEventListener('blur', function() {
            if (input.value === '') {
                input.setAttribute('placeholder', placeholderText);
            }
        });
    }

    // Initialize placeholders
    handlePlaceholder(nameInput, 'Username'); // Set your desired placeholder text
    handlePlaceholder(emailInput, 'Email');   // Set your desired placeholder text
    handlePlaceholder(phoneInput, 'Phone');   // Set your desired placeholder text
    handlePlaceholder(messageInput, 'Message'); // Set your desired placeholder text

    form.addEventListener('submit', function(event) {
        const emailValue = emailInput.value;

        // Simple email regex for validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(emailValue)) {
            event.preventDefault(); // Prevent form submission
            alert('Please enter a valid email'); // Show alert
            emailInput.focus(); // Focus back on the email input
        }
    });
});

document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    const formData = {
      name: this.name.value,
      email: this.email.value,
      phone: this.phone.value,
      message: this.message.value
    };

    // Send data to the backend
    fetch('YOUR_BACKEND_URL_HERE', { // Replace with your backend URL
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
      console.log('Success:', data);
      alert('Message sent successfully!'); // Show success message
    })
    .catch((error) => {
      console.error('Error:', error);
      alert('Error sending message.'); // Show error message
    });
  });