const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profile_img = document.getElementById('profile_img');
const name = document.getElementById('name');
const date = document.getElementById('date');

const animated_bgs = document.querySelectorAll('.animated-bg');
const animated_bg_texts = document.querySelectorAll('.animated-bg-text');

setTimeout(getData, 2500);

function getData() {
  header.innerHTML =
    '<img src="computer.jpg" alt="Programming" />';
  title.innerHTML = 'Programmer';
  excerpt.innerHTML =
    'Trying to learn new programming language and understand workflows.';
  profile_img.innerHTML =
    '<img src="code.jpg" alt="Profile" />';
  name.innerHTML = 'Suneet';
  date.innerHTML = 'Aug 08, 2006';

  animated_bgs.forEach((bg) => bg.classList.remove('animated-bg'));
  animated_bg_texts.forEach((bg) => bg.classList.remove('animated-bg-text'));
}
