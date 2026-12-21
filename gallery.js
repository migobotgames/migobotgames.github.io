const gallery = document.querySelector('.gallery')
const cards = [...gallery.children]
const viewer = document.querySelector('.pond dialog')
const photo = viewer.querySelector('img')
const [dismiss, previous, next] = viewer.querySelectorAll('button')
let current = 0
let timer

function select(index) {
  current = (index + cards.length) % cards.length
  cards.forEach((card, i) => {
    const offset = (i - current + cards.length + 2) % cards.length - 2
    card.style.setProperty('--offset', offset)
    card.style.setProperty('--depth', Math.abs(offset))
  })
  const image = cards[current].firstElementChild
  photo.src = image.src
  photo.alt = image.alt
}

function autoplay() {
  clearInterval(timer)
  if (!viewer.open && !document.hidden && !gallery.matches(':has(:focus-visible)')) {
    timer = setInterval(() => select(current + 1), 2000)
  }
}

cards.forEach((card, index) => {
  card.onclick = () => {
    select(index)
    viewer.showModal()
    autoplay()
  }
})
gallery.onfocusin = gallery.onfocusout = autoplay
document.addEventListener('visibilitychange', autoplay)
viewer.onclose = autoplay
viewer.onclick = event => {
  if (event.target === viewer || event.target === dismiss) viewer.close()
}
previous.onclick = () => select(current - 1)
next.onclick = () => select(current + 1)
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') previous.click()
  if (event.key === 'ArrowRight') next.click()
}
select(0)
autoplay()
