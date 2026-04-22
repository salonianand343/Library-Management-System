let allBooks = [];
let allUsers = [];
let allTransactions = [];

async function loadData() {
    try {
        allBooks = await getBooks();
        allUsers = await getUsers();
        allTransactions = await getTransactions();
        
        populateBookSelect();
        populateUserSelect();
        populateTransactionSelect();
        renderTransactionsTable();
    } catch (error) {
        console.error('Error loading data:', error);
    }
}

function populateBookSelect() {
    const select = document.getElementById('issueBookSelect');
    select.innerHTML = '<option value="">-- Select Book --</option>';
    allBooks.filter(book => book.availableQuantity > 0).forEach(book => {
        select.innerHTML += `<option value="${book.id}">${book.title} (${book.availableQuantity} available)</option>`;
    });
}

function populateUserSelect() {
    const select = document.getElementById('issueUserSelect');
    select.innerHTML = '<option value="">-- Select User --</option>';
    allUsers.forEach(user => {
        select.innerHTML += `<option value="${user.id}">${user.name}</option>`;
    });
}

function populateTransactionSelect() {
    const select = document.getElementById('returnTransactionSelect');
    select.innerHTML = '<option value="">-- Select Issued Book --</option>';
    allTransactions.forEach(t => {
        if (t.status === 'ISSUED') {
            const book = allBooks.find(b => b.id === t.bookId);
            const user = allUsers.find(u => u.id === t.userId);
            const bookTitle = book ? book.title : 'Unknown';
            const userName = user ? user.name : 'Unknown';
            select.innerHTML += `<option value="${t.id}">${bookTitle} - ${userName} (Due: ${t.dueDate})</option>`;
        }
    });
}

async function renderTransactionsTable() {
    const tbody = document.querySelector('#transactionsTable tbody');
    tbody.innerHTML = '';
    for (const t of allTransactions) {
        const book = allBooks.find(b => b.id === t.bookId);
        const user = allUsers.find(u => u.id === t.userId);
        const bookTitle = book ? book.title : 'Unknown';
        const userName = user ? user.name : 'Unknown';
        
        const today = new Date();
        const dueDate = new Date(t.dueDate);
        const isOverdue = t.status === 'ISSUED' && today > dueDate;
        
        let statusClass = '';
        if (t.status === 'ISSUED') {
            statusClass = isOverdue ? 'overdue' : 'status-issued';
        } else {
            statusClass = 'status-returned';
        }
        
        const fine = t.fine ? t.fine.toFixed(2) : '-';
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${t.id}</td>
            <td>${bookTitle}</td>
            <td>${userName}</td>
            <td>${t.issueDate}</td>
            <td>${t.dueDate}</td>
            <td>${t.returnDate || '-'}</td>
            <td class="${statusClass}">${t.status}</td>
            <td>${fine}</td>
            <td>${t.status === 'ISSUED' ? `<button class="btn-return" onclick="returnBookHandler(${t.id})">Return</button>` : '-'}</td>
        `;
        tbody.appendChild(tr);
    }
}

async function issueBookHandler(e) {
    e.preventDefault();
    const bookId = parseInt(document.getElementById('issueBookSelect').value);
    const userId = parseInt(document.getElementById('issueUserSelect').value);
    
    if (!bookId || !userId) {
        alert('Please select both book and user');
        return;
    }
    
    try {
        const result = await issueBook(bookId, userId);
        alert(result.message);
        document.getElementById('issueForm').reset();
        await loadData();
    } catch (error) {
        console.error('Error issuing book:', error);
        alert('Error issuing book');
    }
}

async function returnBookHandler(transactionId) {
    if (confirm('Return this book?')) {
        try {
            const result = await returnBook(transactionId);
            alert(result.message);
            await loadData();
        } catch (error) {
            console.error('Error returning book:', error);
            alert('Error returning book');
        }
    }
}

document.getElementById('issueForm').addEventListener('submit', issueBookHandler);
document.getElementById('returnForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const transactionId = parseInt(document.getElementById('returnTransactionSelect').value);
    if (!transactionId) {
        alert('Please select a transaction');
        return;
    }
    await returnBookHandler(transactionId);
});

document.addEventListener('DOMContentLoaded', loadData);