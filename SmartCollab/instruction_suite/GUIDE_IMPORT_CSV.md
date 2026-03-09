# 📦 GUIDE D'IMPORTATION DES DATASETS CSV DANS MYSQL (XAMPP)

## 📋 Pré-requis

Vous devez avoir :
- ✅ XAMPP installé et fonctionnel
- ✅ Les 4 fichiers CSV : `users.csv`, `projects.csv`, `sprints.csv`, `tasks.csv`
- ✅ La base de données `smartcollab` créée (script `database_setup.sql` exécuté)

---

## 🎯 MÉTHODE 1: IMPORT VIA phpMyAdmin (Recommandée)

### Étape 1: Démarrer XAMPP
1. Ouvrez **XAMPP Control Panel**
2. Démarrez **Apache** et **MySQL**
3. Cliquez sur **Admin** à côté de MySQL pour ouvrir phpMyAdmin

### Étape 2: Sélectionner la base de données
1. Dans phpMyAdmin, cliquez sur **`smartcollab`** dans la liste des bases de données à gauche
2. Vous verrez toutes les tables créées

### Étape 3: Importer les données dans l'ordre correct

**⚠️ ORDRE D'IMPORTATION TRÈS IMPORTANT (respecter les dépendances) :**

#### 3.1 Importer `projects.csv`
1. Cliquez sur la table **`projects`**
2. Allez dans l'onglet **Import**
3. Cliquez sur **"Choose File"** et sélectionnez **`projects.csv`**
4. **Format** : Sélectionnez **CSV**
5. **Options CSV importantes** :
   - Columns separated with: `,` (virgule)
   - Columns enclosed with: `"` (guillemets)
   - Columns escaped with: `\` (backslash)
   - Lines terminated with: `auto`
   - **Cochez** "The first line of the file contains the table column names"
6. Cliquez sur **"Go"** en bas
7. ✅ Vérifiez que 3 lignes ont été importées

#### 3.2 Importer `users.csv`
1. Cliquez sur la table **`users`**
2. Allez dans l'onglet **Import**
3. Sélectionnez **`users.csv`**
4. Mêmes options CSV que précédemment
5. **Cochez** "The first line of the file contains the table column names"
6. Cliquez sur **"Go"**
7. ✅ Vérifiez que 50 lignes ont été importées

#### 3.3 Importer `sprints.csv`
1. Cliquez sur la table **`sprints`**
2. Allez dans l'onglet **Import**
3. Sélectionnez **`sprints.csv`**
4. Mêmes options CSV
5. **Cochez** "The first line of the file contains the table column names"
6. Cliquez sur **"Go"**
7. ✅ Vérifiez que 15 lignes ont été importées

#### 3.4 Importer `tasks.csv`
1. Cliquez sur la table **`tasks`**
2. Allez dans l'onglet **Import**
3. Sélectionnez **`tasks.csv`**
4. Mêmes options CSV
5. **Cochez** "The first line of the file contains the table column names"
6. Cliquez sur **"Go"**
7. ✅ Vérifiez que 520 lignes ont été importées

### Étape 4: Vérification finale
Exécutez cette requête SQL dans l'onglet **SQL** de phpMyAdmin :

```sql
SELECT 
    'projects' AS table_name, COUNT(*) AS row_count FROM projects
UNION ALL
SELECT 'users', COUNT(*) FROM users
UNION ALL
SELECT 'sprints', COUNT(*) FROM sprints
UNION ALL
SELECT 'tasks', COUNT(*) FROM tasks;
```

**Résultats attendus :**
```
projects  : 3
users     : 50
sprints   : 15
tasks     : 520
```

---

## 🎯 MÉTHODE 2: IMPORT VIA COMMANDE SQL (Alternative)

Si l'import via phpMyAdmin ne fonctionne pas, utilisez les commandes SQL directes.

### Préparer les fichiers CSV

1. Placez vos fichiers CSV dans le dossier accessible par MySQL :
   - Windows: `C:\xampp\mysql\data\smartcollab\`
   - Linux/Mac: `/opt/lampp/var/mysql/smartcollab/`

### Exécuter les commandes SQL

Dans phpMyAdmin, onglet **SQL**, exécutez ces commandes **une par une** :

```sql
-- 1. Importer projects.csv
LOAD DATA LOCAL INFILE 'C:/xampp/mysql/data/smartcollab/projects.csv'
INTO TABLE projects
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"'
LINES TERMINATED BY '\n'
IGNORE 1 ROWS
(project_id, project_name, project_start_date, client_deadline, @actual_end)
SET actual_project_end_date = NULLIF(@actual_end, '');

-- 2. Importer users.csv
LOAD DATA LOCAL INFILE 'C:/xampp/mysql/data/smartcollab/users.csv'
INTO TABLE users
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"'
LINES TERMINATED BY '\n'
IGNORE 1 ROWS
(user_id, full_name, email, phone_number, password_hash, primary_skill, 
 primary_skill_mastery_score, primary_skill_experience_months, 
 @secondary_skill, @secondary_mastery, @secondary_experience,
 weekly_sprint_available_hours, work_commitment_score)
SET 
    secondary_skill = NULLIF(@secondary_skill, ''),
    secondary_skill_mastery_score = NULLIF(@secondary_mastery, ''),
    secondary_skill_experience_months = NULLIF(@secondary_experience, '');

-- 3. Importer sprints.csv
LOAD DATA LOCAL INFILE 'C:/xampp/mysql/data/smartcollab/sprints.csv'
INTO TABLE sprints
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"'
LINES TERMINATED BY '\n'
IGNORE 1 ROWS
(sprint_id, sprint_name, sprint_start_date, sprint_end_date, project_id);

-- 4. Importer tasks.csv
LOAD DATA LOCAL INFILE 'C:/xampp/mysql/data/smartcollab/tasks.csv'
INTO TABLE tasks
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"'
LINES TERMINATED BY '\n'
IGNORE 1 ROWS
(task_id, user_id, project_id, sprint_id, task_name, required_experience_level,
 task_type, task_complexity, estimated_time_hours, @actual_time, task_priority,
 start_date, @end_date, task_stage, task_status)
SET 
    actual_time_hours = NULLIF(@actual_time, ''),
    end_date = NULLIF(@end_date, '');
```

**⚠️ Note:** Ajustez le chemin `C:/xampp/...` selon votre installation.

---

## 🎯 MÉTHODE 3: SCRIPT PYTHON D'IMPORT (Pour automatiser)

Créez un fichier `import_csv_to_mysql.py` :

```python
import mysql.connector
import pandas as pd
import os

# Configuration de la connexion MySQL
config = {
    'host': 'localhost',
    'user': 'root',  # Utilisateur par défaut XAMPP
    'password': '',  # Mot de passe vide par défaut XAMPP
    'database': 'smartcollab'
}

def import_csv_to_table(csv_file, table_name, connection):
    """Importe un CSV dans une table MySQL"""
    print(f"\n📁 Importation de {csv_file} dans la table {table_name}...")
    
    # Lire le CSV
    df = pd.read_csv(csv_file)
    
    # Remplacer les NaN par None pour MySQL
    df = df.where(pd.notnull(df), None)
    
    # Créer le curseur
    cursor = connection.cursor()
    
    # Préparer la requête d'insertion
    columns = ', '.join(df.columns)
    placeholders = ', '.join(['%s'] * len(df.columns))
    query = f"INSERT INTO {table_name} ({columns}) VALUES ({placeholders})"
    
    # Insérer les données ligne par ligne
    for index, row in df.iterrows():
        try:
            cursor.execute(query, tuple(row))
        except Exception as e:
            print(f"❌ Erreur ligne {index + 1}: {e}")
            continue
    
    # Valider les changements
    connection.commit()
    print(f"✅ {cursor.rowcount} lignes importées dans {table_name}")
    
    cursor.close()

def main():
    print("="*70)
    print("🚀 IMPORT DES DATASETS CSV DANS SMARTCOLLAB")
    print("="*70)
    
    # Connexion à MySQL
    try:
        connection = mysql.connector.connect(**config)
        print("\n✅ Connexion à MySQL réussie!")
    except Exception as e:
        print(f"\n❌ Erreur de connexion: {e}")
        print("Vérifiez que XAMPP MySQL est démarré!")
        return
    
    # Liste des fichiers à importer dans l'ordre
    imports = [
        ('projects.csv', 'projects'),
        ('users.csv', 'users'),
        ('sprints.csv', 'sprints'),
        ('tasks.csv', 'tasks')
    ]
    
    # Importer chaque fichier
    for csv_file, table_name in imports:
        if os.path.exists(csv_file):
            import_csv_to_table(csv_file, table_name, connection)
        else:
            print(f"❌ Fichier {csv_file} introuvable!")
    
    # Vérification finale
    print("\n" + "="*70)
    print("📊 VÉRIFICATION DES DONNÉES IMPORTÉES")
    print("="*70)
    
    cursor = connection.cursor()
    
    for _, table_name in imports:
        cursor.execute(f"SELECT COUNT(*) FROM {table_name}")
        count = cursor.fetchone()[0]
        print(f"   {table_name.ljust(15)}: {count} lignes")
    
    cursor.close()
    connection.close()
    
    print("\n✅ Import terminé avec succès!")

if __name__ == "__main__":
    main()
```

**Pour l'exécuter :**
```bash
pip install mysql-connector-python pandas
python import_csv_to_mysql.py
```

---

## ⚠️ PROBLÈMES COURANTS ET SOLUTIONS

### Problème 1: "The used command is not allowed with this MySQL version"
**Solution:**
1. Ouvrez `C:\xampp\mysql\bin\my.ini`
2. Ajoutez sous `[mysqld]`:
   ```
   local-infile=1
   ```
3. Redémarrez MySQL dans XAMPP

### Problème 2: Erreur de clé étrangère
**Solution:** Respectez l'ordre d'import (projects → users → sprints → tasks)

### Problème 3: Caractères spéciaux mal encodés
**Solution:** Assurez-vous que vos CSV sont en UTF-8
```bash
# Vérifier l'encodage (Linux/Mac)
file -bi projects.csv

# Convertir en UTF-8 si nécessaire
iconv -f ISO-8859-1 -t UTF-8 projects.csv > projects_utf8.csv
```

### Problème 4: Dates au mauvais format
**Solution:** Les dates doivent être au format `YYYY-MM-DD`

### Problème 5: "Row size too large"
**Solution:** Augmentez `innodb_log_file_size` dans `my.ini`

---

## ✅ CHECKLIST DE VALIDATION FINALE

Après l'import, exécutez ces requêtes pour valider :

```sql
-- 1. Vérifier les contraintes de clés étrangères
SELECT 
    COUNT(*) AS invalid_user_refs
FROM tasks t
LEFT JOIN users u ON t.user_id = u.user_id
WHERE u.user_id IS NULL;
-- Doit retourner 0

-- 2. Vérifier les sprints invalides
SELECT 
    COUNT(*) AS invalid_sprint_refs
FROM tasks t
LEFT JOIN sprints s ON t.sprint_id = s.sprint_id
WHERE s.sprint_id IS NULL;
-- Doit retourner 0

-- 3. Vérifier les projets invalides
SELECT 
    COUNT(*) AS invalid_project_refs
FROM sprints s
LEFT JOIN projects p ON s.project_id = p.project_id
WHERE p.project_id IS NULL;
-- Doit retourner 0

-- 4. Statistiques globales
SELECT 
    (SELECT COUNT(*) FROM projects) AS nb_projects,
    (SELECT COUNT(*) FROM users) AS nb_users,
    (SELECT COUNT(*) FROM sprints) AS nb_sprints,
    (SELECT COUNT(*) FROM tasks) AS nb_tasks,
    (SELECT COUNT(*) FROM tasks WHERE task_status = 'Completed') AS tasks_completed,
    (SELECT COUNT(*) FROM tasks WHERE task_status = 'Late') AS tasks_late;
```

---

## 🎉 FÉLICITATIONS!

Si toutes les vérifications passent, vos données sont correctement importées et prêtes pour :
- ✅ L'entraînement du modèle ML
- ✅ Le développement de l'API Flask
- ✅ L'intégration avec le frontend React

**Prochaines étapes :**
1. Entraîner le modèle ML avec `python train_model.py`
2. Développer l'API Flask
3. Créer le frontend React

---

## 📞 Support

En cas de problème persistant :
1. Vérifiez les logs MySQL : `C:\xampp\mysql\data\mysql_error.log`
2. Consultez la documentation phpMyAdmin
3. Vérifiez que tous les services XAMPP sont démarrés

**Bon courage! 🚀**
