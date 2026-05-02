const API_URL = 'https://library-api-lime.vercel.app/api/';

$.ajaxSetup({
    beforeSend: function(xhr){
        const token = localStorage.getItem('accessToken');
        if(token){
            xhr.setRequestHeader('Authorization', 'Bearer ' + token);
        }
    }
});
// global error handler
$(document).ajaxError(function(event, jqXHR, ajaxSettings){

    const url = ajaxSettings.url;

    const isAuth =
        url.includes('auth/login') ||
        url.includes('auth/register') ||
        url.includes('auth/refresh');

    if (jqXHR.status === 401 && !isAuth) {
        return $.ajax({
            url: API_URL + 'auth/refresh',
            method: 'POST',
            xhrFields: { withCredentials: true }
        }).done(function(res){
            localStorage.setItem('accessToken', res.accessToken);

            // ulang request sebelumnya
            $.ajax(ajaxSettings);
        }).fail(() => {
            localStorage.removeItem('accessToken');
            window.location.href = '../pages/login.html';
        });
    }

    // forbidden
    if (jqXHR.status === 403) {
        alert("Akses ditolak!");
    }
});