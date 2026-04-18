const addDays = require('date-fns/addDays')

const getDateAfterXDays = days => {
  const newDate = addDays(new Date(2020,07,22))
  return `${newDate.getDate()}-${newDate.getMonth()+1}-${newDate.getFullYear()}`
}

module.exports = getDateAfterXDays
