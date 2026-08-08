const cities = "Київ, Львів, Одеса, Харків";
const citiesArr = cities.split(", ");
console.log(citiesArr);
citiesArr.push("Дніпро");
console.log(citiesArr);

const moreCities = citiesArr.join(" - ");
console.log(moreCities);
