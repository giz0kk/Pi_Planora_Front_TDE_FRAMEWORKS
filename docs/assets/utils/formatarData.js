const opcoesDia = { day: '2-digit', month: 'short', year: 'numeric' }
const diaLocal = new Intl.DateTimeFormat('pt-BR', opcoesDia)
const diaCivil = new Intl.DateTimeFormat('pt-BR', { ...opcoesDia, timeZone: 'UTC' })
const mesCivil = new Intl.DateTimeFormat('pt-BR', {
  month: 'short', year: 'numeric', timeZone: 'UTC'
})

export function formatarData(valor, formato = 'dia') {
  if (typeof valor !== 'string' || !valor) return 'Sem previsão'

  const usarDataCivil = formato !== 'dia' || /^\d{4}-\d{2}-\d{2}$/.test(valor)
  const data = new Date(usarDataCivil ? valor.slice(0, 10) + 'T00:00:00Z' : valor)
  if (Number.isNaN(data.getTime())) return 'Sem previsão'

  if (formato === 'notificacao') return diaCivil.format(data)

  const mesAno = formato === 'mesAno'
  const formatador = mesAno ? mesCivil : usarDataCivil ? diaCivil : diaLocal
  const partes = formatador.formatToParts(data)
  const mes = partes.find(parte => parte.type === 'month').value.replace(/\.?$/, '.')
  const ano = partes.find(parte => parte.type === 'year').value
  if (mesAno) return `${mes[0].toLocaleUpperCase('pt-BR')}${mes.slice(1)} ${ano}`

  const dia = partes.find(parte => parte.type === 'day').value
  return `${dia} ${mes} ${ano}`
}
