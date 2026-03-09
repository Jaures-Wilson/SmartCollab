# 🏗️ STRUCTURE COMPLÈTE DU PROJET SMARTCOLLAB

## 📂 Vue d'ensemble de l'architecture

```
smartcollab/
│
├── 📁 frontend/                    # Application React
│   ├── public/
│   ├── src/
│   └── package.json
│
├── 📁 backend/                     # API Flask
│   ├── app/
│   ├── ml_model/
│   ├── config/
│   ├── requirements.txt
│   └── run.py
│
├── 📁 database/                    # Scripts SQL et datasets
│   ├── database_setup.sql
│   ├── users.csv
│   ├── projects.csv
│   ├── sprints.csv
│   └── tasks.csv
│
├── 📁 ml_training/                 # Entraînement du modèle ML
│   ├── train_model.py
│   └── model/                      # Modèles sauvegardés
│
├── 📁 docs/                        # Documentation
│   ├── API.md
│   └── README.md
│
└── 📄 docker-compose.yml          # Configuration Docker (optionnel)
```

---

## 🎨 FRONTEND - APPLICATION REACT

### 📁 Structure détaillée du frontend

```
frontend/
│
├── 📁 public/
│   ├── index.html                  # Page HTML principale
│   ├── favicon.ico
│   └── manifest.json
│
├── 📁 src/
│   │
│   ├── 📁 components/              # Composants réutilisables
│   │   ├── 📁 common/              # Composants génériques
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── ErrorMessage.jsx
│   │   │   ├── SuccessMessage.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── ConfirmDialog.jsx
│   │   │
│   │   ├── 📁 auth/                # Composants d'authentification
│   │   │   ├── LoginForm.jsx
│   │   │   ├── RegisterForm.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── 📁 projects/            # Composants de projets
│   │   │   ├── ProjectCard.jsx
│   │   │   ├── ProjectList.jsx
│   │   │   ├── ProjectForm.jsx
│   │   │   ├── ProjectDetails.jsx
│   │   │   └── ProjectMembers.jsx
│   │   │
│   │   ├── 📁 tasks/               # Composants de tâches
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskList.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskDetails.jsx
│   │   │   ├── TaskKanban.jsx
│   │   │   ├── TaskFilters.jsx
│   │   │   └── AIRiskBadge.jsx
│   │   │
│   │   ├── 📁 sprints/             # Composants de sprints
│   │   │   ├── SprintCard.jsx
│   │   │   ├── SprintList.jsx
│   │   │   ├── SprintForm.jsx
│   │   │   └── SprintTimeline.jsx
│   │   │
│   │   └── 📁 dashboard/           # Composants du tableau de bord
│   │       ├── StatsCard.jsx
│   │       ├── PerformanceChart.jsx
│   │       ├── RecentActivities.jsx
│   │       └── TeamPerformance.jsx
│   │
│   ├── 📁 pages/                   # Pages principales
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── ProjectsPage.jsx
│   │   ├── ProjectDetailPage.jsx
│   │   ├── TasksPage.jsx
│   │   ├── SprintsPage.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── TeamPage.jsx
│   │   └── NotFoundPage.jsx
│   │
│   ├── 📁 services/                # Services API
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── projectService.js
│   │   ├── taskService.js
│   │   ├── sprintService.js
│   │   ├── userService.js
│   │   └── mlService.js
│   │
│   ├── 📁 store/                   # Gestion d'état (Redux/Context)
│   │   ├── index.js
│   │   ├── authSlice.js
│   │   ├── projectSlice.js
│   │   ├── taskSlice.js
│   │   ├── sprintSlice.js
│   │   └── uiSlice.js
│   │
│   ├── 📁 hooks/                   # Custom hooks
│   │   ├── useAuth.js
│   │   ├── useApi.js
│   │   ├── useDebounce.js
│   │   └── useLocalStorage.js
│   │
│   ├── 📁 utils/                   # Utilitaires
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   ├── validators.js
│   │   └── formatters.js
│   │
│   ├── 📁 styles/                  # Styles CSS
│   │   ├── index.css
│   │   ├── variables.css
│   │   └── responsive.css
│   │
│   ├── App.jsx                     # Composant racine
│   ├── index.js                    # Point d'entrée
│   └── routes.js                   # Configuration des routes
│
└── package.json                    # Dépendances npm
```

---

## ⚙️ BACKEND - API FLASK

### 📁 Structure détaillée du backend

```
backend/
│
├── 📁 app/
│   │
│   ├── 📁 routes/                  # Routes API (Blueprints)
│   │   ├── __init__.py
│   │   ├── auth_routes.py
│   │   ├── user_routes.py
│   │   ├── project_routes.py
│   │   ├── sprint_routes.py
│   │   ├── task_routes.py
│   │   └── ml_routes.py
│   │
│   ├── 📁 controllers/             # Logique métier
│   │   ├── __init__.py
│   │   ├── auth_controller.py
│   │   ├── user_controller.py
│   │   ├── project_controller.py
│   │   ├── sprint_controller.py
│   │   ├── task_controller.py
│   │   └── ml_controller.py
│   │
│   ├── 📁 models/                  # Modèles SQLAlchemy
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── project.py
│   │   ├── sprint.py
│   │   ├── task.py
│   │   ├── project_member.py
│   │   ├── task_comment.py
│   │   ├── task_history.py
│   │   └── ml_prediction.py
│   │
│   ├── 📁 middleware/              # Middlewares
│   │   ├── __init__.py
│   │   ├── auth_middleware.py
│   │   ├── error_handler.py
│   │   ├── cors_middleware.py
│   │   └── rate_limiter.py
│   │
│   ├── 📁 services/                # Services métier
│   │   ├── __init__.py
│   │   ├── auth_service.py
│   │   ├── email_service.py
│   │   ├── notification_service.py
│   │   └── ml_service.py
│   │
│   ├── 📁 utils/                   # Utilitaires
│   │   ├── __init__.py
│   │   ├── validators.py
│   │   ├── decorators.py
│   │   ├── helpers.py
│   │   └── constants.py
│   │
│   ├── 📁 schemas/                 # Schémas de validation
│   │   ├── __init__.py
│   │   ├── user_schema.py
│   │   ├── project_schema.py
│   │   ├── sprint_schema.py
│   │   └── task_schema.py
│   │
│   ├── __init__.py                 # Factory de l'application
│   └── extensions.py               # Extensions Flask (DB, JWT, etc.)
│
├── 📁 ml_model/                    # Modèles ML sauvegardés
│   ├── smartcollab_model.pkl
│   ├── scaler.pkl
│   ├── label_encoders.pkl
│   ├── feature_names.pkl
│   └── metadata.pkl
│
├── 📁 config/                      # Configuration
│   ├── __init__.py
│   ├── development.py
│   ├── production.py
│   └── testing.py
│
├── 📁 migrations/                  # Migrations de base de données
│   └── versions/
│
├── 📁 tests/                       # Tests unitaires
│   ├── __init__.py
│   ├── test_auth.py
│   ├── test_projects.py
│   ├── test_tasks.py
│   └── test_ml.py
│
├── requirements.txt                # Dépendances Python
├── run.py                          # Point d'entrée de l'application
└── .env                            # Variables d'environnement
```

---

## 📄 DESCRIPTION DÉTAILLÉE DE CHAQUE FICHIER

---

## 🎨 FRONTEND - FICHIERS REACT

### 📁 public/

#### `index.html`
**Description:** Page HTML principale qui sert de conteneur pour l'application React.
**Prompt de création:**
```
Créer un fichier index.html avec:
- Balise <div id="root"> pour le montage React
- Métadonnées SEO (titre, description, keywords)
- Liens vers favicon et manifest
- Support responsive avec viewport meta tag
- Titre: "SmartCollab - Agile Project Management with AI"
```

---

### 📁 src/components/common/

#### `Navbar.jsx`
**Description:** Barre de navigation principale avec logo, liens de navigation et menu utilisateur.
**Prompt de création:**
```
Créer un composant Navbar qui:
- Affiche le logo SmartCollab à gauche
- Contient des liens de navigation: Dashboard, Projects, Tasks, Sprints, Team
- Affiche le nom de l'utilisateur connecté et un menu déroulant (Profile, Logout)
- Est responsive (menu hamburger sur mobile)
- Utilise React Router pour la navigation
- Récupère l'utilisateur depuis le store Redux/Context
```

#### `Sidebar.jsx`
**Description:** Barre latérale avec navigation secondaire et statistiques rapides.
**Prompt de création:**
```
Créer un composant Sidebar qui:
- Affiche les projets récents de l'utilisateur
- Montre les tâches assignées aujourd'hui
- Contient un bouton "Create New Project"
- Peut être fermé/ouvert sur mobile
- Affiche des icônes pour chaque section
```

#### `LoadingSpinner.jsx`
**Description:** Composant d'animation de chargement.
**Prompt de création:**
```
Créer un composant LoadingSpinner qui:
- Affiche une animation de chargement circulaire
- Accepte une prop "size" (small, medium, large)
- Accepte une prop "text" pour afficher un message de chargement
- Est centré verticalement et horizontalement
- Utilise des animations CSS fluides
```

#### `ErrorMessage.jsx`
**Description:** Composant d'affichage d'erreurs.
**Prompt de création:**
```
Créer un composant ErrorMessage qui:
- Affiche un message d'erreur avec une icône rouge
- Accepte une prop "message" pour le texte de l'erreur
- Accepte une prop "onClose" pour fermer le message
- A une animation de fade-in
- Disparaît automatiquement après 5 secondes (optionnel)
```

#### `SuccessMessage.jsx`
**Description:** Composant d'affichage de messages de succès.
**Prompt de création:**
```
Créer un composant SuccessMessage qui:
- Affiche un message de succès avec une icône verte
- Accepte une prop "message" pour le texte
- Accepte une prop "onClose" pour fermer
- A une animation de slide-in depuis le haut
- Disparaît après 3 secondes
```

#### `Modal.jsx`
**Description:** Composant modal réutilisable.
**Prompt de création:**
```
Créer un composant Modal qui:
- Affiche un contenu modal centré avec overlay
- Accepte une prop "isOpen" pour contrôler la visibilité
- Accepte une prop "onClose" pour fermer le modal
- Accepte une prop "title" pour le titre
- Accepte une prop "children" pour le contenu
- Ferme en cliquant sur l'overlay ou le bouton X
- Bloque le scroll du body quand ouvert
```

#### `ConfirmDialog.jsx`
**Description:** Dialogue de confirmation pour actions destructives.
**Prompt de création:**
```
Créer un composant ConfirmDialog qui:
- Affiche une boîte de dialogue de confirmation
- Accepte des props: "isOpen", "title", "message", "onConfirm", "onCancel"
- A deux boutons: "Confirm" (rouge) et "Cancel" (gris)
- Utilise le composant Modal
- Affiche une icône d'avertissement
```

---

### 📁 src/components/auth/

#### `LoginForm.jsx`
**Description:** Formulaire de connexion.
**Prompt de création:**
```
Créer un composant LoginForm qui:
- Contient des champs: email (type email) et password (type password)
- Valide que l'email est au bon format
- Valide que le mot de passe fait au moins 6 caractères
- Affiche les erreurs de validation sous chaque champ
- Envoie les données à authService.login() lors de la soumission
- Affiche un LoadingSpinner pendant l'envoi
- Redirige vers /dashboard après connexion réussie
- Affiche un ErrorMessage en cas d'échec
- A un lien "Forgot password?" et "Create an account"
```

#### `RegisterForm.jsx`
**Description:** Formulaire d'inscription.
**Prompt de création:**
```
Créer un composant RegisterForm qui:
- Contient des champs: full_name, email, phone_number, password, confirm_password
- Valide que tous les champs sont remplis
- Valide que l'email est unique (via API)
- Valide que le mot de passe et la confirmation correspondent
- Valide que le numéro de téléphone est au format camerounais (+237...)
- Envoie les données à authService.register()
- Affiche un message de succès et redirige vers /login
- A un lien "Already have an account? Login"
```

#### `ProtectedRoute.jsx`
**Description:** Composant de route protégée qui vérifie l'authentification.
**Prompt de création:**
```
Créer un composant ProtectedRoute qui:
- Enveloppe une route et vérifie si l'utilisateur est authentifié
- Vérifie la présence d'un token JWT valide dans le store
- Redirige vers /login si non authentifié
- Accepte une prop "allowedRoles" pour restreindre par rôle
- Redirige vers /forbidden si le rôle ne correspond pas
- Utilise React Router v6
```

---

### 📁 src/components/projects/

#### `ProjectCard.jsx`
**Description:** Carte d'affichage d'un projet.
**Prompt de création:**
```
Créer un composant ProjectCard qui:
- Affiche le nom du projet en titre
- Affiche la description (tronquée à 100 caractères)
- Affiche les dates: start_date et client_deadline
- Affiche une barre de progression (% de tâches terminées)
- Affiche le nombre de membres du projet
- A un bouton "View Details" qui navigue vers /projects/:id
- Est cliquable (toute la carte navigue vers les détails)
- A un hover effect
```

#### `ProjectList.jsx`
**Description:** Liste de projets avec recherche et filtres.
**Prompt de création:**
```
Créer un composant ProjectList qui:
- Récupère la liste des projets depuis projectService.getProjects()
- Affiche les projets en grille de ProjectCard
- A une barre de recherche pour filtrer par nom
- A un bouton "Create New Project" qui ouvre un ProjectForm
- Affiche un LoadingSpinner pendant le chargement
- Affiche un message "No projects found" si la liste est vide
- Supporte la pagination (10 projets par page)
```

#### `ProjectForm.jsx`
**Description:** Formulaire de création/édition de projet.
**Prompt de création:**
```
Créer un composant ProjectForm qui:
- Accepte une prop "projectId" (null pour création, ID pour édition)
- Contient des champs: project_name, description, client_deadline
- Valide que le nom fait au moins 3 caractères
- Valide que la deadline est dans le futur
- Envoie les données à projectService.createProject() ou updateProject()
- S'affiche dans un Modal
- Accepte une prop "onSuccess" appelée après sauvegarde
- Affiche un message de succès et ferme le modal
```

#### `ProjectDetails.jsx`
**Description:** Vue détaillée d'un projet.
**Prompt de création:**
```
Créer un composant ProjectDetails qui:
- Récupère les détails du projet via projectService.getProject(id)
- Affiche toutes les informations du projet
- Affiche la liste des sprints du projet
- Affiche la liste des membres avec leurs rôles
- A des boutons "Edit Project", "Add Sprint", "Invite Member"
- Affiche des statistiques: total tasks, completed, late, in progress
- A un bouton "Delete Project" (avec confirmation) pour les owners
```

#### `ProjectMembers.jsx`
**Description:** Gestion des membres d'un projet.
**Prompt de création:**
```
Créer un composant ProjectMembers qui:
- Affiche la liste des membres du projet avec leur photo, nom, rôle
- Permet d'inviter de nouveaux membres (recherche par email)
- Permet de changer le rôle d'un membre (dropdown)
- Permet de retirer un membre (avec confirmation)
- Affiche un badge "Owner" pour le créateur du projet
```

---

### 📁 src/components/tasks/

#### `TaskCard.jsx`
**Description:** Carte d'affichage d'une tâche.
**Prompt de création:**
```
Créer un composant TaskCard qui:
- Affiche le nom de la tâche en titre
- Affiche un badge de priorité (1=Low, 3=Medium, 5=High) avec couleur
- Affiche un badge de type (Frontend, Backend, etc.) avec icône
- Affiche la complexité en story points (1-7)
- Affiche l'assigné (photo + nom)
- Affiche les dates: start_date et deadline (end_date)
- Affiche un badge AIRiskBadge avec le score de risque ML
- A un hover effect et est cliquable
- Accepte une prop "draggable" pour le Kanban (drag & drop)
```

#### `TaskList.jsx`
**Description:** Liste de tâches avec tri et filtres.
**Prompt de création:**
```
Créer un composant TaskList qui:
- Récupère les tâches depuis taskService.getTasks()
- Affiche les tâches en grille de TaskCard
- A des filtres: par status, par type, par priorité, par assigné
- A un tri: par date, par priorité, par complexité
- A une barre de recherche pour le nom de tâche
- A un bouton "Create New Task"
- Supporte la pagination
```

#### `TaskForm.jsx`
**Description:** Formulaire de création/édition de tâche.
**Prompt de création:**
```
Créer un composant TaskForm qui:
- Contient des champs: task_name, description, task_type (dropdown), 
  task_complexity (slider 1-7), required_experience_level (slider 1-10),
  task_priority (slider 1-5), estimated_time_hours, start_date, end_date,
  assigned_to (dropdown des membres du projet)
- Valide tous les champs obligatoires
- Appelle mlService.predictTaskRisk() automatiquement quand les champs changent
- Affiche le score de risque prédit par l'IA en temps réel
- Suggère un assigné recommandé par l'IA
- Envoie les données à taskService.createTask() ou updateTask()
```

#### `TaskDetails.jsx`
**Description:** Vue détaillée d'une tâche avec historique et commentaires.
**Prompt de création:**
```
Créer un composant TaskDetails qui:
- Affiche toutes les informations de la tâche
- Affiche le score de risque AI et l'assigné recommandé
- Affiche l'historique des modifications (task_history)
- Affiche la liste des commentaires avec possibilité d'ajouter
- A des boutons: "Edit Task", "Change Status", "Delete Task"
- Permet de changer le statut via un dropdown (Backlog, In Progress, etc.)
- Affiche les temps: estimé vs réel
```

#### `TaskKanban.jsx`
**Description:** Vue Kanban pour drag & drop des tâches.
**Prompt de création:**
```
Créer un composant TaskKanban qui:
- Affiche 5 colonnes: Backlog, In Progress, Code Review, Testing, Done
- Permet de drag & drop les TaskCard entre les colonnes
- Met à jour le task_stage quand une tâche est déplacée
- Utilise react-beautiful-dnd ou @dnd-kit
- Affiche le nombre de tâches dans chaque colonne
- Supporte les filtres (par assigné, par priorité)
```

#### `TaskFilters.jsx`
**Description:** Composant de filtres pour les tâches.
**Prompt de création:**
```
Créer un composant TaskFilters qui:
- Affiche des filtres: Status (multi-select), Type (multi-select), 
  Priority (range slider), Complexity (range slider), 
  Assigned to (multi-select), Date range
- Accepte une prop "onFilterChange" appelée quand les filtres changent
- A un bouton "Reset Filters"
- Les filtres sont stockés dans l'URL (query parameters)
```

#### `AIRiskBadge.jsx`
**Description:** Badge d'affichage du score de risque AI.
**Prompt de création:**
```
Créer un composant AIRiskBadge qui:
- Accepte une prop "riskScore" (0-100)
- Affiche le score avec une couleur:
  * 0-30: vert (Low risk)
  * 31-60: orange (Medium risk)
  * 61-100: rouge (High risk)
- Affiche une icône d'IA
- A un tooltip qui explique le score
```

---

### 📁 src/components/sprints/

#### `SprintCard.jsx`
**Description:** Carte d'affichage d'un sprint.
**Prompt de création:**
```
Créer un composant SprintCard qui:
- Affiche le nom du sprint
- Affiche les dates de début et fin
- Affiche une barre de progression (durée écoulée)
- Affiche le nombre de tâches: total, completed, in progress
- A un badge "Active" si le sprint est en cours
- A un badge "Completed" si le sprint est terminé
- Est cliquable pour voir les détails
```

#### `SprintList.jsx`
**Description:** Liste de sprints d'un projet.
**Prompt de création:**
```
Créer un composant SprintList qui:
- Récupère les sprints d'un projet via sprintService.getSprints(projectId)
- Affiche les sprints en liste de SprintCard
- Tri les sprints par date (plus récents en premier)
- A un bouton "Create New Sprint"
- Distingue visuellement le sprint actif
```

#### `SprintForm.jsx`
**Description:** Formulaire de création de sprint.
**Prompt de création:**
```
Créer un composant SprintForm qui:
- Contient des champs: sprint_name, sprint_start_date, sprint_end_date
- Valide que la durée est entre 7 et 14 jours (Scrum standard)
- Valide que les dates ne chevauchent pas un autre sprint
- Génère automatiquement un nom "Sprint X" (X = numéro suivant)
- Envoie les données à sprintService.createSprint()
```

#### `SprintTimeline.jsx`
**Description:** Timeline visuelle des sprints d'un projet.
**Prompt de création:**
```
Créer un composant SprintTimeline qui:
- Affiche tous les sprints d'un projet sur une timeline horizontale
- Montre les dates de début et fin de chaque sprint
- Distingue visuellement le sprint actif (couleur différente)
- Permet de cliquer sur un sprint pour voir les détails
- Affiche un indicateur "Aujourd'hui"
```

---

### 📁 src/components/dashboard/

#### `StatsCard.jsx`
**Description:** Carte de statistique.
**Prompt de création:**
```
Créer un composant StatsCard qui:
- Accepte des props: "title", "value", "icon", "color", "trend" (+ ou -)
- Affiche le titre en haut
- Affiche la valeur en grand au centre
- Affiche une icône à gauche
- Affiche la tendance (ex: "+12% this month") avec flèche
- A un fond coloré selon la prop "color"
```

#### `PerformanceChart.jsx`
**Description:** Graphique de performance d'équipe.
**Prompt de création:**
```
Créer un composant PerformanceChart qui:
- Utilise Chart.js ou Recharts
- Affiche un graphique en lignes montrant:
  * Nombre de tâches complétées par semaine
  * Nombre de tâches en retard par semaine
- Accepte une prop "data" avec les données
- A une légende pour identifier chaque ligne
- Est responsive
```

#### `RecentActivities.jsx`
**Description:** Liste des activités récentes.
**Prompt de création:**
```
Créer un composant RecentActivities qui:
- Récupère les activités récentes (task_history)
- Affiche les 10 dernières actions: création, modification, complétion
- Affiche pour chaque activité: icône, utilisateur, action, date (relative)
- Exemple: "John Doe completed task 'Login API' 2 hours ago"
- A un lien "View all" vers la page d'historique
```

#### `TeamPerformance.jsx`
**Description:** Tableau de performance d'équipe.
**Prompt de création:**
```
Créer un composant TeamPerformance qui:
- Affiche un tableau avec les colonnes: Member, Tasks Completed, Tasks Late, Success Rate
- Tri le tableau par success rate (décroissant)
- Affiche une barre de progression pour le success rate
- Affiche des badges pour les meilleurs performers
- Récupère les données depuis userService.getTeamPerformance()
```

---

### 📁 src/pages/

#### `HomePage.jsx`
**Description:** Page d'accueil avec présentation de l'app.
**Prompt de création:**
```
Créer une page HomePage qui:
- Affiche un hero section avec titre "Welcome to SmartCollab"
- Décrit les fonctionnalités principales (AI predictions, Scrum management, etc.)
- A des boutons "Get Started" (→ /register) et "Login"
- Affiche des screenshots de l'app
- A un footer avec liens (About, Contact, Terms)
```

#### `LoginPage.jsx`
**Description:** Page de connexion.
**Prompt de création:**
```
Créer une page LoginPage qui:
- Affiche le composant LoginForm au centre
- A le logo SmartCollab en haut
- A un fond dégradé moderne
- Est responsive (stack vertical sur mobile)
```

#### `RegisterPage.jsx`
**Description:** Page d'inscription.
**Prompt de création:**
```
Créer une page RegisterPage qui:
- Affiche le composant RegisterForm
- A le logo SmartCollab en haut
- Explique les bénéfices de l'inscription
- Est responsive
```

#### `DashboardPage.jsx`
**Description:** Tableau de bord principal.
**Prompt de création:**
```
Créer une page DashboardPage qui:
- Affiche 4 StatsCard: Total Projects, Total Tasks, Completed Tasks, Late Tasks
- Affiche un PerformanceChart
- Affiche un RecentActivities
- Affiche un TeamPerformance
- A un bouton "Create New Project" en haut à droite
- Utilise un layout en grille responsive
```

#### `ProjectsPage.jsx`
**Description:** Page de liste de projets.
**Prompt de création:**
```
Créer une page ProjectsPage qui:
- Affiche le composant ProjectList
- A un titre "My Projects"
- Affiche le nombre total de projets
```

#### `ProjectDetailPage.jsx`
**Description:** Page de détails d'un projet.
**Prompt de création:**
```
Créer une page ProjectDetailPage qui:
- Récupère l'ID du projet depuis l'URL (/projects/:id)
- Affiche le composant ProjectDetails
- A un breadcrumb: Dashboard > Projects > [Project Name]
- Affiche un LoadingSpinner pendant le chargement
```

#### `TasksPage.jsx`
**Description:** Page de gestion des tâches.
**Prompt de création:**
```
Créer une page TasksPage qui:
- A deux vues: Liste (TaskList) et Kanban (TaskKanban)
- Permet de basculer entre les vues avec des boutons
- Affiche le composant TaskFilters en haut
- Filtre par projet (dropdown)
```

#### `SprintsPage.jsx`
**Description:** Page de gestion des sprints.
**Prompt de création:**
```
Créer une page SprintsPage qui:
- Affiche le composant SprintList
- Filtre les sprints par projet
- A une vue timeline avec SprintTimeline
```

#### `ProfilePage.jsx`
**Description:** Page de profil utilisateur.
**Prompt de création:**
```
Créer une page ProfilePage qui:
- Affiche les informations de l'utilisateur: photo, nom, email, phone
- Affiche les compétences (primary_skill, secondary_skill) avec scores
- Affiche des statistiques personnelles: tasks completed, success rate
- Permet de modifier les informations (bouton "Edit Profile")
- Affiche l'historique des tâches complétées
```

#### `TeamPage.jsx`
**Description:** Page de l'équipe.
**Prompt de création:**
```
Créer une page TeamPage qui:
- Affiche la liste de tous les utilisateurs
- Pour chaque utilisateur: photo, nom, compétence principale, score
- A une barre de recherche pour filtrer par nom
- Affiche des filtres par compétence
- Affiche les statistiques de chaque membre (tasks completed, success rate)
```

#### `NotFoundPage.jsx`
**Description:** Page 404.
**Prompt de création:**
```
Créer une page NotFoundPage qui:
- Affiche un message "404 - Page Not Found"
- Affiche un message d'erreur explicatif
- A un bouton "Go to Dashboard"
- A une illustration ou animation 404
```

---

### 📁 src/services/

#### `api.js`
**Description:** Configuration de base de l'API avec Axios.
**Prompt de création:**
```
Créer un fichier api.js qui:
- Exporte une instance Axios configurée avec:
  * baseURL: process.env.REACT_APP_API_URL (ex: http://localhost:5000/api)
  * timeout: 10000
  * headers: { 'Content-Type': 'application/json' }
- Ajoute un intercepteur de requête qui ajoute le token JWT dans Authorization
- Ajoute un intercepteur de réponse qui:
  * Retourne response.data directement
  * Gère les erreurs 401 (redirect vers /login)
  * Gère les erreurs 403 (redirect vers /forbidden)
  * Affiche un message d'erreur générique pour les 500
```

#### `authService.js`
**Description:** Service d'authentification.
**Prompt de création:**
```
Créer un service authService qui exporte:
- login(email, password): POST /auth/login
  → Retourne { token, user }
  → Sauvegarde le token dans localStorage
- register(userData): POST /auth/register
  → Retourne { message }
- logout(): Supprime le token de localStorage
- getCurrentUser(): Retourne l'utilisateur décodé depuis le token JWT
- isAuthenticated(): Vérifie si le token existe et n'est pas expiré
- refreshToken(): POST /auth/refresh pour rafraîchir le token
```

#### `projectService.js`
**Description:** Service de gestion des projets.
**Prompt de création:**
```
Créer un service projectService qui exporte:
- getProjects(page, limit): GET /projects
  → Retourne { projects, total, page, pages }
- getProject(id): GET /projects/:id
  → Retourne { project, sprints, members, tasks }
- createProject(projectData): POST /projects
  → Retourne { project }
- updateProject(id, projectData): PUT /projects/:id
  → Retourne { project }
- deleteProject(id): DELETE /projects/:id
  → Retourne { message }
- addMember(projectId, userId, role): POST /projects/:id/members
  → Retourne { member }
- removeMember(projectId, memberId): DELETE /projects/:id/members/:memberId
  → Retourne { message }
- getProjectStats(id): GET /projects/:id/stats
  → Retourne { total_tasks, completed, late, in_progress }
```

#### `taskService.js`
**Description:** Service de gestion des tâches.
**Prompt de création:**
```
Créer un service taskService qui exporte:
- getTasks(filters): GET /tasks?status=...&type=...&assigned_to=...
  → Retourne { tasks, total }
- getTask(id): GET /tasks/:id
  → Retourne { task, comments, history }
- createTask(taskData): POST /tasks
  → Retourne { task, ai_prediction }
- updateTask(id, taskData): PUT /tasks/:id
  → Retourne { task }
- deleteTask(id): DELETE /tasks/:id
  → Retourne { message }
- changeStatus(id, newStatus): PATCH /tasks/:id/status
  → Retourne { task }
- addComment(taskId, commentText): POST /tasks/:id/comments
  → Retourne { comment }
```

#### `sprintService.js`
**Description:** Service de gestion des sprints.
**Prompt de création:**
```
Créer un service sprintService qui exporte:
- getSprints(projectId): GET /sprints?project_id=...
  → Retourne { sprints }
- getSprint(id): GET /sprints/:id
  → Retourne { sprint, tasks, stats }
- createSprint(sprintData): POST /sprints
  → Retourne { sprint }
- updateSprint(id, sprintData): PUT /sprints/:id
  → Retourne { sprint }
- deleteSprint(id): DELETE /sprints/:id
  → Retourne { message }
- getSprintStats(id): GET /sprints/:id/stats
  → Retourne { total_tasks, completed, late, avg_complexity }
```

#### `userService.js`
**Description:** Service de gestion des utilisateurs.
**Prompt de création:**
```
Créer un service userService qui exporte:
- getUsers(): GET /users
  → Retourne { users }
- getUser(id): GET /users/:id
  → Retourne { user, stats }
- updateProfile(id, userData): PUT /users/:id
  → Retourne { user }
- getUserStats(id): GET /users/:id/stats
  → Retourne { total_tasks, completed, late, success_rate }
- getTeamPerformance(): GET /users/team-performance
  → Retourne { users: [{ user, stats }] }
```

#### `mlService.js`
**Description:** Service de prédictions ML.
**Prompt de création:**
```
Créer un service mlService qui exporte:
- predictTaskRisk(taskData): POST /ml/predict-risk
  → Retourne { risk_score, delay_probability, confidence }
- recommendAssignee(taskData): POST /ml/recommend-assignee
  → Retourne { recommended_user_id, confidence, reasons }
- getModelInfo(): GET /ml/model-info
  → Retourne { model_version, accuracy, last_trained }
```

---

### 📁 src/store/

#### `index.js`
**Description:** Configuration du store Redux.
**Prompt de création:**
```
Créer le store Redux qui:
- Importe configureStore de @reduxjs/toolkit
- Combine les reducers: auth, project, task, sprint, ui
- Configure le middleware Redux Thunk
- Active les devTools en développement
- Exporte le store
```

#### `authSlice.js`
**Description:** Slice Redux pour l'authentification.
**Prompt de création:**
```
Créer un slice authSlice qui:
- État initial: { user: null, token: null, isAuthenticated: false, loading: false, error: null }
- Actions:
  * loginStart(): loading = true
  * loginSuccess(token, user): sauvegarde token et user, isAuthenticated = true
  * loginFailure(error): sauvegarde l'erreur
  * logout(): reset l'état
  * setUser(user): met à jour l'utilisateur
- Thunks:
  * loginUser(email, password): appelle authService.login()
  * registerUser(userData): appelle authService.register()
  * logoutUser(): appelle authService.logout()
```

#### `projectSlice.js`
**Description:** Slice Redux pour les projets.
**Prompt de création:**
```
Créer un slice projectSlice qui:
- État initial: { projects: [], currentProject: null, loading: false, error: null }
- Actions:
  * setProjects(projects)
  * setCurrentProject(project)
  * addProject(project)
  * updateProject(project)
  * removeProject(id)
- Thunks:
  * fetchProjects()
  * fetchProject(id)
  * createProject(data)
  * updateProject(id, data)
  * deleteProject(id)
```

#### `taskSlice.js`
**Description:** Slice Redux pour les tâches.
**Prompt de création:**
```
Créer un slice taskSlice qui:
- État initial: { tasks: [], currentTask: null, filters: {}, loading: false, error: null }
- Actions:
  * setTasks(tasks)
  * setCurrentTask(task)
  * addTask(task)
  * updateTask(task)
  * removeTask(id)
  * setFilters(filters)
- Thunks:
  * fetchTasks(filters)
  * fetchTask(id)
  * createTask(data)
  * updateTask(id, data)
  * deleteTask(id)
```

#### `sprintSlice.js`
**Description:** Slice Redux pour les sprints.
**Prompt de création:**
```
Créer un slice sprintSlice qui:
- État initial: { sprints: [], currentSprint: null, loading: false, error: null }
- Actions et thunks similaires à projectSlice
```

#### `uiSlice.js`
**Description:** Slice Redux pour l'état de l'UI.
**Prompt de création:**
```
Créer un slice uiSlice qui:
- État initial: { sidebarOpen: true, theme: 'light', notifications: [] }
- Actions:
  * toggleSidebar()
  * setTheme(theme)
  * addNotification(notification)
  * removeNotification(id)
  * clearNotifications()
```

---

### 📁 src/hooks/

#### `useAuth.js`
**Description:** Hook personnalisé pour l'authentification.
**Prompt de création:**
```
Créer un hook useAuth qui:
- Retourne l'état auth depuis le store Redux
- Retourne des fonctions: login, register, logout
- Vérifie automatiquement si le token est expiré au montage
- Redirige vers /login si le token expire pendant la session
```

#### `useApi.js`
**Description:** Hook personnalisé pour les appels API.
**Prompt de création:**
```
Créer un hook useApi qui:
- Accepte un service function et des dépendances
- Gère les états: data, loading, error
- Fait l'appel API au montage ou quand les dépendances changent
- Retourne { data, loading, error, refetch }
```

#### `useDebounce.js`
**Description:** Hook de debounce pour les champs de recherche.
**Prompt de création:**
```
Créer un hook useDebounce qui:
- Accepte une value et un delay (défaut: 500ms)
- Retourne la valeur debouncée
- Utilise useEffect pour retarder la mise à jour
```

#### `useLocalStorage.js`
**Description:** Hook pour synchroniser l'état avec localStorage.
**Prompt de création:**
```
Créer un hook useLocalStorage qui:
- Accepte une key et une initialValue
- Retourne [storedValue, setValue]
- Sauvegarde automatiquement dans localStorage quand la valeur change
- Lit depuis localStorage au montage
```

---

### 📁 src/utils/

#### `constants.js`
**Description:** Constantes de l'application.
**Prompt de création:**
```
Créer un fichier constants.js qui exporte:
- TASK_TYPES: ['Frontend', 'Backend', 'Mobile', 'QA', 'DevOps', ...]
- TASK_STATUSES: ['InProgress', 'Completed', 'Late']
- TASK_STAGES: ['Backlog', 'In Progress', 'Code Review', 'Testing', 'Done']
- PRIORITY_LEVELS: { 1: 'Low', 2: 'Low-Medium', 3: 'Medium', 4: 'Medium-High', 5: 'High' }
- USER_ROLES: ['admin', 'member']
- PROJECT_ROLES: ['Owner', 'Scrum Master', 'Developer', 'QA', 'Designer']
- API_BASE_URL: process.env.REACT_APP_API_URL
```

#### `helpers.js`
**Description:** Fonctions utilitaires.
**Prompt de création:**
```
Créer un fichier helpers.js qui exporte:
- formatDate(date): Formate une date en "Jan 15, 2025"
- formatRelativeTime(date): Retourne "2 hours ago", "3 days ago", etc.
- calculateDaysBetween(startDate, endDate): Calcule le nombre de jours
- truncateText(text, maxLength): Tronque un texte avec "..."
- getInitials(fullName): Retourne les initiales "John Doe" → "JD"
- generateRandomColor(): Génère une couleur aléatoire pour les avatars
```

#### `validators.js`
**Description:** Fonctions de validation.
**Prompt de création:**
```
Créer un fichier validators.js qui exporte:
- isValidEmail(email): Vérifie le format email
- isValidPhone(phone): Vérifie le format +237XXXXXXXXX
- isStrongPassword(password): Au moins 8 caractères, 1 majuscule, 1 chiffre
- isValidDate(date): Vérifie que c'est une date valide
- isFutureDate(date): Vérifie que la date est dans le futur
- isValidSprintDuration(startDate, endDate): Vérifie 7-14 jours
```

#### `formatters.js`
**Description:** Formateurs de données.
**Prompt de création:**
```
Créer un fichier formatters.js qui exporte:
- formatCurrency(amount): Formate en XAF (ex: "15,000 XAF")
- formatPercentage(value): Formate en pourcentage (ex: "75.5%")
- formatDuration(hours): Formate en "2h 30m"
- capitalizeFirst(text): Met la première lettre en majuscule
- pluralize(count, singular, plural): Retourne le bon pluriel
```

---

### 📁 src/styles/

#### `index.css`
**Description:** Styles globaux de l'application.
**Prompt de création:**
```
Créer un fichier index.css avec:
- Reset CSS (margin, padding à 0)
- Font family: 'Inter', 'Roboto', sans-serif
- Couleurs principales définies en variables CSS (--primary, --secondary, etc.)
- Styles de base: body, h1-h6, p, a, button
- Classes utilitaires: .text-center, .mt-1, .mb-2, etc.
```

#### `variables.css`
**Description:** Variables CSS réutilisables.
**Prompt de création:**
```
Créer un fichier variables.css avec:
- Couleurs:
  * --primary: #3B82F6 (bleu)
  * --secondary: #8B5CF6 (violet)
  * --success: #10B981 (vert)
  * --warning: #F59E0B (orange)
  * --danger: #EF4444 (rouge)
  * --gray-100 à --gray-900
- Espacements: --spacing-1 à --spacing-10 (4px, 8px, ..., 80px)
- Border radius: --radius-sm, --radius-md, --radius-lg
- Ombres: --shadow-sm, --shadow-md, --shadow-lg
```

#### `responsive.css`
**Description:** Media queries pour le responsive.
**Prompt de création:**
```
Créer un fichier responsive.css avec:
- Breakpoints:
  * Mobile: max-width: 768px
  * Tablet: 768px - 1024px
  * Desktop: min-width: 1024px
- Règles responsive pour:
  * Navigation (hamburger menu sur mobile)
  * Grilles (colonnes qui passent à 1 sur mobile)
  * Spacing réduit sur mobile
  * Font sizes adaptés
```

---

### 📁 src/ (racine)

#### `App.jsx`
**Description:** Composant racine de l'application.
**Prompt de création:**
```
Créer un composant App qui:
- Importe BrowserRouter de react-router-dom
- Enveloppe toute l'app dans le Provider du store Redux
- Définit les routes avec Routes et Route
- Routes publiques: /, /login, /register
- Routes protégées (avec ProtectedRoute): /dashboard, /projects, /tasks, etc.
- Route 404: * → NotFoundPage
- Affiche Navbar et Sidebar pour les routes protégées
- Affiche un LoadingSpinner global si loading
```

#### `index.js`
**Description:** Point d'entrée de l'application.
**Prompt de création:**
```
Créer un fichier index.js qui:
- Importe React et ReactDOM
- Importe App
- Importe les styles globaux (index.css)
- Rend <App /> dans le div#root
- Enveloppe dans <React.StrictMode>
```

#### `routes.js`
**Description:** Configuration centralisée des routes.
**Prompt de création:**
```
Créer un fichier routes.js qui exporte:
- Un objet ROUTES avec toutes les URLs:
  * HOME: '/'
  * LOGIN: '/login'
  * REGISTER: '/register'
  * DASHBOARD: '/dashboard'
  * PROJECTS: '/projects'
  * PROJECT_DETAIL: '/projects/:id'
  * TASKS: '/tasks'
  * SPRINTS: '/sprints'
  * PROFILE: '/profile'
  * TEAM: '/team'
```

---

### 📁 package.json

#### `package.json`
**Description:** Dépendances et scripts npm.
**Prompt de création:**
```
Créer un package.json avec:
- name: "smartcollab-frontend"
- version: "1.0.0"
- dependencies:
  * react: ^18.2.0
  * react-dom: ^18.2.0
  * react-router-dom: ^6.8.0
  * @reduxjs/toolkit: ^1.9.0
  * react-redux: ^8.0.5
  * axios: ^1.3.0
  * chart.js: ^4.2.0
  * react-chartjs-2: ^5.2.0
  * @dnd-kit/core: ^6.0.0 (pour drag & drop)
  * react-hook-form: ^7.43.0
  * jwt-decode: ^3.1.2
  * date-fns: ^2.29.0
- scripts:
  * "start": "react-scripts start"
  * "build": "react-scripts build"
  * "test": "react-scripts test"
```

---

## ⚙️ BACKEND - FICHIERS FLASK

---

### 📁 backend/app/routes/

#### `auth_routes.py`
**Description:** Routes d'authentification.
**Prompt de création:**
```
Créer un Blueprint auth_bp avec les routes:
- POST /api/auth/register
  → Appelle auth_controller.register()
  → Valide les données avec user_schema
  → Retourne 201 avec { message, user }
  
- POST /api/auth/login
  → Appelle auth_controller.login()
  → Retourne 200 avec { token, user }
  
- POST /api/auth/refresh
  → Appelle auth_controller.refresh_token()
  → Retourne 200 avec { token }
  
- GET /api/auth/me (protégé)
  → Appelle auth_controller.get_current_user()
  → Retourne 200 avec { user }
```

#### `user_routes.py`
**Description:** Routes de gestion des utilisateurs.
**Prompt de création:**
```
Créer un Blueprint user_bp avec les routes:
- GET /api/users
  → Retourne la liste des utilisateurs
  
- GET /api/users/:id
  → Retourne un utilisateur spécifique
  
- PUT /api/users/:id (protégé)
  → Met à jour un utilisateur
  
- GET /api/users/:id/stats
  → Retourne les statistiques d'un utilisateur
  
- GET /api/users/team-performance
  → Retourne les performances de toute l'équipe
```

#### `project_routes.py`
**Description:** Routes de gestion des projets.
**Prompt de création:**
```
Créer un Blueprint project_bp avec les routes:
- GET /api/projects
  → Liste paginée des projets
  → Supporte ?page=1&limit=10
  
- POST /api/projects (protégé)
  → Crée un nouveau projet
  → Ajoute automatiquement le créateur comme Owner
  
- GET /api/projects/:id
  → Détails d'un projet avec sprints et membres
  
- PUT /api/projects/:id (protégé, owner only)
  → Met à jour un projet
  
- DELETE /api/projects/:id (protégé, owner only)
  → Supprime un projet
  
- POST /api/projects/:id/members (protégé)
  → Ajoute un membre au projet
  
- DELETE /api/projects/:id/members/:member_id (protégé)
  → Retire un membre du projet
  
- GET /api/projects/:id/stats
  → Statistiques du projet
```

#### `sprint_routes.py`
**Description:** Routes de gestion des sprints.
**Prompt de création:**
```
Créer un Blueprint sprint_bp avec les routes:
- GET /api/sprints?project_id=X
  → Liste des sprints d'un projet
  
- POST /api/sprints (protégé)
  → Crée un nouveau sprint
  → Valide qu'il n'y a pas de chevauchement
  
- GET /api/sprints/:id
  → Détails d'un sprint avec tâches
  
- PUT /api/sprints/:id (protégé)
  → Met à jour un sprint
  
- DELETE /api/sprints/:id (protégé)
  → Supprime un sprint
  
- GET /api/sprints/:id/stats
  → Statistiques du sprint
```

#### `task_routes.py`
**Description:** Routes de gestion des tâches.
**Prompt de création:**
```
Créer un Blueprint task_bp avec les routes:
- GET /api/tasks
  → Liste des tâches avec filtres (?status=...&type=...&project_id=...)
  → Supporte la pagination
  
- POST /api/tasks (protégé)
  → Crée une nouvelle tâche
  → Appelle automatiquement ml_service.predict_risk()
  → Sauvegarde la prédiction dans ml_predictions
  
- GET /api/tasks/:id
  → Détails d'une tâche avec commentaires et historique
  
- PUT /api/tasks/:id (protégé)
  → Met à jour une tâche
  → Re-calcule la prédiction si les champs importants changent
  
- DELETE /api/tasks/:id (protégé)
  → Supprime une tâche
  
- PATCH /api/tasks/:id/status (protégé)
  → Change uniquement le statut
  → Enregistre dans task_history
  
- POST /api/tasks/:id/comments (protégé)
  → Ajoute un commentaire
  
- GET /api/tasks/:id/history
  → Historique des modifications
```

#### `ml_routes.py`
**Description:** Routes de prédictions ML.
**Prompt de création:**
```
Créer un Blueprint ml_bp avec les routes:
- POST /api/ml/predict-risk
  → Accepte les données d'une tâche
  → Retourne { risk_score, delay_probability, confidence }
  → Utilise ml_service.predict_task_risk()
  
- POST /api/ml/recommend-assignee
  → Accepte les données d'une tâche
  → Retourne { recommended_user_id, confidence, reasons }
  → Utilise ml_service.recommend_assignee()
  
- GET /api/ml/model-info
  → Retourne { model_version, accuracy, last_trained, features_used }
```

---

### 📁 backend/app/controllers/

#### `auth_controller.py`
**Description:** Contrôleur d'authentification.
**Prompt de création:**
```
Créer un contrôleur auth_controller avec:
- register(data):
  * Valide que l'email n'existe pas déjà
  * Hash le mot de passe avec bcrypt
  * Crée l'utilisateur dans la BD
  * Retourne { message, user }
  
- login(email, password):
  * Cherche l'utilisateur par email
  * Vérifie le mot de passe hashé
  * Génère un token JWT avec jwt.encode()
  * Retourne { token, user }
  
- refresh_token(old_token):
  * Décode le vieux token
  * Génère un nouveau token
  * Retourne { token }
  
- get_current_user(user_id):
  * Récupère l'utilisateur depuis la BD
  * Retourne { user }
```

#### `user_controller.py`
**Description:** Contrôleur de gestion des utilisateurs.
**Prompt de création:**
```
Créer un contrôleur user_controller avec:
- get_users():
  * Récupère tous les utilisateurs (sans password_hash)
  * Retourne { users }
  
- get_user(user_id):
  * Récupère un utilisateur spécifique
  * Inclut ses statistiques (tasks completed, success rate)
  * Retourne { user, stats }
  
- update_user(user_id, data):
  * Met à jour les champs autorisés (full_name, email, phone, skills)
  * Retourne { user }
  
- get_user_stats(user_id):
  * Calcule: total_tasks, completed, late, success_rate
  * Retourne { stats }
  
- get_team_performance():
  * Récupère les stats de tous les utilisateurs
  * Tri par success_rate
  * Retourne { users: [{ user, stats }] }
```

#### `project_controller.py`
**Description:** Contrôleur de gestion des projets.
**Prompt de création:**
```
Créer un contrôleur project_controller avec:
- get_projects(page, limit):
  * Récupère les projets avec pagination
  * Retourne { projects, total, page, pages }
  
- create_project(data, user_id):
  * Crée le projet
  * Ajoute automatiquement le créateur comme Owner dans project_members
  * Retourne { project }
  
- get_project(project_id):
  * Récupère le projet avec ses sprints, membres et statistiques
  * Retourne { project, sprints, members, stats }
  
- update_project(project_id, data, user_id):
  * Vérifie que l'utilisateur est Owner
  * Met à jour le projet
  * Retourne { project }
  
- delete_project(project_id, user_id):
  * Vérifie que l'utilisateur est Owner
  * Supprime le projet (cascade sur sprints et tâches)
  * Retourne { message }
  
- add_member(project_id, user_id, role):
  * Ajoute un membre au projet
  * Retourne { member }
  
- remove_member(project_id, member_id):
  * Retire un membre du projet
  * Retourne { message }
```

#### `sprint_controller.py`
**Description:** Contrôleur de gestion des sprints.
**Prompt de création:**
```
Créer un contrôleur sprint_controller avec:
- get_sprints(project_id):
  * Récupère les sprints d'un projet
  * Tri par date (plus récents en premier)
  * Retourne { sprints }
  
- create_sprint(data):
  * Valide que les dates ne chevauchent pas d'autres sprints
  * Valide que la durée est 7-14 jours
  * Crée le sprint
  * Retourne { sprint }
  
- get_sprint(sprint_id):
  * Récupère le sprint avec ses tâches et stats
  * Retourne { sprint, tasks, stats }
  
- update_sprint(sprint_id, data):
  * Met à jour le sprint
  * Retourne { sprint }
  
- delete_sprint(sprint_id):
  * Supprime le sprint
  * Retourne { message }
  
- get_sprint_stats(sprint_id):
  * Calcule: total_tasks, completed, late, avg_complexity
  * Retourne { stats }
```

#### `task_controller.py`
**Description:** Contrôleur de gestion des tâches.
**Prompt de création:**
```
Créer un contrôleur task_controller avec:
- get_tasks(filters):
  * Applique les filtres (status, type, project_id, assigned_to, etc.)
  * Supporte la pagination
  * Retourne { tasks, total }
  
- create_task(data):
  * Crée la tâche
  * Appelle ml_service.predict_task_risk() automatiquement
  * Sauvegarde la prédiction dans ml_predictions
  * Enregistre la création dans task_history
  * Retourne { task, ai_prediction }
  
- get_task(task_id):
  * Récupère la tâche avec commentaires et historique
  * Inclut la dernière prédiction ML
  * Retourne { task, comments, history, ai_prediction }
  
- update_task(task_id, data):
  * Met à jour la tâche
  * Re-calcule la prédiction si champs importants changés
  * Enregistre dans task_history
  * Retourne { task }
  
- delete_task(task_id):
  * Supprime la tâche
  * Retourne { message }
  
- change_status(task_id, new_status):
  * Change uniquement le statut
  * Enregistre dans task_history
  * Retourne { task }
  
- add_comment(task_id, user_id, comment_text):
  * Ajoute un commentaire
  * Retourne { comment }
```

#### `ml_controller.py`
**Description:** Contrôleur de prédictions ML.
**Prompt de création:**
```
Créer un contrôleur ml_controller avec:
- predict_task_risk(task_data):
  * Prépare les features à partir de task_data
  * Appelle ml_service.predict()
  * Retourne { risk_score, delay_probability, confidence }
  
- recommend_assignee(task_data):
  * Pour chaque utilisateur ayant la compétence requise:
    - Calcule le score de correspondance
    - Prédit la probabilité de succès
  * Retourne l'utilisateur avec le meilleur score
  * Retourne { recommended_user_id, confidence, reasons }
  
- get_model_info():
  * Charge les métadonnées du modèle
  * Retourne { model_version, accuracy, last_trained, features_used }
```

---

### 📁 backend/app/models/

#### `user.py`
**Description:** Modèle SQLAlchemy pour les utilisateurs.
**Prompt de création:**
```
Créer un modèle User avec:
- Colonnes:
  * user_id (Integer, primary_key, autoincrement)
  * full_name (String(255), nullable=False)
  * email (String(255), unique, nullable=False)
  * phone_number (String(20), nullable=False)
  * password_hash (String(255), nullable=False)
  * primary_skill (String(50), nullable=False)
  * primary_skill_mastery_score (Float, nullable=False)
  * primary_skill_experience_months (Integer, nullable=False)
  * secondary_skill (String(50), nullable=True)
  * secondary_skill_mastery_score (Float, nullable=True)
  * secondary_skill_experience_months (Integer, nullable=True)
  * weekly_sprint_available_hours (Integer, nullable=False)
  * work_commitment_score (Float, nullable=False)
  * role (Enum('admin', 'member'), default='member')
  * is_active (Boolean, default=True)
  * created_at (DateTime, default=datetime.utcnow)
  * updated_at (DateTime, onupdate=datetime.utcnow)
  
- Relations:
  * tasks = relationship('Task', backref='assigned_user')
  * project_memberships = relationship('ProjectMember')
  
- Méthodes:
  * to_dict(): Retourne un dict (sans password_hash)
  * set_password(password): Hash le mot de passe avec bcrypt
  * check_password(password): Vérifie le mot de passe
```

#### `project.py`
**Description:** Modèle SQLAlchemy pour les projets.
**Prompt de création:**
```
Créer un modèle Project avec:
- Colonnes:
  * project_id (Integer, primary_key, autoincrement)
  * project_name (String(255), nullable=False)
  * project_start_date (Date, nullable=False)
  * client_deadline (Date, nullable=False)
  * actual_project_end_date (Date, nullable=True)
  * created_at (DateTime, default=datetime.utcnow)
  * updated_at (DateTime, onupdate=datetime.utcnow)
  
- Relations:
  * sprints = relationship('Sprint', backref='project', cascade='all, delete')
  * members = relationship('ProjectMember', backref='project', cascade='all, delete')
  
- Méthodes:
  * to_dict(): Retourne un dict
  * get_stats(): Retourne { total_tasks, completed, late, in_progress }
```

#### `sprint.py`
**Description:** Modèle SQLAlchemy pour les sprints.
**Prompt de création:**
```
Créer un modèle Sprint avec:
- Colonnes:
  * sprint_id (Integer, primary_key, autoincrement)
  * sprint_name (String(100), nullable=False)
  * sprint_start_date (Date, nullable=False)
  * sprint_end_date (Date, nullable=False)
  * project_id (Integer, ForeignKey('projects.project_id'), nullable=False)
  * created_at (DateTime, default=datetime.utcnow)
  * updated_at (DateTime, onupdate=datetime.utcnow)
  
- Relations:
  * tasks = relationship('Task', backref='sprint')
  
- Méthodes:
  * to_dict(): Retourne un dict
  * get_duration_days(): Retourne le nombre de jours du sprint
  * is_active(): Vérifie si le sprint est en cours
```

#### `task.py`
**Description:** Modèle SQLAlchemy pour les tâches.
**Prompt de création:**
```
Créer un modèle Task avec:
- Colonnes:
  * task_id (Integer, primary_key, autoincrement)
  * user_id (Integer, ForeignKey('users.user_id'), nullable=False)
  * project_id (Integer, ForeignKey('projects.project_id'), nullable=False)
  * sprint_id (Integer, ForeignKey('sprints.sprint_id'), nullable=False)
  * task_name (String(255), nullable=False)
  * task_description (Text, nullable=True)
  * required_experience_level (Integer, nullable=False)
  * task_type (Enum(...), nullable=False)
  * task_complexity (Integer, nullable=False)
  * estimated_time_hours (Float, nullable=False)
  * actual_time_hours (Float, nullable=True)
  * task_priority (Integer, nullable=False)
  * start_date (Date, nullable=False)
  * end_date (Date, nullable=True)
  * task_stage (Enum(...), default='Backlog')
  * task_status (Enum(...), default='InProgress')
  * ai_risk_score (Float, nullable=True)
  * ai_recommended_assignee (Integer, ForeignKey('users.user_id'), nullable=True)
  * created_at (DateTime, default=datetime.utcnow)
  * updated_at (DateTime, onupdate=datetime.utcnow)
  
- Relations:
  * comments = relationship('TaskComment', backref='task', cascade='all, delete')
  * history = relationship('TaskHistory', backref='task', cascade='all, delete')
  * predictions = relationship('MLPrediction', backref='task')
  
- Méthodes:
  * to_dict(): Retourne un dict
  * is_late(): Vérifie si la tâche est en retard
```

#### `project_member.py`
**Description:** Modèle SQLAlchemy pour les membres de projet.
**Prompt de création:**
```
Créer un modèle ProjectMember avec:
- Colonnes:
  * project_member_id (Integer, primary_key, autoincrement)
  * project_id (Integer, ForeignKey('projects.project_id'), nullable=False)
  * user_id (Integer, ForeignKey('users.user_id'), nullable=False)
  * role_in_project (Enum(...), default='Developer')
  * joined_at (DateTime, default=datetime.utcnow)
  
- Contrainte:
  * UniqueConstraint('project_id', 'user_id')
  
- Méthodes:
  * to_dict(): Retourne un dict
```

#### `task_comment.py`
**Description:** Modèle SQLAlchemy pour les commentaires.
**Prompt de création:**
```
Créer un modèle TaskComment avec:
- Colonnes:
  * comment_id (Integer, primary_key, autoincrement)
  * task_id (Integer, ForeignKey('tasks.task_id'), nullable=False)
  * user_id (Integer, ForeignKey('users.user_id'), nullable=False)
  * comment_text (Text, nullable=False)
  * created_at (DateTime, default=datetime.utcnow)
  * updated_at (DateTime, onupdate=datetime.utcnow)
  
- Relations:
  * author = relationship('User')
  
- Méthodes:
  * to_dict(): Retourne un dict avec l'auteur
```

#### `task_history.py`
**Description:** Modèle SQLAlchemy pour l'historique.
**Prompt de création:**
```
Créer un modèle TaskHistory avec:
- Colonnes:
  * history_id (Integer, primary_key, autoincrement)
  * task_id (Integer, ForeignKey('tasks.task_id'), nullable=False)
  * user_id (Integer, ForeignKey('users.user_id'), nullable=False)
  * action_type (Enum(...), nullable=False)
  * old_value (Text, nullable=True)
  * new_value (Text, nullable=True)
  * changed_field (String(50), nullable=True)
  * created_at (DateTime, default=datetime.utcnow)
  
- Relations:
  * actor = relationship('User')
  
- Méthodes:
  * to_dict(): Retourne un dict
```

#### `ml_prediction.py`
**Description:** Modèle SQLAlchemy pour les prédictions ML.
**Prompt de création:**
```
Créer un modèle MLPrediction avec:
- Colonnes:
  * prediction_id (Integer, primary_key, autoincrement)
  * task_id (Integer, ForeignKey('tasks.task_id'), nullable=False)
  * predicted_risk_score (Float, nullable=False)
  * prediction_confidence (Float, nullable=False)
  * predicted_delay_probability (Float, nullable=False)
  * recommended_assignee_id (Integer, ForeignKey('users.user_id'), nullable=True)
  * model_version (String(50), nullable=False)
  * features_used (JSON, nullable=True)
  * actual_outcome (Enum('OnTime', 'Late', 'Unknown'), default='Unknown')
  * created_at (DateTime, default=datetime.utcnow)
  
- Méthodes:
  * to_dict(): Retourne un dict
```

---

### 📁 backend/app/middleware/

#### `auth_middleware.py`
**Description:** Middleware d'authentification JWT.
**Prompt de création:**
```
Créer un décorateur @token_required qui:
- Récupère le token depuis le header Authorization
- Vérifie que le token est présent
- Décode le token avec jwt.decode()
- Vérifie que le token n'est pas expiré
- Récupère l'utilisateur depuis la BD
- Passe l'utilisateur à la fonction décorée (current_user)
- Gère les erreurs: token manquant, invalide, expiré

Créer un décorateur @admin_required qui:
- Applique @token_required
- Vérifie que current_user.role == 'admin'
- Retourne 403 si non admin
```

#### `error_handler.py`
**Description:** Gestionnaire d'erreurs global.
**Prompt de création:**
```
Créer des handlers d'erreurs Flask:
- @app.errorhandler(400): Bad Request
  → Retourne { error: "Bad Request", message: ... }
  
- @app.errorhandler(401): Unauthorized
  → Retourne { error: "Unauthorized", message: "Authentication required" }
  
- @app.errorhandler(403): Forbidden
  → Retourne { error: "Forbidden", message: "Insufficient permissions" }
  
- @app.errorhandler(404): Not Found
  → Retourne { error: "Not Found", message: "Resource not found" }
  
- @app.errorhandler(500): Internal Server Error
  → Log l'erreur
  → Retourne { error: "Internal Server Error", message: "Something went wrong" }

- Exception personnalisées:
  * ValidationError
  * DatabaseError
  * MLPredictionError
```

#### `cors_middleware.py`
**Description:** Configuration CORS.
**Prompt de création:**
```
Créer la configuration CORS avec Flask-CORS:
- Origins autorisées:
  * http://localhost:3000 (React dev)
  * http://localhost:5000 (Flask dev)
  * Production URL (depuis .env)
- Méthodes autorisées: GET, POST, PUT, PATCH, DELETE
- Headers autorisés: Content-Type, Authorization
- Support des credentials (cookies)
```

#### `rate_limiter.py`
**Description:** Limitation du taux de requêtes.
**Prompt de création:**
```
Créer un rate limiter avec Flask-Limiter:
- Limite globale: 100 requêtes par minute
- Limite pour /api/auth/login: 5 requêtes par minute
- Limite pour /api/auth/register: 3 requêtes par minute
- Limite pour /api/ml/*: 20 requêtes par minute
- Utilise l'IP comme identifiant
- Retourne 429 Too Many Requests en cas de dépassement
```

---

### 📁 backend/app/services/

#### `auth_service.py`
**Description:** Service d'authentification.
**Prompt de création:**
```
Créer un service auth_service avec:
- generate_token(user_id, role):
  * Crée un JWT avec payload: { user_id, role, exp }
  * Expiration: 24 heures
  * Signe avec SECRET_KEY depuis .env
  * Retourne le token
  
- decode_token(token):
  * Décode le token
  * Vérifie la signature et l'expiration
  * Retourne le payload
  
- hash_password(password):
  * Hash avec bcrypt.hashpw()
  * Retourne le hash
  
- verify_password(password, password_hash):
  * Vérifie avec bcrypt.checkpw()
  * Retourne True/False
```

#### `email_service.py`
**Description:** Service d'envoi d'emails.
**Prompt de création:**
```
Créer un service email_service avec:
- send_welcome_email(user_email, user_name):
  * Envoie un email de bienvenue
  * Utilise SMTP (Gmail, SendGrid, etc.)
  
- send_task_assigned_email(user_email, task_name, project_name):
  * Notifie l'assignation d'une tâche
  
- send_project_invitation_email(user_email, project_name, invited_by):
  * Notifie l'invitation à un projet
  
- send_task_due_soon_email(user_email, task_name, days_remaining):
  * Rappel de deadline proche
```

#### `notification_service.py`
**Description:** Service de notifications en temps réel.
**Prompt de création:**
```
Créer un service notification_service avec:
- send_notification(user_id, notification_type, message, data):
  * Envoie une notification via WebSockets
  * Types: task_assigned, task_completed, comment_added, etc.
  
- broadcast_to_project(project_id, notification_type, message, data):
  * Envoie une notification à tous les membres d'un projet
  
- get_user_notifications(user_id, limit=10):
  * Récupère les notifications récentes d'un utilisateur
```

#### `ml_service.py`
**Description:** Service de prédictions ML.
**Prompt de création:**
```
Créer un service ml_service avec:
- load_model():
  * Charge le modèle depuis /ml_model/smartcollab_model.pkl
  * Charge le scaler et les encodeurs
  * Cache en mémoire pour performances
  
- prepare_features(task_data, user_data):
  * Extrait les features depuis task_data et user_data
  * Applique les transformations (encoding, scaling)
  * Retourne un array de features
  
- predict_task_risk(task_data):
  * Charge le modèle
  * Prépare les features
  * Fait la prédiction
  * Retourne { risk_score, delay_probability, confidence }
  
- recommend_assignee(task_data, project_id):
  * Récupère tous les membres du projet
  * Pour chaque membre:
    - Calcule le score de correspondance
    - Prédit la probabilité de succès
  * Retourne l'assigné recommandé avec le meilleur score
```

---

### 📁 backend/app/utils/

#### `validators.py`
**Description:** Fonctions de validation.
**Prompt de création:**
```
Créer un fichier validators.py avec:
- validate_email(email):
  * Vérifie le format avec regex
  * Retourne True/False
  
- validate_phone(phone):
  * Vérifie le format +237XXXXXXXXX
  * Retourne True/False
  
- validate_sprint_duration(start_date, end_date):
  * Vérifie que la durée est 7-14 jours
  * Retourne True/False
  
- validate_sprint_overlap(project_id, start_date, end_date, sprint_id=None):
  * Vérifie qu'il n'y a pas de chevauchement avec d'autres sprints
  * Retourne True/False
  
- validate_task_dates(start_date, end_date, sprint_id):
  * Vérifie que les dates sont dans la période du sprint
  * Retourne True/False
```

#### `decorators.py`
**Description:** Décorateurs personnalisés.
**Prompt de création:**
```
Créer des décorateurs:
- @validate_request(schema):
  * Valide les données de la requête avec un schéma Marshmallow
  * Retourne 400 si validation échoue
  
- @project_member_required(role=None):
  * Vérifie que l'utilisateur est membre du projet
  * Optionnellement vérifie le rôle (Owner, Scrum Master, etc.)
  * Retourne 403 si non autorisé
  
- @log_action(action_type):
  * Enregistre l'action dans task_history ou un log
```

#### `helpers.py`
**Description:** Fonctions utilitaires.
**Prompt de création:**
```
Créer un fichier helpers.py avec:
- calculate_success_rate(completed, late):
  * Calcule le taux de succès: completed / (completed + late)
  * Retourne un pourcentage
  
- calculate_days_between(start_date, end_date):
  * Calcule le nombre de jours
  * Retourne un entier
  
- format_datetime(dt):
  * Formate une datetime en ISO 8601
  * Retourne une string
  
- parse_filters(request_args):
  * Parse les query parameters pour les filtres
  * Retourne un dict de filtres
```

#### `constants.py`
**Description:** Constantes backend.
**Prompt de création:**
```
Créer un fichier constants.py avec:
- TASK_TYPES: Liste des types de tâches
- TASK_STATUSES: Liste des statuts
- TASK_STAGES: Liste des étapes
- USER_ROLES: Liste des rôles utilisateur
- PROJECT_ROLES: Liste des rôles dans un projet
- ML_MODEL_VERSION: Version du modèle ML
```

---

### 📁 backend/app/schemas/

#### `user_schema.py`
**Description:** Schéma de validation pour les utilisateurs.
**Prompt de création:**
```
Créer des schémas Marshmallow:
- UserRegistrationSchema:
  * full_name (required, min=3, max=255)
  * email (required, email format)
  * phone_number (required, phone format)
  * password (required, min=8)
  
- UserLoginSchema:
  * email (required, email format)
  * password (required)
  
- UserUpdateSchema:
  * full_name (optional, min=3, max=255)
  * email (optional, email format)
  * phone_number (optional, phone format)
  * primary_skill (optional)
  * etc.
```

#### `project_schema.py`
**Description:** Schéma de validation pour les projets.
**Prompt de création:**
```
Créer des schémas Marshmallow:
- ProjectCreateSchema:
  * project_name (required, min=3, max=255)
  * project_start_date (required, date format)
  * client_deadline (required, date format, must be future)
  
- ProjectUpdateSchema:
  * Tous les champs optionnels
```

#### `sprint_schema.py`
**Description:** Schéma de validation pour les sprints.
**Prompt de création:**
```
Créer des schémas Marshmallow:
- SprintCreateSchema:
  * sprint_name (required, max=100)
  * sprint_start_date (required, date format)
  * sprint_end_date (required, date format)
  * project_id (required, integer)
  * Validation personnalisée: durée 7-14 jours
```

#### `task_schema.py`
**Description:** Schéma de validation pour les tâches.
**Prompt de création:**
```
Créer des schémas Marshmallow:
- TaskCreateSchema:
  * task_name (required, min=3, max=255)
  * task_type (required, must be in TASK_TYPES)
  * task_complexity (required, integer, 1-7)
  * required_experience_level (required, integer, 1-10)
  * task_priority (required, integer, 1-5)
  * estimated_time_hours (required, float, > 0)
  * user_id (required, integer)
  * project_id (required, integer)
  * sprint_id (required, integer)
  * start_date (required, date format)
  
- TaskUpdateSchema:
  * Tous les champs optionnels
```

---

### 📁 backend/app/ (racine)

#### `__init__.py`
**Description:** Factory de l'application Flask.
**Prompt de création:**
```
Créer un fichier __init__.py avec:
- create_app(config_name='development'):
  * Crée l'instance Flask
  * Charge la configuration depuis config/
  * Initialise les extensions (db, jwt, cors, etc.)
  * Enregistre les blueprints (routes)
  * Configure les error handlers
  * Retourne l'app

Exemple:
def create_app(config_name='development'):
    app = Flask(__name__)
    app.config.from_object(config[config_name])
    
    db.init_app(app)
    jwt.init_app(app)
    cors.init_app(app)
    
    from app.routes import auth_bp, user_bp, project_bp, task_bp, sprint_bp, ml_bp
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(user_bp, url_prefix='/api/users')
    app.register_blueprint(project_bp, url_prefix='/api/projects')
    app.register_blueprint(task_bp, url_prefix='/api/tasks')
    app.register_blueprint(sprint_bp, url_prefix='/api/sprints')
    app.register_blueprint(ml_bp, url_prefix='/api/ml')
    
    return app
```

#### `extensions.py`
**Description:** Initialisation des extensions Flask.
**Prompt de création:**
```
Créer un fichier extensions.py avec:
- db = SQLAlchemy()
- jwt = JWTManager()
- cors = CORS()
- migrate = Migrate()
- limiter = Limiter()
- bcrypt = Bcrypt()

Ces instances seront importées et initialisées dans create_app()
```

---

### 📁 backend/config/

#### `development.py`
**Description:** Configuration de développement.
**Prompt de création:**
```
Créer une classe DevelopmentConfig:
- DEBUG = True
- TESTING = False
- SQLALCHEMY_DATABASE_URI = 'mysql://root:@localhost/smartcollab'
- SQLALCHEMY_TRACK_MODIFICATIONS = False
- SECRET_KEY = os.getenv('SECRET_KEY', 'dev-secret-key')
- JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'jwt-dev-secret')
- JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=24)
```

#### `production.py`
**Description:** Configuration de production.
**Prompt de création:**
```
Créer une classe ProductionConfig:
- DEBUG = False
- TESTING = False
- SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL')
- SECRET_KEY = os.getenv('SECRET_KEY')
- JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY')
- JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=12)
- Plus de sécurité: HTTPS, CSRF, etc.
```

#### `testing.py`
**Description:** Configuration de test.
**Prompt de création:**
```
Créer une classe TestingConfig:
- TESTING = True
- SQLALCHEMY_DATABASE_URI = 'mysql://root:@localhost/smartcollab_test'
- WTF_CSRF_ENABLED = False
```

---

### 📁 backend/ (racine)

#### `requirements.txt`
**Description:** Dépendances Python.
**Prompt de création:**
```
Créer un fichier requirements.txt avec:
Flask==2.3.0
Flask-SQLAlchemy==3.0.0
Flask-JWT-Extended==4.4.4
Flask-CORS==3.0.10
Flask-Migrate==4.0.4
Flask-Bcrypt==1.0.1
Flask-Limiter==3.3.0
marshmallow==3.19.0
PyMySQL==1.0.3
python-dotenv==1.0.0
scikit-learn==1.2.2
joblib==1.2.0
pandas==2.0.0
numpy==1.24.0
gunicorn==20.1.0
```

#### `run.py`
**Description:** Point d'entrée de l'application.
**Prompt de création:**
```
Créer un fichier run.py avec:
from app import create_app
from app.extensions import db

app = create_app(os.getenv('FLASK_ENV', 'development'))

@app.before_first_request
def create_tables():
    db.create_all()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
```

#### `.env`
**Description:** Variables d'environnement.
**Prompt de création:**
```
Créer un fichier .env avec:
FLASK_ENV=development
SECRET_KEY=your-secret-key-here
JWT_SECRET_KEY=your-jwt-secret-key-here
DATABASE_URL=mysql://root:@localhost/smartcollab
CORS_ALLOWED_ORIGINS=http://localhost:3000
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

---

## 📝 NOTES IMPORTANTES

### Ordre de création recommandé:

1. **Backend d'abord:**
   - Créer la base de données (SQL)
   - Créer les modèles SQLAlchemy
   - Créer les controllers et services
   - Créer les routes
   - Tester avec Postman

2. **ML ensuite:**
   - Entraîner le modèle
   - Intégrer ml_service dans le backend
   - Tester les prédictions

3. **Frontend enfin:**
   - Créer les services API
   - Créer les composants de base (Navbar, etc.)
   - Créer les pages principales
   - Intégrer avec le backend

### Bon courage! 🚀
