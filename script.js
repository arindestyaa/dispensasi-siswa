// Data penyimpanan sementara (dalam aplikasi nyata akan disimpan di database)
let dispensations = JSON.parse(localStorage.getItem('dispensations')) || [];
let todayCount = parseInt(localStorage.getItem('todayCount')) || 0;
let completedCount = parseInt(localStorage.getItem('completedCount')) || 0;

// DOM Elements
const form = document.getElementById('dispensation-form');
const tableBody = document.getElementById('table-body');
const emptyRow = document.getElementById('empty-row');
const activeDispensation = document.getElementById('active-dispensation');
const todayDispensation = document.getElementById('today-dispensation');
const completedDispensation = document.getElementById('completed-dispensation');
const resetButton = document.getElementById('reset-form');
const refreshButton = document.getElementById('refresh-list');
const notificationContainer = document.getElementById('notification-container');

// Update waktu dan tanggal
function updateDateTime() {
    const now = new Date();
    
    // Format tanggal: Hari, DD Month YYYY
    const optionsDate = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = now.toLocaleDateString('id-ID', optionsDate);
    document.getElementById('current-date').textContent = formattedDate;
    
    // Format waktu: HH:MM:SS
    const formattedTime = now.toLocaleTimeString('id-ID');
    document.getElementById('current-time').textContent = formattedTime;
}

// Update statistik
function updateStats() {
    // Hitung jumlah dispensasi aktif
    const activeCount = dispensations.length;
    
    // Update tampilan
    activeDispensation.textContent = activeCount;
    todayDispensation.textContent = todayCount;
    completedDispensation.textContent = completedCount;
}

// Tampilkan notifikasi
function showNotification(message, type = 'success') {
    // Buat elemen notifikasi
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Tentukan ikon berdasarkan jenis notifikasi
    let icon = 'fas fa-check-circle';
    if (type === 'error') icon = 'fas fa-exclamation-circle';
    if (type === 'info') icon = 'fas fa-info-circle';
    
    notification.innerHTML = `
        <i class="${icon}"></i>
        <span>${message}</span>
    `;
    
    // Tambahkan ke container
    notificationContainer.appendChild(notification);
    
    // Hapus notifikasi setelah 5 detik
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.5s ease-out';
        setTimeout(() => {
           