// Ejemplo de cómo usar JavaScript para validar y enviar el formulario
const form = document.querySelector('form');
form.addEventListener('submit', (event) => {
  const input = form.querySelector('input[type="text"]');
  if (input.value.trim() === '') {
    alert('Por favor, ingrese un producto para buscar.');
    event.preventDefault(); // Detiene el envío del formulario
  }
});
