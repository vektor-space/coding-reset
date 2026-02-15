
type EnergySnapshot = {
    potential: number;
    kinetic: number;
    total: number;
  };
  
  function energyAtHeight(heightMeters: number): EnergySnapshot {
    const g = 9.8;        // gravity
    const m = 1;          // assume 1kg cart
    const total = m * g * heightMeters;
    const kinetic = total * 0.35;       // pretend some has converted to KE
    const potential = total - kinetic;
  
    return { potential, kinetic, total };
  }
  
  const input = process.argv[2];

if (!input) {
  console.log("Usage: npx ts-node index.ts <height>");
  process.exit(1);
}

const height = Number(input);
const e = energyAtHeight(height);

console.log(`Height: ${height}m`);
console.log(`Potential: ${e.potential.toFixed(2)} J`);
console.log(`Kinetic:   ${e.kinetic.toFixed(2)} J`);
console.log(`Total:     ${e.total.toFixed(2)} J`);