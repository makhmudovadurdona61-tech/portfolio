const table = document.querySelector("table");

fetch("https://restcountries.com/v3.1/all?fields=name,capital,flags")
.then((respons) => respons.json())
.then((data) => 
data.forEach((item, index) => {
  console.log(item, index);
  let tableRow = document.createElement("tr");
  tableRow.innerHTML=`
        <td>${index + 1}</td>
        <td><img src="${item.flags.png}" alt="" /></td>
        <td>${item.name.common}</td>
        <td>${item.capital}</td>
  `;
      table.appendChild(tableRow)
}),
);