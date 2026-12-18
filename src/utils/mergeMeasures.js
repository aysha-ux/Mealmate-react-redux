const toNumber = (text) =>
  text.trim().split(/\s+/).reduce((sum, part) => {
    if (part.includes("/")) {
      const [top, bottom] = part.split("/")
      return sum + Number(top) / Number(bottom)
    }
    return sum + Number(part)
  }, 0)

export const mergeMeasures = (measures) => {
  const totals = {}
  const others = []

  measures.forEach(measure => {
    const match = measure.trim().match(/^(\d+\/\d+|\d+(?:\.\d+)?(?:\s+\d+\/\d+)?)\s*(.*)$/)

    if (match) {
      const unit = match[2].trim()
      let key = unit.toLowerCase()
      if (key.length > 3 && key.endsWith("s")) key = key.slice(0, -1)
      if (!totals[key]) totals[key] = { amount: 0, unit }
      totals[key].amount += toNumber(match[1])
    } else {
      const text = measure.trim()
      if (text && !others.some(o => o.toLowerCase() == text.toLowerCase())) {
        others.push(text)
      }
    }
  })

  const summed = Object.values(totals).map(({ amount, unit }) => {
    const rounded = Math.round(amount * 100) / 100
    const noSpace = ["g", "kg", "ml", "l"].includes(unit.toLowerCase())
    return `${rounded}${unit && !noSpace ? " " : ""}${unit}`
  })

  return [...summed, ...others].join(" + ")
}