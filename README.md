# 🇳🇪 SahelFood - Gestion de Restauration Moderne

SahelFood est une application web progressive (PWA) conçue pour moderniser la gestion des restaurants, avec une attention particulière portée à l'expérience utilisateur et à l'identité culinaire nigérienne.

![SahelFood](https://img.shields.io/badge/Status-Version_Finale-success)
![Ionic](https://img.shields.io/badge/Framework-Ionic_React-blue)
![Niger](https://img.shields.io/badge/Localization-Niger-orange)

## 🚀 Vue d'Ensemble

L'application offre une interface bilingue (visuelle) pour deux types d'utilisateurs :
- **Administrateurs** : Pour gérer le stock, surveiller les ventes et piloter le restaurant.
- **Clients** : Pour commander facilement leurs plats préférés via une interface fluide et moderne.

---

## ✨ Fonctionnalités Clés

### 👨‍🍳 Espace Administration
- **Tableau de Bord Dynamique** : Visualisation des statistiques clés avec compteurs animés.
- **Gestion du Menu** : Interface complète pour ajouter, modifier ou supprimer des plats (avec support du swipe sur mobile).
- **Upload d'Images** : Possibilité de charger des visuels depuis son ordinateur ou via URL.
- **Suivi des Commandes** : Historique complet de toutes les ventes réalisées par tous les clients.

### 🍱 Espace Client
- **Menu Authentique** : Sélection de spécialités nigériennes (Riz Gras, Dambou, Kilimishi, Bissap).
- **Parcours Fluide** : Recherche instantanée, filtres par catégories et gestion du panier simplifiée.
- **Validation Interactive** : Animation de célébration (confettis) lors de la validation.
- **Historique Personnel** : Suivi détaillé des commandes passées avec état de paiement.

### 🛠️ Aspects Techniques
- **État Global** : Utilisation de l'API Context pour la synchronisation en temps réel (Menu, Commandes, Auth).
- **Persistance Locale** : Sauvegarde automatique des données dans le navigateur (`localStorage`).
- **Mode Sombre** : Support complet du thème sombre pour un confort visuel accru.
- **Performance** : Skeleton loading et pull-to-refresh pour une expérience application native.

---

## 🏗️ Architecture du Projet

```bash
src/
├── components/     # Composants réutilisables (Avatar, Cards, Modals, Protections)
├── context/        # Cerveau de l'app (Authentification, Menu, Commandes)
├── hooks/          # Logique partagée (Animations de compteurs, etc.)
├── models/         # Définitions de types TypeScript (Dish, Order, User)
├── pages/          # Écrans principaux de l'application
└── theme/          # Variables CSS et design system
```

---

## 🛠️ Installation et Lancement

1. **Prérequis** : Node.js installé sur votre machine.
2. **Installation** :
   ```bash
   npm install
   ```
3. **Lancement en développement** :
   ```bash
   npm run dev
   ```
4. **Accès** :
   - **Compte Admin** : `admin` / `1234`
   - **Compte Client** : `client` / `1234`

---

## 🎨 Design System
L'app utilise un mélange de **Vanilla CSS** et de composants **Ionic** pour un look premium :
- **Gradients** : Inspirés des couleurs du Niger (Orange, Vert, Terre).
- **Animations** : Transitions de pages fluides (fondu et glissement).
- **Verre / Glassmorphism** : Effets subtils sur les cartes et le menu latéral.

---

## 📖 Historique du Développement
Le projet a été réalisé par étapes incrémentales :
1. Mise en place du routing et de l'authentification sécurisée.
2. Modernisation de l'interface et ajout des animations.
3. Intégration du contenu nigérien authentique.
4. Développement de la persistance des données.
5. Finalisation de l'historique des commandes et polissage final.

---
*Développé avec ❤️ pour l'excellence gastronomique nigérienne.*
