let currentBooks = [];

async function loadBooks() {
    try {
        currentBooks = await getBooks();
        renderBooksTable(currentBooks);
    } catch (error) {
        console.error('Error loading books:', error);
    }
}

function renderBooksTable(books) {
    const tbody = document.querySelector('#booksTable tbody');
    tbody.innerHTML = '';
    books.forEach(book => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${book.id}</td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.isbn}</td>
            <td>${book.category}</td>
            <td>${book.quantity}</td>
            <td>${book.availableQuantity}</td>
            <td>
                <button class="btn-edit" onclick="editBook(${book.id})">Edit</button>
                <button class="btn-delete" onclick="deleteBookHandler(${book.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function searchBooks() {
    const query = document.getElementById('searchInput').value.trim();
    try {
        const books = await searchBooksApi(query);
        renderBooksTable(books);
    } catch (error) {
        console.error('Error searching books:', error);
    }
}

function resetForm() {
    document.getElementById('bookForm').reset();
    document.getElementById('bookId').value = '';
    document.getElementById('formTitle').textContent = 'Add New Book';
    document.getElementById('submitBtn').textContent = 'Add Book';
    document.getElementById('cancelBtn').style.display = 'none';
}

async function editBook(id) {
    const book = await getBook(id);
    if (book) {
        document.getElementById('bookId').value = book.id;
        document.getElementById('title').value = book.title;
        document.getElementById('author').value = book.author;
        document.getElementById('isbn').value = book.isbn;
        document.getElementById('category').value = book.category;
        document.getElementById('quantity').value = book.quantity;
        document.getElementById('formTitle').textContent = 'Edit Book';
        document.getElementById('submitBtn').textContent = 'Update Book';
        document.getElementById('cancelBtn').style.display = 'inline-block';
    }
}

async function deleteBookHandler(id) {
    if (confirm('Are you sure you want to delete this book?')) {
        try {
            await deleteBook(id);
            await loadBooks();
        } catch (error) {
            console.error('Error deleting book:', error);
            alert('Error deleting book');
        }
    }
}

document.getElementById('bookForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const book = {
        id: document.getElementById('bookId').value ? parseInt(document.getElementById('bookId').value) : null,
        title: document.getElementById('title').value,
        author: document.getElementById('author').value,
        isbn: document.getElementById('isbn').value,
        category: document.getElementById('category').value,
        quantity: parseInt(document.getElementById('quantity').value)
    };
    try {
        await saveBook(book);
        resetForm();
        await loadBooks();
    } catch (error) {
        console.error('Error saving book:', error);
        alert('Error saving book');
    }
});

document.addEventListener('DOMContentLoaded', loadBooks);