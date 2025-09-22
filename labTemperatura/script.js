// Conversión de temperatura: Celsius a Fahrenheit y Kelvin

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('tempForm');
    const input = document.getElementById('celsiusInput');
    const resultDiv = document.getElementById('result');
    const errorDiv = document.getElementById('error');

    function convertirTemperatura(celsius) {
        const kelvin = celsius + 273.15;
        const fahrenheit = celsius * 9/5 + 32;
        return {
            kelvin: kelvin,
            fahrenheit: fahrenheit
        };
    }

    function mostrarResultado(kelvin, fahrenheit) {
        resultDiv.innerHTML = `Grados Kelvin: ${kelvin.toFixed(2)}<br>Grados Fahrenheit: ${fahrenheit.toFixed(2)}`;
    }

    function mostrarError(mensaje) {
        errorDiv.textContent = mensaje;
        resultDiv.innerHTML = '';
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        errorDiv.textContent = '';
        const valor = input.value.trim();
        const celsius = Number(valor);
        if (valor === '' || isNaN(celsius)) {
            mostrarError('Por favor ingresa un número válido.');
            input.value = '';
            input.focus();
            return;
        }
        const { kelvin, fahrenheit } = convertirTemperatura(celsius);
        mostrarResultado(kelvin, fahrenheit);
    });
    errorDiv.style.display = 'block'; // para mostrar
    errorDiv.style.display = 'none';  // para ocultar
});