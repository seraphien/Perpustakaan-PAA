const FineService = {
    getFines: () => {
        return $.get(API_URL + 'fines');
    }
};