const currentDate = new Date();

const getMonthName = (monthIndex) => {
  const months = [
    "JAN",
    "FEV",
    "MAR",
    "ABR",
    "MAI",
    "JUN",
    "JUL",
    "AGO",
    "SET",
    "OUT",
    "NOV",
    "DEZ",
  ];
  return months[monthIndex];
};

const getDayName = (dayIndex) => {
  const days = [
    "DOMINGO",
    "SEGUNDA",
    "TERÇA",
    "QUARTA",
    "QUINTA",
    "SEXTA",
    "SÁBADO",
  ];
  return days[dayIndex];
};

const formattedDate = `${getDayName(
  currentDate.getDay()
)}, ${currentDate.getDate()} ${getMonthName(
  currentDate.getMonth()
)}, ${currentDate.getFullYear()}`;

document.getElementById("class-date").textContent = formattedDate;
