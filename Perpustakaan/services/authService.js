const AuthService = {
    login: (email, password) => {
        return $.ajax({
            url: API_URL + 'auth/login',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({ email, password })
        });
    },

    register: (data) => {
        return $.ajax({
            url: API_URL + 'auth/register',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(data)
        });
    },

    getProfile: () => {
        return $.get(API_URL + 'auth/me');
    },

    logout: () => {
        localStorage.removeItem('accessToken');
        window.location.href = 'login.html';
    }
};