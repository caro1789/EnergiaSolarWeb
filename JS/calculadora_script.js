document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('solarCalculatorForm');
    const consumoInput = document.getElementById('consumoElectrico');
    const capacidadInstaladaSpan = document.getElementById('capacidadInstalada');
    const produccionAnualSpan = document.getElementById('produccionAnual');
    const porcentajeRenovableSpan = document.getElementById('porcentajeRenovable');
    const resultsBox = document.getElementById('results');

    resultsBox.style.display = 'none';

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const consumoMensualStr = consumoInput.value;
        const consumoMensual = parseFloat(consumoMensualStr);

        if (isNaN(consumoMensual) || consumoMensual <= 0) {
            alert('Por favor, ingresa un valor de consumo eléctrico mensual válido y positivo.');
            resultsBox.style.display = 'none';
            return;
        }

        // --- Nuevo cálculo basado en el consumo del usuario ---
        const consumoAnualKWh = consumoMensual * 12;

        // Valor promedio de horas de sol anuales para estimar la capacidad
        const horasDeSolPicoAnuales = 1200; 

        // Calcular la capacidad de sistema solar necesaria para cubrir el 100% del consumo
        const capacidadNecesariaKW = consumoAnualKWh / horasDeSolPicoAnuales;

        // La producción anual estimada es igual al consumo anual del usuario
        const produccionAnualEstimada = consumoAnualKWh;

        // El porcentaje de cobertura es 100%
        const porcentajeCobertura = 100;

        // --- Mostrar los resultados en el HTML ---
        capacidadInstaladaSpan.textContent = capacidadNecesariaKW.toFixed(2);
        produccionAnualSpan.textContent = produccionAnualEstimada.toFixed(0); 
        porcentajeRenovableSpan.textContent = porcentajeCobertura.toFixed(2);

        resultsBox.style.display = 'block';
    });
    
    // --- Código para cargar la tabla de datos de Colombia ---
    const tablaBody = document.getElementById('datosTabla').getElementsByTagName('tbody')[0];
    const csvFilePath = 'modern-renewable-energy-consumption.csv';

    fetch(csvFilePath)
        .then(response => {
            if (!response.ok) {
                throw new Error(`No se pudo cargar el archivo CSV. Estado: ${response.status}`);
            }
            return response.text();
        })
        .then(csvText => {
            const filas = csvText.split('\n');
            const cabeceras = filas[0].split(',');

            const añoIndex = cabeceras.indexOf('Year');
            const biomasaIndex = cabeceras.indexOf('Geo Biomass Other - TWh');
            const solarIndex = cabeceras.indexOf('Solar Generation - TWh');
            const eolicaIndex = cabeceras.indexOf('Wind Generation - TWh');
            const hidroIndex = cabeceras.indexOf('Hydro Generation - TWh');

            // Itera sobre las filas del CSV (saltando la primera)
            for (let i = 1; i < filas.length; i++) {
                const filaDatos = filas[i].split(',');
                if (filaDatos.length > 1) {
                    const entidad = filaDatos[0];
                    const codigo = filaDatos[1];

                    // --- Filtro de datos para Colombia ---
                    if (codigo === 'COL') { 
                        const año = filaDatos[añoIndex];
                        const biomasa = parseFloat(filaDatos[biomasaIndex]).toFixed(2);
                        const solar = parseFloat(filaDatos[solarIndex]).toFixed(2);
                        const eolica = parseFloat(filaDatos[eolicaIndex]).toFixed(2);
                        const hidro = parseFloat(filaDatos[hidroIndex]).toFixed(2);

                        const nuevaFila = tablaBody.insertRow();
                        nuevaFila.insertCell(0).textContent = año;
                        nuevaFila.insertCell(1).textContent = biomasa;
                        nuevaFila.insertCell(2).textContent = solar;
                        nuevaFila.insertCell(3).textContent = eolica;
                        nuevaFila.insertCell(4).textContent = hidro;
                    }
                }
            }
        })
        .catch(error => {
            console.error('Error al cargar la tabla:', error);
            const nuevaFila = tablaBody.insertRow();
            const celda = nuevaFila.insertCell(0);
            celda.textContent = 'Error al cargar los datos.';
            celda.colSpan = 5;
        });
});