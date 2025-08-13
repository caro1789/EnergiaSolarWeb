 document.addEventListener('DOMContentLoaded', () => {
            // Gráfico de Barras
            new Chart(document.getElementById("graficoBarras"), {
                type: 'bar',
                data: {
                    labels: ["Eólica", "Solar", "Hidráulica", "Biocombustibles", "Geotérmica"],
                    datasets: [{
                        label: 'Producción (GWh)',
                        data: [500, 300, 800, 100, 50],
                        backgroundColor: ['#3498db','#f1c40f','#2ecc71','#e67e22','#9b59b6']
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });

            // Gráfico de Torta
            new Chart(document.getElementById("graficoTorta"), {
                type: 'pie',
                data: {
                    labels: ["Eólica", "Solar", "Hidráulica", "Biocombustibles"],
                    datasets: [{
                        data: [25, 20, 40, 15],
                        backgroundColor: ['#3498db','#f1c40f','#2ecc71','#e67e22']
                    }]
                },
                options: {
                    responsive: true
                }
            });
        });