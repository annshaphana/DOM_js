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
const in_put = document.querySelector('#username');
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

// ----------------Q 72 -------------//


const img = document.querySelector('img');
const originalSrc = img.src;
const hoverSrc = 'hover-image.jpg';

img.addEventListener('mouseenter', () => {
    img.src = hoverSrc;
});

img.addEventListener('mouseleave', () => {
    img.src = originalSrc;
});

// -----------------Q 73 --------------//

const form1 = document.querySelector('form');                      
const submitBtn = document.querySelector('button[type="submit"]'); 
const requiredFields = form.querySelectorAll('[required]');       

function checkForm() {                                            
    const allFilled = Array.from(requiredFields).every(field => {
        return field.value.trim() !== '';                         
    });
    submitBtn.disabled = !allFilled;                              
}

requiredFields.forEach(field => {
    field.addEventListener('input', checkForm);                  
});

checkForm(); 

// --------------Q 74 -----------//

let input02= document.querySelector('#myInput');
const paragraph = document.querySelector('#output');
const button02 = document.querySelector('#submitBtn');

button.addEventListener('click', () => {
    paragraph.textContent = input.value;
});

input.addEventListener('input', () => {
    paragraph.textContent = input.value;
});

// ----------------Q 75 --------------//


const input = document.querySelector('#todoInput');
const list = document.querySelector('#todoList');

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && input.value.trim() !== '') {
        const li = document.createElement('li');
        li.textContent = input.value;
        list.appendChild(li);
        input.value = '';
    }
});

// -----------------Q 76 -------------//

const original = document.querySelector('#original');  // #original என்ற ID உடைய எலிமென்ட்
const newParent = document.querySelector('#newParent')

const shallowClone = original.cloneNode(false);

const deepClone = original.cloneNode(true);
newParent.appendChild(deepClone);

// -----------------Q 77 -------------//

document.addEventListener('keydown', (e) => {
    if (e.key === 'h' || e.key === 'H') {
        const links = document.querySelectorAll('a');
        links.forEach(link => {
            link.style.backgroundColor = 'yellow';
            link.style.color = 'black';
        });
    }
});

// -----------------Q 78 -------------//

const openBtn = document.querySelector('#openModal');
    const modal = document.querySelector('.modal');
    const closeBtn = document.querySelector('.close');

    openBtn.addEventListener('click', () => {
        modal.style.display = 'block';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

// -----------------Q 79 -------------//


const searchInput = document.querySelector('#search');
    const items = document.querySelectorAll('.item');

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        
        items.forEach(item => {
            const text = item.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
// -----------------Q 80 -------------//

const textarea = document.querySelector('textarea');
        const counter = document.querySelector('.char-count');
        const maxLength = 200;

        textarea.addEventListener('input', () => {
            const currentLength = textarea.value.length;
            counter.textContent = `${currentLength} / ${maxLength}`;

            if (currentLength > maxLength) {
                counter.style.color = 'red';
            } else {
                counter.style.color = 'black';
            }
        });

// ----------------Q 81----------------//

const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        
        // Add active to clicked tab and corresponding content
        tab.classList.add('active');
        const contentId = tab.dataset.tab;
        document.getElementById(contentId).classList.add('active');
    });
});

// ----------------Q 82----------------//

const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling;
        const isActive = header.classList.contains('active');
        
        // Close all accordions
        accordionHeaders.forEach(h => {
            h.classList.remove('active');
            h.nextElementSibling.style.display = 'none';
        });
        
        // Open clicked accordion if it wasn't active
        if (!isActive) {
            header.classList.add('active');
            content.style.display = 'block';
        }
    });
});
// ----------------Q 83----------------//
const table = document.querySelector('table tbody');
const addBtn = document.querySelector('#addRow');

    addBtn.addEventListener('click', () => {
      const row = table.insertRow();
      row.innerHTML = `
        <td><input type="text" placeholder="Name"></td>
        <td><input type="email" placeholder="Email"></td>
        <td><button class="delete-btn">Delete</button></td>
      `;
    });

    table.addEventListener('click', (e) => {
      if (e.target.classList.contains('delete-btn')) {
        e.target.closest('tr').remove();
      }
    });

// ----------------Q 84----------------//

const items2 = document.querySelectorAll('.draggable');
let draggedItem = null;
    
    items.forEach(item => {
        item.addEventListener('dragstart', () => {
            draggedItem = item;
            item.classList.add('dragging');
        });
        
        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
        });
        
        item.addEventListener('dragover', (e) => {
            e.preventDefault();
        });
        
        item.addEventListener('drop', (e) => {
            e.preventDefault();
            if (draggedItem !== item) {
                const allItems = [...item.parentNode.children];
                const draggedIndex = allItems.indexOf(draggedItem);
                const targetIndex = allItems.indexOf(item);
                
                if (draggedIndex < targetIndex) {
                    item.after(draggedItem);
                } else {
                    item.before(draggedItem);
                }
            }
        });
    });

// ----------------Q 85------------------------//

let page = 1;

let loading = false;


window.addEventListener('scroll', () => {
    
    if (loading) return;
    
    
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    
    
    if (scrollTop + clientHeight >= scrollHeight - 5) {
        loadMoreContent();
    }
});


async function loadMoreContent() {
    
    loading = true;
    
    const newItems = await fetchItems(page);
   
    const container = document.querySelector('#content');
    
    newItems.forEach(item => {
        const div = document.createElement('div');
        div.textContent = item;
        container.appendChild(div);
    });
    
   
    page++;
  
    loading = false;
}
function fetchItems(pageNumber) {
    return new Promise(resolve => {
        setTimeout(() => {
            const items = [];
            for (let i = 1; i <= 10; i++) {
                items.push(`பக்கம் ${pageNumber} - உருப்பு ${i}`);
            }
            resolve(items);
        }, 1000); // ஒரு விநாடி தாமதம்
    });
}

// -----------------Q 86---------------------------//

const stars = document.querySelectorAll('.star');
let rating = 0;

stars.forEach((star, index) => {
    star.addEventListener('click', () => {
        rating = index + 1;
        updateStars();
    });
    
    star.addEventListener('mouseenter', () => {
        highlightStars(index + 1);
    });
});

 container = document.querySelector('.star-rating');
container.addEventListener('mouseleave', () => {
    updateStars();
});

function highlightStars(count) {
    stars.forEach((star, index) => {
        star.classList.toggle('highlighted', index < count);
    });
}

function updateStars() {
    stars.forEach((star, index) => {
        star.classList.toggle('active', index < rating);
        star.classList.remove('highlighted');
    });
}

// --87----------------------------//
const images = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentSlide = 0;

function showSlide(n) {
    images.forEach(img => img.style.display = 'none');
    
    if (n >= images.length) currentSlide = 0;
    if (n < 0) currentSlide = images.length - 1;
    
    images[currentSlide].style.display = 'block';
}

nextBtn.addEventListener('click', () => {
    currentSlide++;
    showSlide(currentSlide);
});

prevBtn.addEventListener('click', () => {
    currentSlide--;
    showSlide(currentSlide);
});

showSlide(currentSlide);
