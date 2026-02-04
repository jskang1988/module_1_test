document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            // Simple authentication
            if (username === 'admin' && password === 'admin123') {
                // Store login status
                sessionStorage.setItem('isLoggedIn', 'true');
                sessionStorage.setItem('username', username);

                // Redirect to dashboard
                window.location.href = 'dashboard.html';
            } else {
                alert('아이디 또는 비밀번호가 올바르지 않습니다.');
            }
        });
    }
});
