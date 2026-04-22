# 🟢 WinWay — Application Web

> Réduire la perte de temps en Tunisie 🇹🇳

---

## 📁 Structure du projet

```
winway/
├── package.json              ← Config Node.js
├── server/
│   ├── index.js              ← Serveur Express (point d'entrée)
│   ├── firebase_admin.js     ← Firebase Admin (optionnel, pour ESP32)
│   └── routes/
│       └── api.js            ← Routes API (/api/status, /api/esp32/update...)
└── public/
    ├── css/
    │   └── style.css         ← Design system complet (couleurs, boutons, forms...)
    ├── js/
    │   └── firebase.js       ← Config Firebase + fonctions partagées
    └── pages/
        ├── splash.html               ← Écran de démarrage (3s → home)
        ├── home_choice.html          ← Choix : Utilisateur / Gestionnaire
        ├── register.html             ← Inscription utilisateur normal
        ├── register_manager.html     ← Inscription gestionnaire
        ├── login.html                ← Connexion utilisateur
        ├── login_manager.html        ← Connexion gestionnaire
        ├── location_permission.html  ← Permission GPS (utilisateur)
        ├── location_permission_gest.html  ← Permission GPS (gestionnaire)
        ├── map.html                  ← Carte Leaflet + Firestore (utilisateur)
        ├── map_gest.html             ← Carte gestionnaire (données locales)
        └── place_details.html        ← Détails lieu + Chatbot
```

---

## 🚀 Démarrer le projet

### 1. Installer les dépendances

```bash
npm install
```

### 2. Lancer le serveur

```bash
# Mode normal
npm start

# Mode développement (redémarrage automatique)
npm run dev
```

### 3. Ouvrir dans le navigateur

```
http://localhost:3000
```

---

## 🔥 Firebase

Le projet est déjà connecté à votre Firebase :
- **Project ID** : `winway-f9aaa`
- Toutes les opérations Auth et Firestore sont faites **dans le navigateur**
- Le fichier de config est : `public/js/firebase.js`

---

## 📡 ESP32 / Capteurs IoT

Votre ESP32 peut envoyer des données au serveur via :

```
POST http://localhost:3000/api/esp32/update
Content-Type: application/json

{
  "placeId": "poste_korba_centre",
  "counter": 12,
  "status": "moyen"
}
```

Le serveur loggue la donnée. Pour qu'il l'écrive dans Firestore :
1. Téléchargez votre clé Firebase Admin depuis la console Firebase
2. Sauvegardez-la comme `server/serviceAccountKey.json`
3. Décommentez le code dans `server/firebase_admin.js`
4. Décommentez le bloc Firestore dans `server/routes/api.js`

---

## 🗺️ Flux de navigation

```
splash.html
    ↓ (3 secondes)
home_choice.html
    ├── register.html → login.html → location_permission.html → map.html → place_details.html?id=X
    └── register_manager.html → login_manager.html → location_permission_gest.html → map_gest.html
```

---

## ✅ Vérification santé

```
GET http://localhost:3000/api/status
```

Réponse :
```json
{ "status": "ok", "app": "WinWay", "time": "..." }
```
