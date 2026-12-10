const body = document.body;
const themeButton = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');
const translations = {
  en: {
    availability: 'Available for opportunities',
    heroTitle: 'Building useful systems with clarity & craft.',
    heroIntro: 'I’m Ganesh Srikar, a full stack software developer who turns complex requirements into dependable, thoughtfully built web products.',
    exploreWork: 'Explore my work',
    resumeBtn: 'Download résumé',
    aboutTitle: 'A developer who keeps the human need in view.',
    aboutText1: 'I combine backend engineering, data-informed thinking, and a practical understanding of the product experience. My work spans .NET services, Python applications, AI-assisted development, and responsive web interfaces.',
    aboutText2: 'I enjoy the point where technical depth meets a straightforward, valuable experience for the person on the other side of the screen.',
    focusLabel: 'Focus',
    focusValue: 'Full stack & backend',
    basedLabel: 'Based in',
    basedValue: 'India',
    languagesLabel: 'Languages',
    languagesValue: 'English · Telugu · Hindi · French'
  },
  te: {
    availability: 'అవకాశాల కోసం అందుబాటులో',
    heroTitle: 'స్పష్టత మరియు కౌశలంతో ఉపయోగకరమైన వ్యవస్థలను నిర్మిస్తున్నాను.',
    heroIntro: 'నేను గణేష్ శ్రీకర్. సంక్లిష్ట అవసరాలను విశ్వసనీయమైన, చక్కగా రూపొందించిన వెబ్ ఉత్పత్తులుగా మార్చే ఫుల్‌స్టాక్ సాఫ్ట్‌వేర్ డెవలపర్.',
    exploreWork: 'నా పనిని చూడండి',
    resumeBtn: 'రెస్యూమీ డౌన్‌లోడ్ చేయండి',
    aboutTitle: 'మానవ అవసరాన్ని ఎల్లప్పుడూ పరిగణనలో పెట్టే డెవలపర్.',
    aboutText1: 'నేను బ్యాకెండ్ ఇంజినీరింగ్, డేటా-ఆధారిత ఆలోచన మరియు ఉత్పత్తి అనుభవాన్ని రూపొందించే ప్రాక్టికల్ అవగాహనను కలపుతాను. నా పనిలో .NET సేవలు, Python అప్లికేషన్లు, AI సహాయక అభివృద్ధి మరియు రెస్పాన్సివ్ వెబ్ ఇంటర్‌ఫేస్లు ఉంటాయి.',
    aboutText2: 'సాంకేతిక లోతు మరియు సాధారణ, విలువైన వినియోగ అనుభవం మధ్య ఉన్న బిందువు నాకు ఇష్టం.',
    focusLabel: 'ముఖ్యాంశం',
    focusValue: 'ఫుల్ స్టాక్ & బ్యాకెండ్',
    basedLabel: 'స్థానం',
    basedValue: 'భారతదేశం',
    languagesLabel: 'భాషలు',
    languagesValue: 'ఇంగ్లీషు · తెలుగు · హిందీ · ఫ్రెంచ్'
  },
  hi: {
    availability: 'अवसरों के लिए उपलब्ध',
    heroTitle: 'स्पष्टता और कारीगरी के साथ उपयोगी सिस्टम बनाता हूँ।',
    heroIntro: 'मैं गणेश श्रीकर हूँ, एक फुल-स्टैक सॉफ्टवेयर डेवलपर जो जटिल आवश्यकताओं को भरोसेमंद और सोच-समझकर बने वेब प्रोडक्ट्स में बदलता है।',
    exploreWork: 'मेरे काम को देखें',
    resumeBtn: 'रिज़्यूमे डाउनलोड करें',
    aboutTitle: 'एक डेवलपर जो मानव आवश्यकताओं को हमेशा ध्यान में रखता है।',
    aboutText1: 'मैं बैकएंड इंजीनियरिंग, डेटा-आधारित सोच और उत्पाद अनुभव की व्यावहारिक समझ को जोड़ता हूँ। मेरे काम में .NET सेवाएँ, Python एप्लिकेशन, AI-सहायता विकास और रेस्पॉन्सिव वेब इंटरफेस शामिल हैं।',
    aboutText2: 'मुझे तकनीकी गहराई और सरल, उपयोगी अनुभव के बीच का बिंदु पसंद है।',
    focusLabel: 'फोकस',
    focusValue: 'फुल स्टैक & बैकएंड',
    basedLabel: 'स्थान',
    basedValue: 'भारत',
    languagesLabel: 'भाषाएँ',
    languagesValue: 'अंग्रेज़ी · तेलुगु · हिंदी · फ्रेंच'
  },
  fr: {
    availability: 'Disponible pour des opportunités',
    heroTitle: 'Je construis des systèmes utiles avec clarté et savoir-faire.',
    heroIntro: 'Je suis Ganesh Srikar, un développeur full stack qui transforme des exigences complexes en produits web fiables et soigneusement conçus.',
    exploreWork: 'Voir mes projets',
    resumeBtn: 'Télécharger le CV',
    aboutTitle: 'Un développeur qui garde le besoin humain au centre.',
    aboutText1: 'Je combine l’ingénierie backend, la réflexion orientée données et une compréhension pratique de l’expérience produit. Mon travail couvre les services .NET, les applications Python, le développement assisté par IA et les interfaces web responsives.',
    aboutText2: 'J’aime le point où la profondeur technique rencontre une expérience claire et utile pour la personne de l’autre côté de l’écran.',
    focusLabel: 'Focus',
    focusValue: 'Full stack & backend',
    basedLabel: 'Basé à',
    basedValue: 'Inde',
    languagesLabel: 'Langues',
    languagesValue: 'Anglais · Telugu · Hindi · Français'
  }
};

function setTheme(dark) {
  body.classList.toggle('dark', dark);
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
}

if (savedTheme === 'dark') setTheme(true);
else setTheme(false);

themeButton.addEventListener('click', () => {
  setTheme(!body.classList.contains('dark'));
});

const languageCards = document.querySelectorAll('.language-card');
function applyLanguage(lang) {
  const selected = translations[lang] || translations.en;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = selected[element.dataset.i18n];
    if (value) element.innerHTML = value;
  });
  languageCards.forEach((card) => {
    const active = card.dataset.lang === lang;
    card.classList.toggle('active', active);
    card.setAttribute('aria-pressed', String(active));
  });
}

applyLanguage('en');

languageCards.forEach((card) => {
  const selectLanguage = () => applyLanguage(card.dataset.lang);
  card.addEventListener('click', selectLanguage);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectLanguage();
    }
  });
});

const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => {
  const open = header.classList.toggle('menu-open');
  menu.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => header.classList.remove('menu-open')));

const observer = new IntersectionObserver((entries) => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(item => observer.observe(item));
