export function initPortfolioInteractions() {
  document.querySelector('#yr').textContent = String(new Date().getFullYear())

  const navLinks = [...document.querySelectorAll('[data-sec]')]
  const setActive = id => navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.sec === id)
  })
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id)
    })
  }, { rootMargin: '-35% 0px -55% 0px' })
  ;['work', 'experience', 'skills', 'certificates', 'contact'].forEach(id => {
    const section = document.getElementById(id)
    if (section) sectionObserver.observe(section)
  })
}
