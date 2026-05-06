const corridas = [
  { id: 1, km: 10, valor: 10, finalizada: true },
  { id: 2, km: 5, valor: 11, finalizada: true },
  { id: 3, km: 7, valor: 12, finalizada: false },
  { id: 4, km: 9, valor: 13, finalizada: true },
  { id: 5, km: 8, valor: 9, finalizada: true }
]

// Corridas finalizadas
const corridasFinalizadas = corridas.filter(c => c.finalizada)

// Valores das corridas
const valoresCorridas = corridas.map(c => c.valor)

// Soma total dos valores
const totalValores = corridas.reduce((acc, corrida) => {
  acc.total += corrida.valor
  return acc
}, { total: 0 })

// Buscar corrida por ID
const corridaEncontrada = corridas.find(c => c.id === 4)

// Verificar se existe corrida com valor alto
const existeCorridaAlta = corridas.some(c => c.valor > 10)

// Verificar se todas finalizadas têm valor maior que 5
const todasFinalizadasAcimaDe5 = corridasFinalizadas.every(c => c.valor > 5)


// Logs
console.log('Corridas finalizadas:', corridasFinalizadas)
console.log('Valores:', valoresCorridas)
console.log('Total ganho:', totalValores.total)

if (!corridaEncontrada) {
  console.log('Corrida não encontrada')
} else {
  console.log('Corrida encontrada:', corridaEncontrada)
}

console.log('Existe corrida com valor alto?', existeCorridaAlta)
console.log('Todas finalizadas > 5?', todasFinalizadasAcimaDe5)