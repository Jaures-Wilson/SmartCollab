# 🔧 CORRECTION ERREUR 500 - MAPPERS SQLALCHEMY

## ❌ Problème

```
"One or more mappers failed to initialize - can't proceed with initialization 
of other mappers. Triggering mapper: 'Mapper[User(users)]'. Original exception 
was: Could not determine join condition between parent/child tables on 
relationship User.tasks - there are multiple foreign key paths linking the 
tables."
```

## 🎯 Cause Root

Il y avait **2 clés étrangères** entre `User` et `Task`:
1. `Task.user_id` → `User.user_id` (l'utilisateur assigné à la tâche)
2. `Task.ai_recommended_assignee` → `User.user_id` (l'utilisateur recommandé par l'IA)

SQLAlchemy ne savait pas laquelle utiliser pour la relation `User.tasks`, créant une ambiguïté.

## ✅ Solution Appliquée

### 1. **Modèle Task** (`backend/app/models/task.py`)

Ajout de **relations explicites** avec `back_populates` :

```python
# Relations utilisateurs (explicites pour éviter l'ambiguïté)
user = db.relationship('User', foreign_keys=[user_id], back_populates='assigned_tasks')
recommended_user = db.relationship('User', foreign_keys=[ai_recommended_assignee], back_populates='recommended_for_tasks')
```

### 2. **Modèle User** (`backend/app/models/user.py`)

Utilisation de `back_populates` pour matcher les relations Task :

```python
# Relations
assigned_tasks = db.relationship('Task', foreign_keys='Task.user_id', lazy=True, back_populates='user')
recommended_for_tasks = db.relationship('Task', foreign_keys='Task.ai_recommended_assignee', lazy=True, back_populates='recommended_user')
```

## 📊 Résumé des Relations Bidirectionnelles

| Direction | Relation | Type | Cardinalité |
|-----------|----------|------|-------------|
| **Task → User** | `Task.user` | backref | N:1 |
| **User → Task** | `User.assigned_tasks` | reverse | 1:N |
| **Task → User** | `Task.recommended_user` | backref | N:1 |
| **User → Task** | `User.recommended_for_tasks` | reverse | 1:N |

## ✅ Résultats du Test

```
✅ Test 1: Vérification des imports et mapper SQLAlchemy...
✅ Tous les modèles importés avec succès (sans erreur de mapper !)

✅ Test 2: Vérification des relations User -> Task...
   ✓ assigned_tasks: True
   ✓ recommended_for_tasks: True

✅ Test 3: Vérification des relations Task -> User...
   ✓ user: True
   ✓ recommended_user: True

🎉 Les modèles SQLAlchemy sont correctement configurés!
   ERREUR MAPPER: RÉSOLUE ✅
```

## 🚀 Prochaines Étapes

1. **Redémarrer le serveur Flask** pour voir les changements
2. **Tester l'API POST /api/tasks** avec Postman
3. **Vérifier que toutes les tâches se créent sans erreur**

## 📝 Fichiers Modifiés

- ✅ `backend/app/models/task.py` - Ajout relations explicites
- ✅ `backend/app/models/user.py` - Ajout relations avec back_populates
- ✅ `backend/test_models.py` - Script de test (créé)

## ⚠️ Notes Importantes

- **`back_populates`** remplace **`backref`** pour être explicite et éviter les conflits
- **`foreign_keys`** doit être spécifié quand il y a plusieurs FK vers la même table
- Les relations sont maintenant **complètement bidirectionnelles** et fonctionnelles
