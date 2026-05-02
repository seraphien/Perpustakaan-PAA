const BookService = {
    getBooks: (page = 1) => $.get(API_URL + 'books?page=' + page),
    createBook: (data) => $.ajax({
        url: API_URL + 'books',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(data)
    }),
    getBookById: (id) => $.get(API_URL + 'books/' + id),
    updateBook: (id, data) => $.ajax({
        url: API_URL + 'books/' + id,
        method: 'PUT',
        contentType: 'application/json',
        data: JSON.stringify(data)
    }),
    deleteBook: (id) => $.ajax({
        url: API_URL + 'books/' + id,
        method: 'DELETE'
    })
};