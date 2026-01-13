
// Código para el botón de copiar email
const copyBtn = document.getElementById("copy-email");
const emailText = document.getElementById("email-text");

copyBtn.addEventListener("click", () => {
    const email = emailText.textContent;
    navigator.clipboard.writeText(email)
        .then(() => {
            // Cambiar texto del botón
            copyBtn.textContent = "✅ Copiado";
            
            // Volver al texto original después de 2 segundos
            setTimeout(() => {
                copyBtn.textContent = "📋 Copiar";
            }, 2000);
        })
        .catch(err => {
            console.error("Error al copiar: ", err);
        });
});



// Código para el menú hamburguesa
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
