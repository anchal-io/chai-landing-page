
const root = document.getElementById('root');
 
//Top brand bar
const brandBar = document.createElement('header');
brandBar.className = 'brand-bar';

const brandLogo = document.createElement('img');
brandLogo.src = '04_assets/logo.png';
brandLogo.alt = 'Chai Culture Logo';
brandLogo.className = 'brand-logo';

const brandTagline = document.createElement('h1');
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

//Brand description
const descriptionSection = document.createElement('section');
descriptionSection.className = 'brand-description';

const descriptionText = document.createElement('p');
descriptionText.textContent =
  'Chai Culture brings the royal tradition of Indian chai to modern workplaces, blending heritage, warmth, and premium taste.';

descriptionSection.append(descriptionText);

//Social icons section 
const socialSection = document.createElement('section');
socialSection.className = 'social-icons';

const socials = ['instagram', 'twitter', 'linkedin'];

socials.forEach((platform) => {
    const link = document.createElement('a');
    link.href = '#';
    link.className = `social ${platform}`;
    link.textContent = platform;
    socialSection.append(link);
});

root.append(brandBar, heroSection, descriptionSection, socialSection);


