const startDate = document.getElementById("start_date");
const endDate = document.getElementById("end_date");
// avoir la date de demain
// variable.setDate(variable.getDate() + 1);

today = new Date().toISOString().split("T")[0];
startDate.value = today;
console.log(today);
startDate.min = today;
endDate.value = today;

//tomorrow date calc
let tomorrow = new Date();
console.log(tomorrow);
tomorrow.setDate(tomorrow.getDate() + 1);

//format tomorrow date
let tomorrowFormat = tomorrow.toISOString().split("T")[0];
console.log(tomorrowFormat);

startDate.addEventListener("change", (e) => {
  let day = e.target.value;
  if (choice > endDate.value) {
  }
});
