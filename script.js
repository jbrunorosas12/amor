// Verificar si ya está logueado al cargar la página
window.addEventListener('load', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        document.getElementById('loginContainer').style.display = 'none';
        document.getElementById('diaryContainer').style.display = 'flex';
    }
});

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const password = document.getElementById('password').value;
    const mensaje = document.getElementById('mensaje');
    
    // Contraseña correcta (fecha)
    const passwordCorreta = '12-03-2024';
    
    // Validar contraseña
    if (password === passwordCorreta) {
        // Guardar estado de login
        localStorage.setItem('isLoggedIn', 'true');
        
        // Ocultar login y mostrar diario
        document.getElementById('loginContainer').style.display = 'none';
        document.getElementById('diaryContainer').style.display = 'flex';
    } else {
        mensaje.textContent = 'Contraseña incorrecta. Intenta de nuevo.';
        mensaje.classList.remove('success');
        mensaje.classList.add('error');
    }
});

function logout() {
    // Eliminar estado de login
    localStorage.setItem('isLoggedIn', 'false');
    
    document.getElementById('loginContainer').style.display = 'flex';
    document.getElementById('diaryContainer').style.display = 'none';
    document.getElementById('loginForm').reset();
}
