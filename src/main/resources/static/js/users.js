let currentUsers = [];

async function loadUsers() {
    try {
        currentUsers = await getUsers();
        renderUsersTable(currentUsers);
    } catch (error) {
        console.error('Error loading users:', error);
    }
}

function renderUsersTable(users) {
    const tbody = document.querySelector('#usersTable tbody');
    tbody.innerHTML = '';
    users.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>
                <button class="btn-edit" onclick="editUser(${user.id})">Edit</button>
                <button class="btn-delete" onclick="deleteUserHandler(${user.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function resetForm() {
    document.getElementById('userForm').reset();
    document.getElementById('userId').value = '';
    document.getElementById('formTitle').textContent = 'Add New User';
    document.getElementById('submitBtn').textContent = 'Add User';
    document.getElementById('cancelBtn').style.display = 'none';
}

async function editUser(id) {
    const user = await getUser(id);
    if (user) {
        document.getElementById('userId').value = user.id;
        document.getElementById('name').value = user.name;
        document.getElementById('email').value = user.email;
        document.getElementById('phone').value = user.phone;
        document.getElementById('formTitle').textContent = 'Edit User';
        document.getElementById('submitBtn').textContent = 'Update User';
        document.getElementById('cancelBtn').style.display = 'inline-block';
    }
}

async function deleteUserHandler(id) {
    if (confirm('Are you sure you want to delete this user?')) {
        try {
            await deleteUser(id);
            await loadUsers();
        } catch (error) {
            console.error('Error deleting user:', error);
            alert('Error deleting user');
        }
    }
}

document.getElementById('userForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const user = {
        id: document.getElementById('userId').value ? parseInt(document.getElementById('userId').value) : null,
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value
    };
    try {
        await saveUser(user);
        resetForm();
        await loadUsers();
    } catch (error) {
        console.error('Error saving user:', error);
        alert('Error saving user');
    }
});

document.addEventListener('DOMContentLoaded', loadUsers);