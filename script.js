// --- Data and State ---
let pets = [
  {
    name: "Cookie",
    type: "Dog",
    age: "3 years",
    gender: "Female",
    img: "https://th.bing.com/th/id/OIP.ohndmLoZFEL4H3VCLdCh7QHaFI?w=269&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "A playful, loving dog ready for a new home.",
    location: "Delhi",
    contact: "",
    adopted: false
  },
  {
    name: "Buddy",
    type: "Dog",
    age: "2 years",
    gender: "Male",
    img: "https://th.bing.com/th/id/OIP.8VLHEe5WQjxoFfSMeuVgSgHaFX?w=236&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Gentle and loyal. Loves cuddles.",
    location: "Mumbai",
    contact: "",
    adopted: false
  }
];

let adoptionRequests = JSON.parse(localStorage.getItem('adoption_requests') || "[]");
let users = JSON.parse(localStorage.getItem('paw_users') || "[]");
let currentUser = JSON.parse(localStorage.getItem('paw_currentUser') || "null");
const adminEmail = "himanshir007@gmail.com", adminPass = "Pookieee";

// --- Rendering ---
function renderPets(petsToRender = pets) {
  const petGrid = document.getElementById('petGrid');
  petGrid.innerHTML = "";
  petsToRender.forEach((pet, idx) => {
    const card = document.createElement('div');
    card.className = "pet-card";
    card.innerHTML = `
      <img src="${pet.img}" alt="${pet.name}">
      <h3>${pet.name}</h3>
      <p>${pet.age ? pet.age : ""} ${pet.gender ? "• " + pet.gender : ""}</p>
      <p>${pet.type ? pet.type : ""} ${pet.location ? "• " + pet.location : ""}</p>
      ${pet.description ? `<p>${pet.description}</p>` : ""}
      <div style="margin-top:10px;">
        ${
          isAdmin()
            ? `
              <label class="switch">
                <input type="checkbox" class="adopt-toggle" data-idx="${idx}" ${pet.adopted ? "checked" : ""}>
                <span class="slider"></span>
              </label>
              <span class="adopted-badge" style="margin-left:8px;">${pet.adopted ? "Adopted" : "Available"}</span>
              <button class="delete-btn" data-idx="${idx}" title="Delete Pet">🗑️</button>
            `
            : pet.adopted
              ? `<span class="adopted-badge">Adopted</span>`
              : `<button class="adopt-btn">Adopt</button>`
        }
      </div>
    `;
    petGrid.appendChild(card);
  });

  // Adopt event for non-admin
  if (!isAdmin()) {
    document.querySelectorAll('.adopt-btn').forEach((btn, idx) => {
      btn.addEventListener('click', function() {
        if (!currentUser) {
          openSignupModal();
          showSignupError("Please sign up or login to adopt a pet.");
          return;
        }
        document.getElementById('adoptionForm').setAttribute('data-pet-idx', idx);
        openModal('adoptModal');
      });
    });
  }

  // Adopted toggle for admin
  if (isAdmin()) {
    document.querySelectorAll('.adopt-toggle').forEach(toggle => {
      toggle.addEventListener('change', function() {
        const idx = parseInt(this.getAttribute('data-idx'));
        pets[idx].adopted = this.checked;
        renderPets();
      });
    });
    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', function(){
        const idx = parseInt(this.getAttribute('data-idx'));
        pets.splice(idx, 1);
        renderPets();
      });
    });
  }
}

function isAdmin() {
  return currentUser && currentUser.email === adminEmail && currentUser.password === adminPass;
}

// --- Modal popup show/hide with animation ---
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.style.display = "flex";
}
function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.querySelector('.modal-content').style.animation = 'none';
  modal.querySelector('.modal-content').style.opacity = 1;
  modal.querySelector('.modal-content').style.transform = 'scale(1)';
  modal.querySelector('.modal-content').animate(
    [
      { opacity: 1, transform: 'scale(1) translateY(0) rotateX(0)' },
      { opacity: 0, transform: 'scale(0.7) translateY(80px) rotateX(15deg)' }
    ],
    { duration: 300 }
  );
  setTimeout(() => modal.style.display = "none", 280);
}
function openUploadModal() { openModal('uploadModal'); }
function closeUploadModal() { closeModal('uploadModal'); }

// --- Day/Night (Dark Mode) Toggle ---
const darkToggle = document.getElementById('darkToggle');
const toggleIcon = document.getElementById('toggleIcon');
function setDarkMode(enabled) {
  document.body.classList.toggle('dark', enabled);
  toggleIcon.src = enabled
    ? "https://img.icons8.com/emoji/48/sun-emoji.png"
    : "https://img.icons8.com/emoji/48/crescent-moon-emoji.png";
  toggleIcon.alt = enabled ? "Light Mode" : "Dark Mode";
  localStorage.setItem('paw_dark', enabled ? "1" : "0");
}
document.addEventListener('DOMContentLoaded', () => {
  setDarkMode(localStorage.getItem('paw_dark') === "1");
});
darkToggle.addEventListener('click', () => {
  setDarkMode(!document.body.classList.contains('dark'));
});

// --- Navigation Button Logic ---
document.addEventListener('DOMContentLoaded', () => {
  updateAuthUI();
  renderPets();
  const navLinks = Array.from(document.querySelectorAll('header nav a'));
  const sections = [
    document.querySelector('.hero'),
    document.querySelector('.pets'),
    document.querySelector('.gallery')
  ];
  function showSection(idx) {
    if(idx === 0) {
      sections[0].style.display = '';
      sections[1].style.display = '';
      sections[2].style.display = '';
      window.scrollTo({top: 0, behavior: "smooth"});
    }
    else if(idx === 1) {
      sections[0].style.display = '';
      sections[1].style.display = '';
      sections[2].style.display = '';
      document.querySelector('.pets').scrollIntoView({behavior: "smooth"});
    }
    else if(idx === 2) {
      openUploadModal();
      sections.forEach(sec => sec.style.display = '');
    }
    else if(idx === 3) {
      sections[0].style.display = '';
      sections[1].style.display = '';
      sections[2].style.display = '';
      document.querySelector('.gallery').scrollIntoView({behavior: "smooth"});
    }
    navLinks.forEach((a, i) => a.classList.toggle('active', i === idx));
  }
  navLinks[0].addEventListener('click', e => { e.preventDefault(); showSection(0); });
  navLinks[1].addEventListener('click', e => { e.preventDefault(); showSection(1); });
  navLinks[2].addEventListener('click', e => { e.preventDefault(); showSection(2); });
  navLinks[3].addEventListener('click', e => { e.preventDefault(); showSection(3); });
  navLinks[0].classList.add('active');
});

// --- Modal Close Events ---
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.close, .close-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      let modal = btn.closest('.modal');
      if (modal) modal.style.display = 'none';
    });
  });
  window.addEventListener('click', e => {
    document.querySelectorAll('.modal').forEach(modal => {
      if (e.target === modal) modal.style.display = 'none';
    });
  });
});

// --- Enhanced Sign Up Button Modal Trigger ---
document.getElementById('signupBtn').addEventListener('click', () => {
  if (currentUser) {
    logout();
  } else {
    openSignupModal();
  }
});

// --- Modal Animation for Sign Up (with autofocus) ---
function openSignupModal() {
  openModal('signupModal');
  document.getElementById('signupTitle').innerText = "Sign Up";
  document.getElementById('signupForm').signupMode = true;
  document.getElementById('toggleSignup').innerText = "Already have an account? Login";
  document.getElementById('signupSuccess').style.display = "none";
  document.getElementById('signupError').style.display = "none";
  setTimeout(() => {
    document.querySelector('#signupForm input[name="email"]').focus();
  }, 220);
}
function showSignupError(msg) {
  document.getElementById('signupError').innerText = msg;
  document.getElementById('signupError').style.display = "block";
  setTimeout(()=>{document.getElementById('signupError').style.display='none';},1800);
}
document.getElementById('signupForm').addEventListener('submit', function(e){
  e.preventDefault();
  const email = this.email.value.trim();
  const password = this.password.value.trim();
  if (!this.signupMode && email === adminEmail && password === adminPass) {
    currentUser = {email, password};
    localStorage.setItem('paw_currentUser', JSON.stringify(currentUser));
    closeModal('signupModal');
    updateAuthUI();
    renderPets();
    return;
  }
  if (this.signupMode) {
    if (users.find(u=>u.email===email)) { showSignupError("Email already exists."); return; }
    users.push({email, password});
    localStorage.setItem('paw_users', JSON.stringify(users));
    document.getElementById('signupSuccess').style.display = "block";
    setTimeout(()=>{document.getElementById('signupSuccess').style.display='none';},1300);
    this.signupMode = false;
    document.getElementById('signupTitle').innerText = "Login";
    document.getElementById('toggleSignup').innerText = "Don't have an account? Sign up";
  } else {
    if ((email === adminEmail && password === adminPass) || users.find(u=>u.email===email&&u.password===password)) {
      currentUser = {email, password};
      localStorage.setItem('paw_currentUser', JSON.stringify(currentUser));
      closeModal('signupModal');
      updateAuthUI();
      renderPets();
    } else {
      showSignupError("Invalid credentials.");
    }
  }
});
document.getElementById('toggleSignup').addEventListener('click', function(){
  const form = document.getElementById('signupForm');
  form.signupMode = !form.signupMode;
  if (form.signupMode) {
    document.getElementById('signupTitle').innerText = "Sign Up";
    this.innerText = "Already have an account? Login";
  } else {
    document.getElementById('signupTitle').innerText = "Login";
    this.innerText = "Don't have an account? Sign up";
  }
  document.getElementById('signupError').style.display = "none";
  document.getElementById('signupSuccess').style.display = "none";
});

// --- LOGOUT FUNCTION (fixed, ensure only one exists and is global) ---
function logout() {
  localStorage.removeItem('paw_currentUser');
  currentUser = null;
  updateAuthUI();
  renderPets();
  // Hide admin requests section if visible
  const section = document.getElementById('requestsSection');
  if(section) section.style.display = 'none';
}

// --- updateAuthUI updates the button label and admin controls ---
function updateAuthUI() {
  document.getElementById('adminLabel').style.display = isAdmin() ? "inline-block" : "none";
  document.getElementById('showRequestsBtn').style.display = isAdmin() ? "inline-block" : "none";
  const btn = document.getElementById('signupBtn');
  if (currentUser) {
    btn.querySelector('span').innerHTML = "Log<br>Out";
    btn.title = "Log Out";
  } else {
    btn.querySelector('span').innerHTML = "Sign<br>Up";
    btn.title = "Sign Up / Login";
  }
}

// --- Adoption Requests Handling ---
document.getElementById('adoptionForm').addEventListener('submit', function(e){
  e.preventDefault();
  const petIdx = this.getAttribute('data-pet-idx') || 0;
  const yourName = this.yourName.value.trim();
  const yourEmail = this.yourEmail.value.trim();
  const pet = pets[petIdx];
  const request = {
    petName: pet.name,
    petType: pet.type,
    adopterName: yourName,
    adopterEmail: yourEmail,
    requestedAt: new Date().toISOString()
  };
  adoptionRequests.push(request);
  localStorage.setItem('adoption_requests', JSON.stringify(adoptionRequests));
  document.getElementById('adoptSuccess').style.display = "block";
  setTimeout(()=>{document.getElementById('adoptSuccess').style.display='none';closeModal('adoptModal');},1200);
});

// --- Show Requests for Admin ---
function showAdoptionRequestsJson() {
  const section = document.getElementById('requestsSection');
  const pre = document.getElementById('requestsJson');
  section.style.display = 'block';
  pre.textContent = JSON.stringify(adoptionRequests, null, 2);
  window.scrollTo({top: section.offsetTop, behavior: "smooth"});
}
document.getElementById('showRequestsBtn').addEventListener('click', showAdoptionRequestsJson);

// --- SEARCH ---
document.getElementById('searchInput').addEventListener('input', function() {
  const query = this.value.trim().toLowerCase();
  if (!query) { renderPets(); return; }
  const filtered = pets.filter(pet =>
    pet.name.toLowerCase().includes(query) ||
    (pet.type && pet.type.toLowerCase().includes(query))
  );
  renderPets(filtered);
});

// --- Upload Pet ---
document.getElementById("uploadForm").addEventListener("submit", function(e) {
  e.preventDefault();
  if (!currentUser) {
    openSignupModal();
    showSignupError("Please sign up or login to upload a pet.");
    return;
  }
  const form = e.target;
  const petName = form.petName.value;
  const animalType = form.animalType.value;
  const age = form.age.value + " years";
  const location = form.location.value;
  const description = form.description.value;
  const contact = form.contact.value;
  const fileInput = form.petImage;
  const file = fileInput.files[0];
  const reader = new FileReader();
  reader.onload = function(event) {
    const imgURL = event.target.result;
    const newPet = {
      name: petName,
      type: animalType,
      age: age,
      gender: "",
      img: imgURL,
      description: description,
      location: location,
      contact: contact,
      adopted: false
    };
    pets.push(newPet);
    renderPets();
    closeUploadModal();
    form.reset();
    document.getElementById('uploadSuccess').style.display = 'block';
    setTimeout(()=>{document.getElementById('uploadSuccess').style.display='none';},1600);
  };
  if (file) reader.readAsDataURL(file);
});