export function idValido(valor) {
  return /^[1-9]\d{0,18}$/.test(valor) && BigInt(valor) <= 9223372036854775807n
}

export function dataValida(valor) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor) || valor < '0001-01-01') return ''
  const data = new Date(valor + 'T00:00:00Z')
  return Number.isFinite(data.getTime()) && data.toISOString().slice(0, 10) === valor ? valor : ''
}
