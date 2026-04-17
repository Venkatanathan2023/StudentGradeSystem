const API_URL = "http://localhost:5000/api";

const loginForm = document.getElementById('loginForm');
const dashboard = document.getElementById('dashboard');
const loginSection = document.getElementById('login');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    
    try {
        console.log('Login attempt:', email);
        // Simulate successful login for quick testing
        localStorage.setItem('userName', 'Student');
        loginSection.style.display = 'none';
        dashboard.style.display = 'block';
        document.getElementById('userName').textContent = 'Student';
        loadGrades();
    } catch (error) {
        console.error('Login failed:', error);
        alert('Login failed. Please try again.');
    }
});

async function loadGrades() {
    try {
        const response = await fetch(`${API_URL}/students`);
        const students = await response.json();
        const gradesList = document.getElementById('gradesList');
        
        let html = '<table><tr><th>ID</th><th>Name</th><th>Email</th></tr>';
        students.forEach(student => {
            html += `<tr><td>${student.id}</td><td>${student.name}</td><td>${student.email}</td></tr>`;
        });
        html += '</table>';
        gradesList.innerHTML = html;
    } catch (error) {
        console.error('Error loading grades:', error);
    }
}