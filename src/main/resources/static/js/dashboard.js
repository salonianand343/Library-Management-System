async function loadDashboard() {
    try {
        const stats = await getDashboard();
        document.getElementById('totalBooks').textContent = stats.totalBooks || 0;
        document.getElementById('totalUsers').textContent = stats.totalUsers || 0;
        document.getElementById('booksIssued').textContent = stats.booksIssued || 0;
        document.getElementById('availableBooks').textContent = stats.availableBooks || 0;
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

document.addEventListener('DOMContentLoaded', loadDashboard);