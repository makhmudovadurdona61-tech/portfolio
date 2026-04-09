// // Promise => resolve, reject
// let Promise = new Promise((resolve, reject) => {
//   let ishbajarish = false;

//   if (ishbajarish) {
//     resolve("ish bajarildi")
//   } 
//   else{
//     reject("xatolik");
//   }
// });

// console.log(result => console.log(result)).catch(err =>console.error(err))

let btn = document.getElementById("btn");
console.log(btn);
let usersDiv = document.getElementById('users');
console.log(usersDiv);

btn.addEventListener('click', () =>{
  usersDiv.innerHTML = "Loading....";
  fetch('https://dummyjson.com/users')
  .then(res => res.json())
  .then(data =>{
    usersDiv.innerHTML ='';
    data.users.forEach(user =>{
      let card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `<img src='${user.image}'>
      <h3>${user.firstName}</h3>
      <p>${user.email}</p>`;
      usersDiv.appendChild(card)
    });
  })
  .catch(err => {
    usersDiv.innerHTML = 'Xatolik yuz berdi';
    console.error(err);
  });
});

