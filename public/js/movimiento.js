// Movimiento de los agentes por la sala: solo en horizontal o vertical, como en un juego de casillas.

// Para no atravesar muebles, todo paseo baja al pasillo, lo recorre y sube o baja hasta el destino.
export const ruta = (desde, hasta, pasilloY) => [
  { x: desde.x, y: pasilloY }, { x: hasta.x, y: pasilloY }, { x: hasta.x, y: hasta.y },
];

// Acerca pos a destino como mucho `distancia` píxeles, primero en x y luego en y.
export function avanzar(pos, destino, distancia) {
  const dx = destino.x - pos.x;
  const pasoX = Math.sign(dx) * Math.min(Math.abs(dx), distancia);
  const resto = distancia - Math.abs(pasoX);
  const dy = destino.y - pos.y;
  const pasoY = Math.sign(dy) * Math.min(Math.abs(dy), resto);
  return { x: pos.x + pasoX, y: pos.y + pasoY };
}
