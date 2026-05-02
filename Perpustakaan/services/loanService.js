const LoanService = {
    getLoans: () => $.get(API_URL + 'loans'),

    loanBook: (bookId) => $.ajax({
    url: API_URL + 'loans',
    method: 'POST',
    contentType: 'application/json',
    data: JSON.stringify({
        bookId: bookId,
        borrowDays: 7
        })
    })
};