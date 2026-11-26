import { formatKm, formatMoney } from './formatMoney'

function buildPrivateCarLegText(params: {
  company: string
  km: number
  rate: number
  leg: 'out' | 'back'
}): string {
  const { company, km, rate, leg } = params
  const label = leg === 'out' ? 'ระยะทางขาไป' : 'ระยะทางขากลับ'
  const amount = km * rate
  return (
    `เบิกค่าเดินทาง Onsite Training ${company} ` +
    `${label} ${formatKm(km)} กิโลเมตร X ${formatKm(rate)} ตามเรทบริษัท ` +
    `เป็นเงิน ${formatMoney(amount)} บาท`
  )
}

export function buildPrivateCarText(params: {
  company: string
  outKm: number
  backKm: number
  rate: number
}): string {
  const { company, outKm, backKm, rate } = params
  const outAmount = outKm * rate
  const backAmount = backKm * rate
  const totalKm = outKm + backKm
  const totalAmount = totalKm * rate

  return (
    `เบิกค่าเดินทาง Onsite Training ${company} ` +
    `ระยะทางขาไป ${formatKm(outKm)} กิโลเมตร X ${formatKm(rate)} ตามเรทบริษัท ` +
    `เป็นเงิน ${formatMoney(outAmount)} บาท ` +
    `ระยะทางขากลับ ${formatKm(backKm)} กิโลเมตร X ${formatKm(rate)} ตามเรทบริษัท ` +
    `เป็นเงิน ${formatMoney(backAmount)} บาท ` +
    `รวมระยะทางไปกลับ ${formatKm(totalKm)} กิโลเมตร X ${formatKm(rate)} ตามเรทบริษัท ` +
    `รวมเป็นเงิน ${formatMoney(totalAmount)} บาท`
  )
}

export function buildPrivateCarOutText(params: {
  company: string
  outKm: number
  rate: number
}): string {
  const { company, outKm, rate } = params
  return buildPrivateCarLegText({ company, km: outKm, rate, leg: 'out' })
}

export function buildPrivateCarBackText(params: {
  company: string
  backKm: number
  rate: number
}): string {
  const { company, backKm, rate } = params
  return buildPrivateCarLegText({ company, km: backKm, rate, leg: 'back' })
}

export function buildTollText(params: {
  company: string
  amount: number
}): string {
  const { company, amount } = params
  return `เบิกค่าทางด่วน Onsite Training ${company} ไป-กลับเป็นเงิน ${formatMoney(amount)} บาท`
}

function buildRailLegText(params: {
  company: string
  from: string
  to: string
  fare: number
  leg: 'out' | 'back'
}): string {
  const { company, from, to, fare, leg } = params
  const label = leg === 'out' ? 'ขาไปจากสถานี' : 'ขากลับจากสถานี'
  return (
    `เบิกค่าเดินทาง Onsite Training ${company} ทางรถไฟฟ้า ` +
    `${label} ${from} ถึงสถานี ${to} เป็นราคา ${formatMoney(fare)} บาท`
  )
}

export function buildRailText(params: {
  company: string
  fromOut: string
  toOut: string
  fareOut: number
  fromBack: string
  toBack: string
  fareBack: number
}): string {
  const { company, fromOut, toOut, fareOut, fromBack, toBack, fareBack } = params
  return (
    `เบิกค่าเดินทาง Onsite Training ${company} ทางรถไฟฟ้า ` +
    `ขาไปจากสถานี ${fromOut} ถึงสถานี ${toOut} เป็นราคา ${formatMoney(fareOut)} บาท ` +
    `และขากลับ จากสถานี ${fromBack} ถึงสถานี ${toBack} เป็นราคา ${formatMoney(fareBack)} บาท`
  )
}

export function buildRailOutText(params: {
  company: string
  fromOut: string
  toOut: string
  fareOut: number
}): string {
  const { company, fromOut, toOut, fareOut } = params
  return buildRailLegText({ company, from: fromOut, to: toOut, fare: fareOut, leg: 'out' })
}

export function buildRailBackText(params: {
  company: string
  fromBack: string
  toBack: string
  fareBack: number
}): string {
  const { company, fromBack, toBack, fareBack } = params
  return buildRailLegText({ company, from: fromBack, to: toBack, fare: fareBack, leg: 'back' })
}
