//------ DOM_ Questions -------------//
//---- Q 63 ---------//
const button = document.querySelector('button');
button.addEventListener('click', () => {
    const paragraphs = document.querySelectorAll('p');
    paragraphs.forEach(p => {
        p.style.backgroundColor = 'yellow';
    });
});

//------- Q 64-------//

const newDiv = document.createElement('div');
newDiv.className = 'my-class';
// or newDiv.classList.add('my-class');
newDiv.textContent = 'Hello World!';
document.body.appendChild(newDiv);

// --------- Q 65 ---------//

const element = document.querySelector('.toggle-me');
element.addEventListener('click', () => {
    element.classList.toggle('active');
});

//-----------Q 66 ----------//

const parent = document.querySelector('.parent');

// Method 1: innerHTML
parent.innerHTML = '';

// Method 2: while loop
while (parent.firstChild) {
    parent.removeChild(parent.firstChild);
}

  //Method 3: replaceChildren (modern)
 parent.replaceChildren()

//------------ Q 67 -----------//

const ul = document.querySelector('ul');
const count = ul.querySelectorAll('li').length;
console.log(`Number of list items: ${count}`);

//-------- Q 68 -------------//

const elements = document.querySelectorAll('.my-class');
elements.forEach(el => {
    el.style.color = 'red';
});

// ------------ Q 69 ----------//

const container = document.querySelector('.button-container');

container.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        console.log('Button clicked:', e.target.textContent);
        // Handle button click
    }
});

//----------Q 70 -----------//

const form = document.querySelector('form');
const input = document.querySelector('#username');
const error = document.querySelector('.error');

form.addEventListener('submit', (e) => {
    if (input.value.trim() === '') {
        e.preventDefault(); // Prevent form submission
        error.textContent = 'This field is required';
        input.classList.add('invalid'); // Add class for styling error
    } else {
        error.textContent = '';
        input.classList.remove('invalid');
    }
});

// ---------------- Q 71 -------------//

const button1 = document.querySelector('.dropdown-btn');
  const menu = document.querySelector('.dropdown-menu');

  button.addEventListener('click', () => {
    menu.classList.toggle('show');
  });

