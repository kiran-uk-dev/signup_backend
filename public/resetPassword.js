
const resetPasswordForm = document.getElementById('resetPasswordForm');

resetPasswordForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const newPassword = document.getElementById('newPassword').value;

    const message = document.getElementById('message');

    if (!email || !newPassword) {
        message.style.color = 'red';
        message.textContent = 'All fields are required';
        return;
    }

    try {
        const response = await fetch('/api/reset-password', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                newPassword
            })
        });

       
        const result = await response.text();

        console.log('Status:', response.status);
        console.log('Response:', result);

       
        let data;

        try {
            data = JSON.parse(result);
        } catch (error) {
            throw new Error(
                'Server returned HTML instead of JSON. Check backend route.'
            );
        }

        
        if (!response.ok) {
            message.style.color = 'red';
            message.textContent = data.message;
            return;
        }

       
        message.style.color = 'green';
        message.textContent = data.message;

        resetPasswordForm.reset();

    } catch (error) {
        message.style.color = 'red';
        message.textContent = error.message;

        console.error('Reset Password Error:', error);
    }
});
