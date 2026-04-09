//Fetch...?

const getUser =() => {
  return new Promise((resolve, reject) => {
    let request = new XMLHttpRequest();
    request.open("GET", "https://jsonplaceholder.typicode.com/user");

    request.send();

    request.addEventListener("readystatechange", () =>{
      if (request.readyState === 4 && request.status === 200) {
        let data = JSON.parse(request.responseText);
        resolve(data);
      } else if (request.status === 404) {
        reject("Ma'lumotni olishni iloji bo'lmadi")
      }
    })
  })
};

getUser()
.then((data) => console.log(data))
.then((er) => console.log(er))