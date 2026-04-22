// const API_BASE = '/api';
const API_BASE = 'http://localhost:8080/api';

async function apiCall(endpoint, method = 'GET', body = null) {
    const options = {
        method,
        headers: { 'Content-Type': 'application/json' }
    };
    if (body) {
        options.body = JSON.stringify(body);
    }
    const response = await fetch(`${API_BASE}${endpoint}`, options);
    return response.json();
}

async function getBooks() {
    return apiCall('/books');
}

async function searchBooksApi(query) {
    return apiCall(`/books/search?query=${encodeURIComponent(query || '')}`);
}

async function getBook(id) {
    return apiCall(`/books/${id}`);
}

async function saveBook(book) {
    if (book.id) {
        return apiCall(`/books/${book.id}`, 'PUT', book);
    }
    return apiCall('/books', 'POST', book);
}

async function deleteBook(id) {
    return apiCall(`/books/${id}`, 'DELETE');
}

async function getUsers() {
    return apiCall('/users');
}

async function getUser(id) {
    return apiCall(`/users/${id}`);
}

async function saveUser(user) {
    if (user.id) {
        return apiCall(`/users/${user.id}`, 'PUT', user);
    }
    return apiCall('/users', 'POST', user);
}

async function deleteUser(id) {
    return apiCall(`/users/${id}`, 'DELETE');
}

async function getCategories() {
    return apiCall('/categories');
}

async function saveCategory(category) {
    return apiCall('/categories', 'POST', category);
}

async function getTransactions() {
    return apiCall('/transactions');
}

async function issueBook(bookId, userId) {
    return apiCall('/transactions/issue', 'POST', { bookId, userId });
}

async function returnBook(transactionId) {
    return apiCall(`/transactions/${transactionId}/return`, 'POST');
}

async function getDashboard() {
    return apiCall('/dashboard');
}