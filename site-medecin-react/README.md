# Site Web Médecin - React + Vite + Tailwind CSS

Site web professionnel pour un cabinet médical, développé avec React, Vite et Tailwind CSS.

## 🚀 Fonctionnalités

- Design moderne et responsive (mobile, tablette, desktop)
- Navigation fluide avec menu mobile
- Section Hero avec image de fond
- Présentation des services médicaux
- Blog santé avec articles
- Formulaire de prise de rendez-vous
- Pied de page avec réseaux sociaux
- Animations et transitions fluides

## 📁 Structure du projet

```
site-medecin-react/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── Blog.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🛠️ Installation

1. **Installer les dépendances** :
   ```bash
   npm install
   ```

2. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```

3. **Ouvrir le navigateur** :
   Le site sera accessible à l'adresse : `http://localhost:5173`

## 📦 Commandes disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Compile le projet pour la production
- `npm run preview` - Prévisualise la version compilée

## 🎨 Personnalisation

### Couleurs
Modifiez les couleurs dans `tailwind.config.js` :
```javascript
colors: {
  medical: {
    light: '#00b4d8',
    DEFAULT: '#0077b6',
    dark: '#03045e',
  }
}
```

### Contenu
- Modifiez les textes directement dans les composants `src/components/`
- Remplacez les URLs d'images par vos propres médias
- Adaptez les informations de contact dans `Contact.jsx`

## 🌐 Déploiement

### Sur Vercel
1. Poussez votre code sur GitHub
2. Connectez-vous à [Vercel](https://vercel.com)
3. Importez votre dépôt GitHub
4. Cliquez sur "Deploy"

### Sur Netlify
1. Poussez votre code sur GitHub
2. Connectez-vous à [Netlify](https://netlify.com)
3. Créez un nouveau site depuis Git
4. Sélectionnez votre dépôt et déployez

## 📱 Responsive

Le site est entièrement responsive et s'adapte à tous les écrans :
- Mobile (< 768px)
- Tablette (768px - 1024px)
- Desktop (> 1024px)

## 📄 Licence

Ce projet est libre de droit pour un usage personnel et commercial.

---

Développé avec ❤️ pour le corps médical
