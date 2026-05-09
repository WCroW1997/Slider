const btnPrev = document.querySelector('.btn__prev'),
    btnNext = document.querySelector('.btn__next'),
    slides = document.querySelectorAll('.slide'),
    dots = document.querySelectorAll('.dot')

let index = 0

const changeSlide = n => {
    for (const slide of slides) {
        slide.classList.remove('active')
    }
    slides[n].classList.add('active')
}


const changeDots = n => {
    for (dot of dots) {
        dot.classList.remove('active')
    }
    dots[n].classList.add('active')
}

const chageState = ind => {
    changeDots(ind)
    changeSlide(ind)
}

const nextSlide = () => {
    if (index == slides.length - 1) {
        index = 0
        chageState(index)
    }
    else {
        index++
        chageState(index)
    }
}

const prevSlide = () => {
    if (index == 0) {
        index = slides.length - 1
        chageState(index)
    } else {
        index--
        chageState(index)
    }
}

dots.forEach((item, indexDot) => {
    item.addEventListener('click', () => {
        index = indexDot
        chageState(index)
    })

})


btnNext.addEventListener('click', nextSlide)
btnPrev.addEventListener('click', prevSlide)

setInterval(nextSlide, 5000)