<h1 align="center">
  <br>
  <img src="https://raw.githubusercontent.com/tictos/QCMAlgo/main/assets/favicon.ico" alt="AlgoMaster Pro" width="120">
  <br>
  AlgoMaster Pro - QCM C Learning
  <br>
</h1>

<h4 align="center">Une application web Serverless moderne pour la maîtrise académique du langage C.</h4>

<p align="center">
  <a href="#fonctionnalités"><strong>Fonctionnalités</strong></a> ·
  <a href="#technologies-utilisées"><strong>Technologies</strong></a> ·
  <a href="#installation-rapide"><strong>Installation</strong></a> ·
  <a href="#architecture-du-projet"><strong>Architecture</strong></a>
</p>

<br/>

## 🎯 À Propos

**AlgoMaster Pro** est une plateforme d'entraînement et d'évaluation sous forme de QCM (Questionnaire à Choix Multiples) strictement conçue pour des étudiants en d'ingénierie et informatique. S'axant sur le Langage C, cette application se base intégralement sur des fiches de cours documentées et vérifiées. 

Elle offre un design sombre "Cyber-Learning" très visuel, garantissant une rétention d'information optimale et une concentration ininterrompue.

---

## ✨ Fonctionnalités

- **5 Modules d'apprentissage exhaustifs :**
  - 🧊 **Les Bases :** Variables, boucles, opérateurs et printf/scanf.
  - 📚 **Les Tableaux :** Tableaux 1D, 2D et allocation dynamique.
  - 🔄 **Les Fonctions :** Passage par pointeur, récursivité complexe, pointeur de fonctions.
  - 🔤 **Les Chaînes de caractères :** Sécurité (fgets, strtol) et librairies (string.h).
  - ⏳ **Dates et Heures :** Implémentations expertes via `time.h`.
- **Modes d'entraînement dynamiques :**
  - Pratique par module thématique (30 questions pour 20 minutes)
  - Sélecteur de Difficulté : Facile, Moyen, Difficile, ou Tous !
  - **L'Examen Final :** 100 questions hétérogènes aléatoires générées depuis l'ensemble du cours sur une durée chronométrée de 60 minutes.
- **Retour Pédagogique Immédiat :**
  - Section de "Review" à la fin du score : chaque erreur justifie et cite mot-pour-mot le cours !
- **Suivi Avancé (Persistance des données) :**
  - Historique des scores conservé et calcul constant de la moyenne globale en `localStorage`.

---

## 🛠️ Technologies Utilisées

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
</p>

L'application suit une architecture **Pure Serverless**. Aucune base de données backend externe n'est requise ; toute l'arborescence des questions est statiquement gérée, offrant de ce fait un temps de chargement immédiat et sans appel réseau distant.

---

## 🚀 Installation Rapide

Ce projet ne nécessite aucune étape de compilation lourde telle qu'indiquée par les frameworks traditionnels.

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/tictos/QCMAlgo.git
   cd QCMAlgo
   ```

2. **Démarrer l'application**
   Ouvrez simplement le fichier `index.html` dans n'importe quel navigateur moderne (Chrome, Firefox, Safari).
   
   *Astuce développeur :* Pour éviter toute erreur de sécurité des navigateurs (CORS) locale, il est recommandé de lancer un mini serveur web intégré :
   ```bash
   python -m http.server 8080
   ```
   Puis ouvrez `http://localhost:8080`

---

## 📂 Architecture du Projet

```text
QCMAlgo/
├── index.html        # Structure principale de l'application (SPA)
├── style.css         # Design system et tokens couleurs "Cyber-Learning"
├── app.js            # Moteur du QCM (algorithme, chronomètre, persistance)
├── questions.js      # Base de données exhaustive avec explications et métadonnées
└── .gitignore        # Exclusion des fichiers scripts non nécessaires au web
```

---

<p align="center">
  <i>Développé avec soin par tictech pour le perfectionnement en langage C.</i>
</p>
