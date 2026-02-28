// Día 1 - Fundamentos JS - Calculadora de propinas
// Juan Pablo - 27-feb-2026 - Modificado por mí

const cuenta = 120.50;
const porcentajePropina = 18;

const propina = cuenta * (porcentajePropina / 100);
const total = cuenta + propina;

console.log(`Cuenta: \[ {cuenta.toFixed(2)}`);
console.log(`Propina (${porcentajePropina}%): \]{propina.toFixed(2)}`);
console.log(`Total a pagar: $${total.toFixed(2)}`);

// Bonus que vas a agregar tú: array de ejemplos
const ejemplos = [
  { cuenta: 85.75, propina: 15 },
  { cuenta: 240, propina: 20 },
  { cuenta: 67.30, propina: 10 }
];

console.table(ejemplos);
