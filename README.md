# 📚 BiblioTech — Gestion d'une bibliothèque

Projet de synthèse du module **React JS** — OFPPT, ISTA Temara
Filière Développement Digital — Option Web Full Stack — 2026-2027

**Équipe :** Karima, Sanae et khadija
**Formateur :** Redouane ES-SOFI

Application web qui remplace le registre papier de la médiathèque : gestion du catalogue de livres, des adhérents et des emprunts.

---

## ✨ Fonctionnalités

- **Tableau de bord** : nombre de livres, adhérents, emprunts en cours, retards, derniers emprunts, livres par catégorie
- **Catalogue** : liste des livres, recherche par titre, auteur ou catégorie, filtre par catégorie, pagination
- **CRUD des livres** : ajout, modification, suppression, fiche détaillée
- **Adhérents** : inscription, modification, suppression, recherche, historique des emprunts
- **Emprunts** : enregistrement d'un emprunt avec **calcul automatique de la date limite** (+14 jours), enregistrement du retour
- **Règles métier** : un livre emprunté passe automatiquement en « Emprunté », puis redevient « Disponible » au retour
- **Alertes** : emprunts en retard mis en évidence (en rouge), avec le nombre de jours de retard
- **Bonus** : pagination du catalogue, export des retards en **CSV** (compatible Excel)
- Page **404**, formulaires validés avec messages d'erreur, interface **responsive**

## 🛠️ Technologies

| Outil | Rôle |
|---|---|
| React + Vite | Interface |
| Redux Toolkit + react-redux | État global (slices, thunks, sélecteurs) |
| Axios | Requêtes HTTP vers l'API |
| react-router-dom | Navigation entre les pages |
| json-server | API REST simulée à partir de `db.json` |
| Bootstrap 5 | Style et responsive |

## 🚀 Installation et lancement

Prérequis : [Node.js](https://nodejs.org) installé.

```bash
# 1. Installer les dépendances (une seule fois)
npm install

# 2. Lancer l'API (terminal 1) → http://localhost:3001
npm run server

# 3. Lancer l'application (terminal 2) → http://localhost:5173
npm run dev
```

⚠️ Les deux commandes doivent tourner **en même temps**, dans deux terminaux séparés.

## 🗂️ Arborescence

```
src/
├── api/axios.js            → instance Axios (baseURL http://localhost:3001)
├── app/store.js            → configureStore (books, members, loans)
├── features/
│   ├── books/              → booksSlice, BookList, BookCard, BookForm, BookDetails
│   ├── members/            → membersSlice, MemberTable, MemberForm, MemberDetails
│   ├── loans/              → loansSlice, LoanForm, LoanTable, LateLoansAlert, LoanStatusBadge
│   └── dashboard/          → Dashboard
├── components/             → Navbar, Loader, SearchBar, StatCard, Pagination
├── hooks/                  → useSearch, useLibraryData, usePagination
├── pages/                  → pages associées aux routes (Home, Books, Members, Loans, 404...)
├── utils/                  → dates.js, csv.js
├── App.jsx                 → définition des routes
└── main.jsx                → Provider Redux + BrowserRouter
```

## 🧭 Routes

| Adresse | Page |
|---|---|
| `/` | Tableau de bord |
| `/books` · `/books/new` · `/books/:id` · `/books/:id/edit` | Catalogue, ajout, fiche, modification |
| `/members` · `/members/new` · `/members/:id` · `/members/:id/edit` | Adhérents |
| `/loans` · `/loans/new` | Emprunts |
| `*` | Page 404 |

## 🧠 Store Redux

```
state
├── books   { list, status, error }  ← fetchBooks, addBook, updateBook, setBookAvailability, deleteBook
├── members { list, status, error }  ← fetchMembers, addMember, updateMember, deleteMember
└── loans   { list, status, error }  ← fetchLoans, addLoan, returnLoan, deleteLoan
                                        sélecteurs : selectLateLoans, selectOngoingLoans
```

## 📸 Captures d'écran

_(à ajouter dans un dossier `captures/`)_

<!--
![Tableau de bord](captures/dashboard.png)
![Catalogue](captures/catalogue.png)
![Emprunts](captures/emprunts.png)
-->
