# 🔍 Guide de Dépannage - APIs SmartCollabs

## Problem #1: "Accès non autorisé" sur GET /api/projects/{project_id}/members

### ✅ Cause Corrigée
La vérification d'accès trop stricte a été supprimée. Maintenant, tous les utilisateurs authentifiés peuvent voir les membres d'un projet.

### Test Rapide
```bash
# Après login, copier le token et tester:
curl -H "Authorization: Bearer {token}" \
  http://localhost:5000/api/projects/1/members
```

### Réponse Attendue (200)
```json
{
  "members": [
    {
      "user_id": 1,
      "full_name": "Test User",
      "email": "test@test.com",
      "role": "Owner",
      "primary_skill": "Python",
      "joined_at": "2026-02-22T..."
    }
  ],
  "total": 1
}
```

---

## Problem #2: Route "/api/sprints/project/{project_id}" vs "/api/projects/{project_id}/sprints"

### ✅ Solution Apportée
- L'ancienne route `/api/sprints/project/{id}` fonctionne toujours (compatibilité)
- La nouvelle route `/api/projects/{id}/sprints` a été ajoutée (guide API)
- Les deux retournent la même chose

### Utilisation
```bash
# Les deux fonctionnent:
GET /api/sprints/project/1
GET /api/projects/1/sprints
```

---

## Problem #3: Erreur "Champ obligatoire manquant" en créant une tâche

### ✅ Vérification des Champs Requis
Assurez-vous que TOUS les champs sont présents dans POST /api/tasks:

```json
{
  "task_name": "string",
  "task_type": "Feature|Bug|Research|etc",
  "task_complexity": number,
  "required_experience_level": number,
  "task_priority": 1-5,
  "estimated_time_hours": number,
  "user_id": number,
  "project_id": number,
  "sprint_id": number,
  "start_date": "YYYY-MM-DD"
}
```

### ❌ Erreur Si Vous Voyez
```json
{
  "error": "Champ obligatoire manquant: task_complexity"
}
```

---

## Problem #4: "Token invalide" ou "Token manquant"

### ✅ Solution
Assurez-vous que le header Authorization est présent:

```bash
# ✅ BON
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

# ❌ MAUVAIS (oubli de "Bearer ")
Authorization: eyJhbGciOiJIUzI1NiIs...

# ❌ MAUVAIS (oubli du header)
```

### Pour Postman
1. Aller dans l'onglet "Authorization"
2. Sélectionner "Bearer Token"
3. Coller le token reçu du login dans le champ "Token"

---

## Problem #5: Erreur "Utilisateur non trouvé" après login

### ✅ Vérification
1. Le user a-t-il bien été créé avec POST /api/auth/register?
2. Les emails correspondent-ils exactement (sensible à la casse)?
3. Le mot de passe est correct?

### Test Complet
```bash
# Étape 1: Register
POST /api/auth/register
{
  "full_name": "John Doe",
  "email": "john@example.com",
  "phone_number": "+237690000000",
  "password": "Password123",
  "primary_skill": "Python",
  "primary_skill_mastery_score": 8,
  "primary_skill_experience_months": 24,
  "weekly_sprint_available_hours": 35,
  "work_commitment_score": 8
}

# Étape 2: Login
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "Password123"
}
```

---

## Problem #6: Routes Manquantes ou 404 Not Found

### ✅ Routes Actualisées

#### GET Endpoints
- ✅ GET /api/sprints
- ✅ GET /api/sprints/{id}
- ✅ GET /api/sprints/{id}/tasks
- ✅ GET /api/tasks
- ✅ GET /api/tasks/{id}
- ✅ GET /api/tasks/{id}/comments
- ✅ GET /api/projects/{id}/sprints
- ✅ GET /api/projects/{id}/tasks
- ✅ GET /api/users/{id}/tasks
- ✅ GET /api/ml/predictions/{id}

#### POST Endpoints
- ✅ POST /api/tasks/{id}/comments
- ✅ POST /api/ml/predict (au lieu de /predict-risk)

#### PATCH Endpoints
- ✅ PATCH /api/tasks/{id}/status

#### DELETE Endpoints
- ✅ DELETE /api/sprints/{id}
- ✅ DELETE /api/tasks/{id}

---

## Problem #7: Migrations Nécessaires

### ✅ Si Erreur de Colonne "risk_score"
Le modèle MLPrediction a changé. Vous pouvez:

**Option 1: Réinitialiser la base de données** (développement)
```bash
cd backend
rm app.db  # Supprimer la base
python
>>> from app import create_app, db
>>> app = create_app('development')
>>> db.create_all()
```

**Option 2: Migration Flask-Migrate**
```bash
cd backend
flask db migrate -m "Update MLPrediction model"
flask db upgrade
```

---

## Problem #8: Commentaires de Tâches Pas de Réponse

### ✅ Assurez-vous Que
1. La tâche existe: `GET /api/tasks/1` retourne 200
2. Vous êtes membre du projet de la tâche
3. Le commentaire a un contenu: `comment_text` n'est pas vide

### Test
```bash
POST /api/tasks/1/comments
{
  "comment_text": "Mon commentaire"
}

# Puis récupérer:
GET /api/tasks/1/comments
```

---

## Problem #9: ML Predictions Pas de Données

### ✅ Vérification
1. Avez-vous créé une tâche?
2. Une prédiction a-t-elle été faite lors de la création?
3. Vérifiez que la colonne `risk_score` existe

### Solution Rapide
```bash
# POST une prédiction manuellement
POST /api/ml/predict
{
  "task_complexity": 5,
  "required_experience_level": 3,
  "task_priority": 3,
  "estimated_time_hours": 8,
  "user_experience_on_this_skill": 12,
  "user_skill_mastery": 8,
  "user_workload": 35
}

# Puis lire les prédictions de la tâche
GET /api/ml/predictions/1
```

---

## 🆘 Besoin d'Aide?

### Checklist Finale
- [ ] Backend lancé sur http://localhost:5000
- [ ] Base de données initialisée
- [ ] POST /api/auth/register fonctionnne
- [ ] POST /api/auth/login retourne un token
- [ ] GET /api/projects avec le token retourne 200
- [ ] GET /api/projects/1/members retourne une liste (ou [])
- [ ] Tous les endpoints dans la collection Postman testés

### Commandes Utiles
```bash
# Vérifier ports
netstat -ano | findstr :5000  # Windows
lsof -i :5000                  # Mac/Linux

# Redémarrer le serveur
python run.py

# Vérifier la base de données
sqlite3 app.db ".tables"

# Logs Flask complets
FLASK_ENV=development FLASK_DEBUG=1 python run.py
```

---

## 📌 Remember
- Tous les endpoints nécessitent `Authorization: Bearer {token}`
- L'utilisateur doit être **membre du projet** pour accéder aux tâches/sprints
- Un utilisateur est automatiquement ajouté comme **Owner** quand il crée un projet
- Les commentaires nécessitent que la tâche existe et que vous soyez membre du projet
