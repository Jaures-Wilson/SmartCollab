# 📡 GUIDE COMPLET DES ENDPOINTS API
## Tous les endpoints + Tests Postman + Fonctionnement Frontend

---

# PARTIE 1: TOUS LES ENDPOINTS API

## 🔐 AUTHENTIFICATION (6 endpoints)

### 1. POST /api/auth/register
**Description:** Créer un nouveau compte utilisateur

**URL:** `http://localhost:5000/api/auth/register`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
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
```

**Réponse 201 (Succès):**
```json
{
  "message": "User registered successfully",
  "user": {
    "user_id": 1,
    "full_name": "John Doe",
    "email": "john@example.com",
    "role": "developer"
  }
}
```

**Réponse 400 (Erreur):**
```json
{
  "error": "Email already exists"
}
```

---

### 2. POST /api/auth/login
**Description:** Se connecter et obtenir un token JWT

**URL:** `http://localhost:5000/api/auth/login`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

**Réponse 200 (Succès):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "user_id": 1,
    "full_name": "John Doe",
    "email": "john@example.com",
    "role": "developer"
  }
}
```

**⚠️ IMPORTANT:** Copier le `access_token` pour l'utiliser dans les autres requêtes!

---

### 3. POST /api/auth/logout
**Description:** Se déconnecter (optionnel côté serveur)

**URL:** `http://localhost:5000/api/auth/logout`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "message": "Logged out successfully"
}
```

---

### 4. GET /api/auth/me
**Description:** Obtenir les informations de l'utilisateur connecté

**URL:** `http://localhost:5000/api/auth/me`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "user_id": 1,
  "full_name": "John Doe",
  "email": "john@example.com",
  "phone_number": "+237690000000",
  "role": "developer",
  "primary_skill": "Python",
  "primary_skill_mastery_score": 8,
  "is_active": true,
  "created_at": "2024-02-20T10:30:00"
}
```

---

## 👤 UTILISATEURS (5 endpoints)

### 5. GET /api/users
**Description:** Obtenir la liste de tous les utilisateurs

**URL:** `http://localhost:5000/api/users`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "users": [
    {
      "user_id": 1,
      "full_name": "John Doe",
      "email": "john@example.com",
      "role": "developer",
      "primary_skill": "Python",
      "is_active": true
    },
    {
      "user_id": 2,
      "full_name": "Jane Smith",
      "email": "jane@example.com",
      "role": "developer",
      "primary_skill": "React",
      "is_active": true
    }
  ]
}
```

---

### 6. GET /api/users/{user_id}
**Description:** Obtenir les détails d'un utilisateur spécifique

**URL:** `http://localhost:5000/api/users/1`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "user_id": 1,
  "full_name": "John Doe",
  "email": "john@example.com",
  "phone_number": "+237690000000",
  "role": "developer",
  "primary_skill": "Python",
  "primary_skill_mastery_score": 8,
  "primary_skill_experience_months": 24,
  "weekly_sprint_available_hours": 35,
  "work_commitment_score": 8,
  "is_active": true,
  "created_at": "2024-02-20T10:30:00"
}
```

---

### 7. PUT /api/users/{user_id}
**Description:** Mettre à jour le profil d'un utilisateur

**URL:** `http://localhost:5000/api/users/52`

**Headers:**
```
Authorization: Bearer {votre_token}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "full_name": "John Doe Updated",
  "phone_number": "+237690000001",
  "primary_skill": "React",
  "primary_skill_mastery_score": 9,
  "weekly_sprint_available_hours": 40
}
```

**Réponse 200:**
```json
{
  "message": "User updated successfully",
  "user": {
    "user_id": 1,
    "full_name": "John Doe Updated",
    "email": "john@example.com",
    "primary_skill": "React"
  }
}
```

---

### 8. DELETE /api/users/{user_id}
**Description:** Désactiver un utilisateur (soft delete)

**URL:** `http://localhost:5000/api/users/1`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "message": "User deactivated successfully"
}
```

---

### 8b. POST /api/users/{user_id}/reactivate
**Description:** Réactiver un utilisateur précédemment désactivé (soft undelete). Accessible par l'utilisateur lui-même (si connecté) ou par un administrateur.

**URL:** `http://localhost:5000/api/users/1/reactivate`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Body:** Aucune donnée requise

**Réponse 200:**
```json
{
  "message": "Utilisateur réactivé avec succès",
  "user": {
    "user_id": 1,
    "full_name": "John Doe",
    "email": "john@example.com",
    "is_active": true,
    "role": "member",
    "created_at": "2024-02-01T10:00:00",
    "updated_at": "2024-02-10T12:00:00"
  }
}
```


### 9. GET /api/users/current
**Description:** Obtenir l'utilisateur actuellement connecté (alias de /api/auth/me)

**URL:** `http://localhost:5000/api/users/current`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse:** Identique à GET /api/auth/me

---

## 📁 PROJETS (8 endpoints)

### 10. GET /api/projects
**Description:** Obtenir tous les projets

**URL:** `http://localhost:5000/api/projects`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Query Parameters (optionnel):**
- `user_id`: Filtrer par utilisateur
- `status`: Filtrer par statut (active, completed, archived)

**Réponse 200:**
```json
{
  "projects": [
    {
      "project_id": 1,
      "project_name": "E-commerce Platform",
      "project_start_date": "2024-02-01",
      "client_deadline": "2024-06-30",
      "created_by": 1,
      "created_at": "2024-02-01T10:00:00",
      "owner": {
        "user_id": 1,
        "full_name": "John Doe"
      }
    }
  ]
}
```

---

### 11. GET /api/projects/{project_id}
**Description:** Obtenir les détails d'un projet spécifique

**URL:** `http://localhost:5000/api/projects/1`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "project": {
    "project_id": 1,
    "project_name": "E-commerce Platform",
    "project_start_date": "2024-02-01",
    "client_deadline": "2024-06-30",
    "actual_project_end_date": null,
    "created_at": "2024-02-01T10:00:00",
    "updated_at": "2024-02-10T12:00:00"
  }
}
```

---

### 12. POST /api/projects
**Description:** Créer un nouveau projet

**URL:** `http://localhost:5000/api/projects`

**Headers:**
```
Authorization: Bearer {votre_token}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "project_name": "New Mobile App",
  "project_start_date": "2024-03-01",
  "client_deadline": "2024-08-31"
}
```

**Réponse 201:**
```json
{
  "message": "Project created successfully",
  "project": {
    "project_id": 2,
    "project_name": "New Mobile App",
    "project_start_date": "2024-03-01",
    "client_deadline": "2024-08-31",
    "created_by": 1
  }
}
```

---

### 13. PUT /api/projects/{project_id}
**Description:** Mettre à jour un projet

**URL:** `http://localhost:5000/api/projects/1`

**Headers:**
```
Authorization: Bearer {votre_token}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "project_name": "E-commerce Platform v2",
  "client_deadline": "2024-07-31"
}
```

**Réponse 200:**
```json
{
  "message": "Project updated successfully",
  "project": {
    "project_id": 1,
    "project_name": "E-commerce Platform v2",
    "client_deadline": "2024-07-31"
  }
}
```

---

### 14. DELETE /api/projects/{project_id}
**Description:** Supprimer un projet

**URL:** `http://localhost:5000/api/projects/1`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "message": "Project deleted successfully"
}
```

---

### 15. GET /api/projects/{project_id}/members
**Description:** Obtenir les membres d'un projet

**URL:** `http://localhost:5000/api/projects/1/members`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "members": [
    {
      "user_id": 1,
      "full_name": "John Doe",
      "email": "john@example.com",
      "role": "developer",
      "primary_skill": "Python",
      "joined_at": "2024-02-01T10:00:00"
    },
    {
      "user_id": 2,
      "full_name": "Jane Smith",
      "email": "jane@example.com",
      "role": "developer",
      "primary_skill": "React",
      "joined_at": "2024-02-05T14:00:00"
    }
  ]
}
```

---

### 16. POST /api/projects/{project_id}/members
**Description:** Ajouter un membre au projet

**URL:** `http://localhost:5000/api/projects/1/members`

**Headers:**
```
Authorization: Bearer {votre_token}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "user_id": 3
}
```

**Réponse 201:**
```json
{
  "message": "Member added successfully",
  "member": {
    "user_id": 3,
    "full_name": "Bob Johnson"
  }
}
```

---

### 17. DELETE /api/projects/{project_id}/members/{user_id}
**Description:** Retirer un membre du projet

**URL:** `http://localhost:5000/api/projects/1/members/3`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "message": "Member removed successfully"
}
```

---

## ⚡ SPRINTS (7 endpoints)

### 18. GET /api/sprints
**Description:** Obtenir tous les sprints

**URL:** `http://localhost:5000/api/sprints`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Query Parameters (optionnel):**
- `project_id`: Filtrer par projet

**Réponse 200:**
```json
{
  "sprints": [
    {
      "sprint_id": 1,
      "sprint_name": "Sprint 1",
      "sprint_start_date": "2024-02-01",
      "sprint_end_date": "2024-02-14",
      "project_id": 1,
      "project": {
        "project_id": 1,
        "project_name": "E-commerce Platform"
      }
    }
  ]
}
```

---

### 19. GET /api/sprints/{sprint_id}
**Description:** Obtenir les détails d'un sprint

**URL:** `http://localhost:5000/api/sprints/1`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "sprint": {
    "sprint_id": 1,
    "sprint_name": "Sprint 1",
    "sprint_start_date": "2024-02-01",
    "sprint_end_date": "2024-02-14",
    "project_id": 1,
    "created_at": "2024-02-01T10:00:00",
    "updated_at": "2024-02-05T09:00:00"
  }
}
```

---

### 20. POST /api/sprints
**Description:** Créer un nouveau sprint

**URL:** `http://localhost:5000/api/sprints`

**Headers:**
```
Authorization: Bearer {votre_token}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "sprint_name": "Sprint 2",
  "sprint_start_date": "2024-02-15",
  "sprint_end_date": "2024-02-28",
  "project_id": 1
}
```

**Réponse 201:**
```json
{
  "message": "Sprint created successfully",
  "sprint": {
    "sprint_id": 2,
    "sprint_name": "Sprint 2",
    "sprint_start_date": "2024-02-15",
    "sprint_end_date": "2024-02-28",
    "project_id": 1
  }
}
```

---

### 21. PUT /api/sprints/{sprint_id}
**Description:** Mettre à jour un sprint

**URL:** `http://localhost:5000/api/sprints/1`

**Headers:**
```
Authorization: Bearer {votre_token}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "sprint_name": "Sprint 1 - Updated",
  "sprint_end_date": "2024-02-16"
}
```

**Réponse 200:**
```json
{
  "message": "Sprint updated successfully",
  "sprint": {
    "sprint_id": 1,
    "sprint_name": "Sprint 1 - Updated",
    "sprint_end_date": "2024-02-16"
  }
}
```

---

### 22. DELETE /api/sprints/{sprint_id}
**Description:** Supprimer un sprint

**URL:** `http://localhost:5000/api/sprints/1`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "message": "Sprint deleted successfully"
}
```

---

### 23. GET /api/projects/{project_id}/sprints
**Description:** Obtenir tous les sprints d'un projet

**URL:** `http://localhost:5000/api/projects/1/sprints`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse:** Identique à GET /api/sprints avec filtrage automatique

---

### 24. GET /api/sprints/{sprint_id}/tasks
**Description:** Obtenir toutes les tâches d'un sprint

**URL:** `http://localhost:5000/api/sprints/1/tasks`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse:** Liste de tâches (voir section Tâches)

---

## ✓ TÂCHES (10 endpoints)

### 25. GET /api/tasks
**Description:** Obtenir toutes les tâches

**URL:** `http://localhost:5000/api/tasks`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Query Parameters (optionnel):**
- `project_id`: Filtrer par projet
- `sprint_id`: Filtrer par sprint
- `status`: Filtrer par statut (To Do, In Progress, In Review, Done, Blocked)
- `user_id`: Filtrer par utilisateur assigné

**Réponse 200:**
```json
{
  "tasks": [
    {
      "task_id": 1,
      "task_name": "User Authentication",
      "task_type": "Feature",
      "task_complexity": 5,
      "required_experience_level": 4,
      "task_priority": 5,
      "estimated_time_hours": 8.0,
      "actual_time_hours": null,
      "task_status": "Done",
      "task_stage": "Done",
      "ai_risk_score": 0.25,
      "ai_recommended_assignee": null,
      "task_description": "Implement JWT authentication",
      "start_date": "2024-02-01",
      "end_date": null,
      "user_id": 1,
      "project_id": 1,
      "sprint_id": 1,
      "created_at": "2024-02-01T10:00:00",
      "updated_at": "2024-02-10T15:30:00"
    }
  ]
}
```

---

### 26. GET /api/tasks/{task_id}
**Description:** Obtenir les détails d'une tâche

**URL:** `http://localhost:5000/api/tasks/1`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "task": {
    "task_id": 1,
    "task_name": "User Authentication",
    "task_type": "Feature",
    "task_complexity": 5,
    "required_experience_level": 4,
    "task_priority": 5,
    "estimated_time_hours": 8.0,
    "actual_time_hours": null,
    "task_status": "Done",
    "task_stage": "Done",
    "ai_risk_score": 0.25,
    "ai_recommended_assignee": null,
    "task_description": "Implement JWT authentication",
    "start_date": "2024-02-01",
    "end_date": null,
    "user_id": 1,
    "project_id": 1,
    "sprint_id": 1,
    "created_at": "2024-02-01T10:00:00",
    "updated_at": "2024-02-10T15:30:00"
  }
}
```

---

### 27. POST /api/tasks
**Description:** Créer une nouvelle tâche (avec prédiction ML automatique)

**URL:** `http://localhost:5000/api/tasks`

**Headers:**
```
Authorization: Bearer {votre_token}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "task_name": "Payment Gateway Integration",
  "task_type": "Backend",
  "task_priority": 5,
  "task_complexity": 6,
  "estimated_time_hours": 16,
  "task_description": "Integrate Stripe payment gateway",
  "required_experience_level": 5,
  "sprint_id": 2,
  "start_date": "2024-07-05",
  "project_id": 1,
  "user_id": 2
}
```

**Campos disponibles:**
- `task_name` (string, required): Nom de la tâche
- `task_type` (string, required): Type - 'Frontend', 'Backend', 'Mobile', 'QA', 'DevOps', 'DataScience', 'UXDesign', 'Testing', 'Documentation'
- `task_priority` (integer 1-5, required): Priorité
- `task_complexity` (integer 1-7, required): Complexité
- `estimated_time_hours` (number, required): Temps estimé
- `required_experience_level` (integer 1-10, required): Niveau d'expérience requis
- `task_description` (string, optional): Description
- `sprint_id` (integer, required): ID du sprint
- `start_date` (date, required): Date de début YYYY-MM-DD
- `project_id` (integer, required): ID du projet
- `user_id` (integer, required): ID de l'utilisateur assigné

**Réponse 201:**
```json
{
  "message": "Tâche créée avec succès",
  "task": {
    "task_id": 10,
    "task_name": "Payment Gateway Integration",
    "task_type": "Backend",
    "task_complexity": 6,
    "required_experience_level": 5,
    "task_priority": 5,
    "estimated_time_hours": 16.0,
    "actual_time_hours": null,
    "task_status": "InProgress",
    "task_stage": "Backlog",
    "ai_risk_score": 72.0,
    "ai_recommended_assignee": null,
    "task_description": "Integrate Stripe payment gateway",
    "start_date": "2024-07-05",
    "end_date": null,
    "sprint_id": 2,
    "project_id": 1,
    "user_id": 2,
    "created_at": "2026-02-24T08:08:51.826647",
    "updated_at": "2026-02-24T08:08:51.826658"
  },
  "prediction": {
    "predicted_is_late": true,
    "confidence_score": 0.85,
    "predicted_risk_score": 85.0
  }
}
```

---
**Description:** Mettre à jour une tâche

**URL:** `http://localhost:5000/api/tasks/1`

**Headers:**
```
Authorization: Bearer {votre_token}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "task_name": "User Authentication - Updated",
  "task_status": "Done",
  "task_priority": 4,
  "estimated_time_hours": 10
}
```

**Réponse 200:**
```json
{
  "message": "Task updated successfully",
  "task": {
    "task_id": 1,
    "task_name": "User Authentication - Updated",
    "task_status": "Done",
    "task_priority": 4,
    "estimated_time_hours": 10
  }
}
```

---

### 29. DELETE /api/tasks/{task_id}
**Description:** Supprimer une tâche

**URL:** `http://localhost:5000/api/tasks/1`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "message": "Task deleted successfully"
}
```

---

### 30. PATCH /api/tasks/{task_id}/status
**Description:** Changer uniquement le statut d'une tâche

**URL:** `http://localhost:5000/api/tasks/1/status`

**Headers:**
```
Authorization: Bearer {votre_token}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "task_status": "In Progress"
}
```

**Réponse 200:**
```json
{
  "message": "Task status updated successfully",
  "task": {
    "task_id": 1,
    "task_status": "In Progress"
  }
}
```

---

### 31. GET /api/projects/{project_id}/tasks
**Description:** Obtenir toutes les tâches d'un projet

**URL:** `http://localhost:5000/api/projects/1/tasks`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse:** Liste de tâches du projet

---

### 32. GET /api/users/{user_id}/tasks
**Description:** Obtenir toutes les tâches assignées à un utilisateur

**URL:** `http://localhost:5000/api/users/1/tasks`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse:** Liste de tâches de l'utilisateur

---

### 33. POST /api/tasks/{task_id}/comments
**Description:** Ajouter un commentaire à une tâche

**URL:** `http://localhost:5000/api/tasks/1/comments`

**Headers:**
```
Authorization: Bearer {votre_token}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "comment_text": "Cette tâche nécessite une révision du code"
}
```

**Réponse 201:**
```json
{
  "message": "Commentaire ajouté avec succès",
  "comment": {
    "comment_id": 1,
    "task_id": 1,
    "user_id": 1,
    "comment_text": "Cette tâche nécessite une révision du code",
    "created_at": "2024-02-20T16:00:00",
    "updated_at": "2024-02-20T16:00:00"
  }
}
```

---

### 34. GET /api/tasks/{task_id}/comments
**Description:** Obtenir tous les commentaires d'une tâche

**URL:** `http://localhost:5000/api/tasks/1/comments`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
  "comments": [
    {
      "comment_id": 1,
      "comment_text": "Cette tâche nécessite une révision du code",
      "task_id": 1,
      "user_id": 1,
      "user": {
        "user_id": 1,
        "full_name": "John Doe"
      },
      "created_at": "2024-02-20T16:00:00"
    }
  ]
}
```

---

## 🤖 MACHINE LEARNING (3 endpoints)

### 35. POST /api/ml/predict
**Description:** Obtenir une prédiction de risque pour une tâche

**URL:** `http://localhost:5000/api/ml/predict`

**Headers:**
```
Authorization: Bearer {votre_token}
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "task_complexity": 6,
  "developer_experience_with_task": 8,
  "task_priority": 5,
  "estimated_time_hours": 16,
  "primary_skill_mastery_score": 8,
  "weekly_sprint_available_hours": 35,
  "required_experience_level" : 9,
  "user_experience_on_this_skill": 6,
  "user_skill_mastery": 4,
  "user_workload": 3
}
```

**Réponse 200:**
```json
{
  "risk_score": 0.68,
  "risk_level": "MEDIUM",
  "features_used": {
    "task_complexity": 6,
    "developer_experience_with_task": 8,
    "task_priority": 5,
    "estimated_time_hours": 16,
    "primary_skill_mastery_score": 8,
    "weekly_sprint_available_hours": 35
  },
  "recommendations": [
    "Consider breaking down the task into smaller subtasks",
    "Ensure developer has sufficient time allocated",
    "Monitor progress closely during the sprint"
  ]
}
```
**Note:** The actual API currently returns a compact `prediction` object. Example actual response:
```json
{
  "prediction": {
    "predicted_is_late": true,
    "confidence_score": 0.6306033557688975,
    "predicted_risk_score": 63.06033557688975
  }
}
```

---

### 36. GET /api/ml/model-info
**Description:** Obtenir les informations sur le modèle ML

**URL:** `http://localhost:5000/api/ml/model-info`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
    "features": [
        "task_complexity",
        "required_experience_level",
        "task_priority",
        "estimated_time_hours",
        "user_experience_on_this_skill",
        "user_skill_mastery",
        "user_workload"
    ],
    "model_loaded": true,
    "model_version": "1.0"
}
```

---

### 37. GET /api/ml/predictions/{task_id}
**Description:** Obtenir l'historique des prédictions pour une tâche

**URL:** `http://localhost:5000/api/ml/predictions/1`

**Headers:**
```
Authorization: Bearer {votre_token}
```

**Réponse 200:**
```json
{
    "predictions": [
        {
            "actual_outcome": "Unknown",
            "created_at": "2026-02-24T09:08:59",
            "features_used": null,
            "model_version": "1.0",
            "predicted_delay_probability": 64.58,
            "predicted_risk_score": 64.58,
            "prediction_confidence": 64.58,
            "prediction_id": 5,
            "recommended_assignee_id": null,
            "task_id": 1
        }
    ],
    "total": 1
}
```

---

# RÉCAPITULATIF: 37 ENDPOINTS AU TOTAL

| Catégorie | Nombre d'endpoints |
|-----------|-------------------|
| Authentification | 4 |
| Utilisateurs | 5 |
| Projets | 8 |
| Sprints | 7 |
| Tâches | 10 |
| Machine Learning | 3 |
| **TOTAL** | **37** |

---

Voulez-vous que je continue avec la PARTIE 2 sur comment tester avec Postman (avec captures et astuces) et la PARTIE 3 sur le fonctionnement du frontend?
