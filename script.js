// ===== MENU =====

// Get the menu and the links in the menu
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');


// This function runs every time you scroll
function onScroll() {

  // 1. Make the menu small when you have scrolled down a bit
  if (window.scrollY > 100) {
    nav.classList.add('small');
  } else {
    nav.classList.remove('small');
  }

  // 2. Find out which section you are looking at
  let active = 'start';

  const work = document.getElementById('work');
  const about = document.getElementById('about');
  const websites = document.getElementById('websites');
  const contact = document.getElementById('contact');

  if (work.getBoundingClientRect().top < 240) {
    active = 'work';
  }
  if (about.getBoundingClientRect().top < 240) {
    active = 'about';
  }
  if (websites.getBoundingClientRect().top < 240) {
    active = 'websites';
  }
  if (contact.getBoundingClientRect().top < 240) {
    active = 'contact';
  }

  // 3. Underline the menu link for that section

}

// Run onScroll when the page scrolls, and once when the page loads
window.addEventListener('scroll', onScroll);
onScroll();


// ===== PROJECT FILTER =====

// Get all the filter buttons and all the projects
const buttons = document.querySelectorAll('.pill');
const projects = document.querySelectorAll('.project');

// Give every button a click event
for (let i = 0; i < buttons.length; i++) {
  const button = buttons[i];

  button.addEventListener('click', function () {

    // 1. Remove "active" from all buttons
    for (let j = 0; j < buttons.length; j++) {
      buttons[j].classList.remove('active');
    }

    // 2. Add "active" to the button you clicked
    button.classList.add('active');

    // 3. Which category did you click? (all, technology, programming or production)
    const filter = button.dataset.filter;

    // 4. Show or hide every project
    for (let j = 0; j < projects.length; j++) {
      const project = projects[j];

      if (filter === 'all' || project.dataset.category === filter) {
        project.classList.remove('hidden');
      } else {
        project.classList.add('hidden');
      }
    }
  });
}
