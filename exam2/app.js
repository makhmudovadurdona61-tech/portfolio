const wrapper = document.querySelector(".wrapper")

/* NAVBAR */

const navbar = document.createElement("div")
navbar.className = "navbar"

const logo = document.createElement("div")
logo.className = "logo"
logo.textContent = "jump."

const menu = document.createElement("div")
menu.className = "menu"

const links = ["Home","Man","Women","Kids","Sales"]

links.forEach(link=>{
let a=document.createElement("a")
a.textContent=link
a.href="#"
menu.appendChild(a)
})

navbar.append(logo,menu)

/* HERO */

const hero = document.createElement("div")
hero.className = "hero"

/* TEXT */

const text = document.createElement("div")
text.className="text"

const h1 = document.createElement("h1")
h1.innerHTML="Nike <span>Air</span><br>Max"

const p = document.createElement("p")
p.textContent="It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. "

const btn = document.createElement("button")
btn.className="btn"
btn.textContent="Shop now"

text.append(h1,p,btn)

/* BIG SHOE */

const shoe = document.createElement("div")
shoe.className="shoe"

const bigImg = document.createElement("img")
bigImg.src="./img/nike.png"

shoe.appendChild(bigImg)

/* THUMBNAILS */

const thumbs = document.createElement("div")
thumbs.className="thumbs"

const images = [
"./img/red.png",
"./img/blue.png",
"./img/black.png"
]

images.forEach(src=>{
let circle=document.createElement("div")
circle.className="circle"

let img=document.createElement("img")
img.src=src

circle.appendChild(img)
thumbs.appendChild(circle)
})

hero.append(text,shoe,thumbs)

wrapper.append(navbar,hero)