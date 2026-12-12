const w = document.querySelector("#arrow-template")
const itemsWithArrow = document.querySelectorAll(".item-with-arrow")
const header = document.querySelector(".header")
const headerInteractiveItems = document.querySelectorAll(".header__interactive-item")
const collapsiblePanel = document.querySelector(".collapsible-panel")
const headerHeight = header.offsetHeight
collapsiblePanel.style.top = `${headerHeight}px`
itemsWithArrow.forEach(el => {
    const r = w.content.cloneNode(true)
    if (el.classList.contains("arrow-right")) {
        const span = document.createElement("span")
        span.style.transform = "rotate(-90deg)";
        span.appendChild(r)
        el.appendChild(span)
    }
    else {
        el.appendChild(r)
    }
})
headerInteractiveItems.forEach(el => {

    el.addEventListener("click", () => {
        collapsiblePanel.classList.toggle("open")
    })
})
const gallery = document.querySelector(".gallery")
gallery.style.marginTop = `${headerHeight}px`
const mainImg = document.querySelector(`.gallery__main-image`)
const galeryList = document.querySelector(".gallery__list")

const galeryTitle = document.querySelector(`.gallery__title`)
const galleryText = document.querySelector(`.gallery__text`)
const galleryLink = document.querySelector(`.gallery__link`)
const galleryLinkText = document.querySelector(".gallery__link-text")


const galerySource = [
    {
        card: {
            title: "Наборы звуковых эффектов",
            text: "Готов(а) преобразить свой мир в Minecraft? Сделай звук громче с помощью семи новых наборов звуковых эффектов, которые преобразят блоки, мобов, сражения и многое другое.",
            link: {
                text: "Узнать подробности",
                href: "https://www.minecraft.net/ru-ru/article/marketplace-spotlight-sound-effects"
            }
        },
        img: {
            src: "img/222222222.avif",
            alt: "Наборы звуковых эффектов"
        }
    },
    {
        card: {
            title: "Minecraft Realms Pro",
            text: "Получи возможности Realms Pro и принимай до 50 игроков одновременно! Стройте вместе и формируйте свой мир с помощью расширенных инструментов администрирования.",
            link: {
                text: "Подпишись сейчас!",
                href: `https://www.minecraft.net/ru-ru/store/realms-pro?tabs=%7B"details"%3A0%7D`
            }
        },
        img: {
            src: "img/111111.jpg",
            alt: "Наборы звуковых эффектов"
        }
    },
    {
        card: {
            title: "Играть в Wilderness Bound",
            text: "Отправляйся в атмосферный лес, где сквозь листву пробиваются солнечные лучи. Ищи заброшенные лагеря и обустраивай дикую природу по своему вкусу с помощью новых строительных блоков.",
            link: {
                text: "Смотреть игровое обновление",
                href: "https://www.minecraft.net/ru-ru/updates/wilderness-bound-drop"
            }
        },
        img: {
            src: "img/33333333.jpg",
            alt: "Наборы звуковых эффектов"
        }
    },

]

galerySource.forEach((el, index) => {
    const li = document.createElement("li")
    li.classList.add("gallery__item")
    const img = document.createElement("img")
    img.classList.add("gallery__img")
    img.src = el.img.src
    img.alt = el.img.alt

    img.addEventListener("click", () => {
        mainImg.src = img.src
        changeCard(index)
    })
    li.appendChild(img)
    galeryList.appendChild(li)
})
const galleryImages = document.querySelectorAll(`.gallery__img`)
function changeCard(index) {
    galeryTitle.textContent = galerySource[index].card.title
    galleryText.textContent = galerySource[index].card.text
    galleryLink.href = galerySource[index].card.link.href
    galleryLinkText.textContent = galerySource[index].card.link.text
}
function checkActiveImage() {
    galleryImages.forEach(el => {
        if (el.src === mainImg.src) {
            el.parentElement.classList.add("active")
        }
        else {
            el.parentElement.classList.remove("active")
        }
    })
}
galleryImages.forEach(el => {
    el.addEventListener("click", () => {

        checkActiveImage()
    })
})
changeCard(0)
checkActiveImage()
const offerCards = [
    {
        img: "img/майнкрафт.jpg",
        title: "Minecraft",
        description: "Игра-песочница на выживание, приключения Одиночный и многопользовательский режимы",
        icons: ["windows", "linux", "xbox", "playstation", "steam", "nintendo", "apple", "android", "chrome", "fire"],
        href: "https://www.minecraft.net/ru-ru/about-minecraft"
    },
    {
        img: "img/майнкрафт данж 2.jpg",
        title: "Minecraft Dungeons II",
        description: "Одиночный и многопользовательский режимы",
        icons: ["windows", "linux", "xbox", "playstation", "steam", "nintendo"],
        href: "https://www.minecraft.net/ru-ru/about-dungeons-ii"
    },
    {
        img: "img/майнкрафт данж.webp",
        title: "Minecraft Dungeons",
        description: "Данжен-кроулер, RPG-экшн Одиночный и многопользовательский режимы",
        icons: ["windows", "linux", "xbox", "playstation", "steam", "nintendo"],
        href: "https://www.minecraft.net/ru-ru/about-dungeons"
    },
    {
        img: "img/майнкрафт легендс.webp",
        title: "Minecraft Legends",
        description: "RPG-экшн, стратегия Одиночный и многопользовательский режимы",
        icons: ["windows", "linux", "xbox", "playstation", "steam", "nintendo"],
        href: "https://www.minecraft.net/ru-ru/about-legends"
    },

]

const productCards = document.querySelector(".product-cards")
const productCardTemplate = document.querySelector("#product-card-template")
offerCards.forEach(card => {
    const productCard = productCardTemplate.content.cloneNode(true) // копируем карточку из шаблона product-card-template

    // обращаемся к содержимому копии карточки

    const img = productCard.querySelector(".product__image")
    const title = productCard.querySelector(".product__title")
    const description = productCard.querySelector(".product__description")
    const platforms = productCard.querySelector(".product__card-platforms")
    const link = productCard.querySelector(".product__link")


    // заполняем содержимое копии карточки

    img.src = card.img
    title.textContent = card.title
    description.textContent = card.description
    card.icons.forEach(icon => {
        const template = document.querySelector(`#${icon}`)
        const svg = template.content.cloneNode(true)
        svg.querySelector("svg").classList.add("product__card-icon")
        const li = document.createElement("li")
        li.appendChild(svg)
        platforms.appendChild(li)

    })
    link.href = card.href
    // теперь, добавляем наполненную копию карточки на страницу


    productCards.appendChild(productCard)


    // productCards - div в который мы добавляем карточки
    // appendChild - метод с помощь которого можно положить
    // один элемент внутрь другог

})
