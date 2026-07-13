document.addEventListener("DOMContentLoaded", () => {
    
    const tablero = document.getElementById('tablero');
    const contadorTexto = document.getElementById('contador');
    const pantallaVictoria = document.getElementById('pantalla-victoria');

    const emojis = ['🍎', '🍎', '🍌', '🍌', '🍇', '🍇', '🍉', '🍉', '🍒', '🍒', '🥑', '🥑', '🍍', '🍍', '🥥', '🥥'];
    emojis.sort(() => Math.random() - 0.5);

    let cartasSeleccionadas = [];
    let movimientos = 0;        
    let parejasEncontradas = 0; 

    // Crear las cartas
    emojis.forEach(function(emoji) {
        const carta = document.createElement('div');
        carta.classList.add('carta');
        carta.dataset.valor = emoji;
        carta.textContent = emoji;
        carta.addEventListener('click', voltearCarta);
        tablero.appendChild(carta);
    });

    function voltearCarta() {
        if (cartasSeleccionadas.length < 2 && !this.classList.contains('volteada')) {
            this.classList.add('volteada');
            cartasSeleccionadas.push(this);

            if (cartasSeleccionadas.length === 2) {
                // Sumar movimiento de forma segura
                movimientos++;
                if (contadorTexto) {
                    contadorTexto.textContent = movimientos;
                }
                
                verificarPareja();
            }
        }
    }

    function verificarPareja() {
        const [carta1, carta2] = cartasSeleccionadas;

        if (carta1.dataset.valor === carta2.dataset.valor) {
            cartasSeleccionadas = [];
            parejasEncontradas++;
            
            if (parejasEncontradas === 8 && pantallaVictoria) {
                pantallaVictoria.style.display = 'block';
            }
        } else {
            setTimeout(() => {
                carta1.classList.remove('volteada');
                carta2.classList.remove('volteada');
                cartasSeleccionadas = [];
            }, 1000);
        }
    }
});