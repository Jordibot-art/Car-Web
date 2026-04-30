const fs = require('fs');
const files = ['ford.css', 'mclaren.css', 'tesla.css', 'toyota.css'];

const cssToAppend = `

@media (max-width: 1024px) {
  .hero h1 { font-size: 4rem; margin-right: 0; }
  .hero h2 { font-size: 2rem; margin-right: 0; }
  .hero-btn { margin-left: 0; position: static; margin-top: 20px; }
  
  .temerario, .revuelto, .urus {
    flex-direction: column;
    align-items: center;
    margin-top: 50px;
    float: none;
  }
  .photo1, .photo2, .photo3, .photo4, .photo5 {
    max-width: 100%;
    clip-path: none;
    margin: 20px 0;
  }
  .button-temerario, .button-Revuelto, .button-Urus {
    margin-left: 0;
    margin-top: 20px;
  }
  .logo, .logo2, .logo3 {
    margin: 20px auto;
    display: block;
  }
  .text, .text2, .text3 {
    margin: 0 20px;
    text-align: center;
  }
}

@media (max-width: 768px) {
  nav {
    transform: translateX(-100%);
    width: 15rem;
  }
  body.active nav {
    transform: translateX(0);
  }
  .toggle-btn {
    right: -40px;
  }
  .hero-content {
    margin-top: 50px;
  }
}
`;

for (const file of files) {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        if (!content.includes('@media (max-width: 1024px)')) {
            fs.appendFileSync(file, cssToAppend);
            console.log('Appended to', file);
        }
    }
}
