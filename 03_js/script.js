
const root = document.getElementById('root');
 
//Top brand bar
const brandBar = document.createElement('header');
brandBar.className = 'brand-bar';

const brandLogo = document.createElement('h1');
brandLogo.textContent = 'Chai Culture';
brandLogo.className = 'brand-logo';

const brandTagline = document.createElement('h2');
brandTagline.textContent = 'Brew the Royal Tradition';
brandTagline.className = 'brand-tagline';

brandBar.append(brandLogo, brandTagline);

//Hero image section
const heroSection = document.createElement('section');
heroSection.className = 'hero';

const heroOverlay = document.createElement('div');
heroOverlay.className = 'hero-overlay';

const launchLabel= document.createElement('span');
launchLabel.textContent = 'Launching Soon';
launchLabel.className = 'launch-label';

const signupForm = document.createElement('form');
signupForm.className = 'signup-form';

const emailInput = document.createElement('input');
emailInput.type = 'email';
emailInput.placeholder = 'Enter your email';
emailInput.required = true;

const submitBtn = document.createElement('button');
submitBtn.type = 'submit';
submitBtn.textContent = 'Notify Me';

signupForm.append(emailInput, submitBtn);
heroOverlay.append(launchLabel, signupForm);
heroSection.append(heroOverlay);

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
});

//Brand description
const descriptionSection = document.createElement('section');
descriptionSection.className = 'brand-description';

const descriptionText = document.createElement('p');
descriptionText.textContent =
  'Chai Culture brings the royal tradition of Indian chai to modern workplaces, blending heritage, warmth, and premium taste.';

descriptionSection.appendChild(descriptionText);

//Social icons section 
const socialSection = document.createElement('nav');
socialSection.className = 'social-icons';

const icons = [{
  name: 'Instagram', src: './04_assets/instagram.png',
  link: '#'
},{
  name: 'Twitter', src: './04_assets/twitter.png', link: '#' },{
  name: 'WhatsApp', src: './04_assets/whatsapp.png', 
  link: '#' 
}];

icons.forEach((icon) => {
    const a = document.createElement('a');
    a.href = icon.link;
    a.target = '_blank';

  const img = document.createElement('img');
  img.src = icon.src;
  img.alt = icon.name;
  img.style.width = '28px'; 
  img.style.height = '28px';

    a.appendChild(img);
    socialSection.appendChild(a);
});

root.append(brandBar, heroSection, descriptionSection, socialSection);


