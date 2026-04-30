const fs = require('fs');
const path = require('path');

const dir = process.cwd();

fs.readdir(dir, { withFileTypes: true }, (err, files) => {
    if (err) throw err;
    for (const file of files) {
        const fullPath = path.join(dir, file.name);
        if (file.isFile() && file.name.endsWith('.html')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let modified = false;

            // Add menu-btn
            if (content.includes('<nav class="navbar">') && !content.includes('class="menu-btn"')) {
                content = content.replace('<nav class="navbar">', `<div class="menu-btn"><i class='bx bx-menu'></i></div>\n        <nav class="navbar">`);
                modified = true;
            }
            
            // Add mobile-nav.js
            if (!content.includes('mobile-nav.js')) {
                if (content.includes('</body>')) {
                    content = content.replace('</body>', `<script src="mobile-nav.js"></script>\n</body>`);
                    modified = true;
                } else if (content.includes('</html>')) {
                    content = content.replace('</html>', `<script src="mobile-nav.js"></script>\n</html>`);
                    modified = true;
                } else {
                    content += `\n<script src="mobile-nav.js"></script>`;
                    modified = true;
                }
            }

            if (modified) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log(`Updated: ${file.name}`);
            }
        }
    }
});
