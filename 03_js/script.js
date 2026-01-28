//Header section 
const root = document.getElementById('root');

const header = document.createElement('header');
header.classList.add('header');

root.appendChild(header);

//Logo 
const logo = document.createElement('img');
logo.src = '04_assets/logo.png';
logo.alt = 'Chai Culture Logo';
logo.classList.add('logo');
header.appendChild(logo);

//Tagline
const tagline = document.createElement('h1');
tagline.textContent = 'Brew the Royal Tradition';
tagline.classList.add('tagline');
header.appendChild(tagline);

// Brand description 
const brandDesc = document.createElement('p');
brandDesc.textContent = 'Premium instant chai inspired by royal Indian households';
brandDesc.classList.add('brand-description');

root.appendChild(brandDesc);

//Launching soon 
const launchingSoon = document.createElement('h2');
launchingSoon.textContent = 'Launching Soon';
launchingSoon.classList.add('launching-soon');

root.appendChild(launchingSoon);

//Email signup form 
const form = document.createElement('form');
form.classList.add('email-signup');

const emailInput = document.createElement('input');
emailInput.type = 'email';
emailInput.placeholder = 'Enter your email';
emailInput.required = true;

const submitBtn = document.createElement('button');
submitBtn.type = 'submit';
submitBtn.textContent = 'Notify Me';

form.appendChild(emailInput);
form.appendChild(submitBtn);
root.appendChild(form);

//Social icons section 
const socialContainer = document.createElement('div');
socialContainer.classList.add('social-icons');

const instagram = document.createElement('a');
instagram.href = '#';
instagram.textContent = 'Instagram';

const twitter = document.createElement('a');
twitter.href = '#';
twitter.textContent = 'Twitter';

const linkedin = document.createElement('a');
linkedin.href = '#';
linkedin.textContent = 'Linkedin';

socialContainer.appendChild(instagram, twitter, linkedin);
root.appendChild(socialContainer);
