SheSpeaks Hub - AGCCI Project

PROJECT FILES
- index.html: website structure
- styles.css: website styling
- app.js: Mood Buddy, local JSON loading, REST API feed, and service worker registration
- resources.json: community resource data
- manifest.json: PWA configuration
- sw.js: service worker
- Blogger-Sidebar-Gadget.html: code to paste into the Blogger HTML/JavaScript gadget

LOCAL TESTING
1. Open the folder in Visual Studio Code.
2. Open index.html with the VS Code Live Server extension.
3. Test the mood buttons, resources list, and live stories.
4. Do not    open index.html directly using file:// because fetch() needs a local server. 

PWA ICONS
Add two square PNG image files to this folder:
- icon-192.png (192 x 192 pixels)
- icon-512.png (512 x 512 pixels)

GITHUB
Create a new GitHub repository named shespeaks-hub, then run these commands from this folder:
git init
git add .
git commit -m "Build SheSpeaks Hub AGCCI project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/shespeaks-hub.git
git push -u origin main

Replace YOUR-USERNAME with your GitHub username.

NETLIFY
1. Sign in to Netlify.
2. Choose Add new project / Import an existing project.
3. Connect GitHub and select shespeaks-hub.
4. For a plain HTML/CSS/JavaScript site, leave the build command empty.
5. Set the publish directory to the repository root (.) if Netlify asks for it.
6. Deploy the site.

After deployment, open the Netlify URL and test the website. HTTPS hosting allows the service worker to run.

BLOGGER
In Blogger, open Layout > Add a Gadget > HTML/JavaScript. Paste the contents of Blogger-Sidebar-Gadget.html. Replace YOUR-SITE-URL with your deployed Netlify URL.

MIT APP INVENTOR
The workbook's MIT App Inventor steps are in the AGCCI workbook, Module 8. Use the same REST endpoint described there.
