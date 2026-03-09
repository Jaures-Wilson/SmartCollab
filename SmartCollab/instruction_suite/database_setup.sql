-- ============================================================================
-- SMARTCOLLAB - CRÉATION DE LA BASE DE DONNÉES MYSQL
-- ============================================================================
-- Description: Script de création de toutes les tables pour SmartCollab
-- Auteur: SmartCollab Team
-- Date: 2026
-- Instructions: Copier-coller ce script dans phpMyAdmin (XAMPP)
-- ============================================================================

-- Supprimer la base de données si elle existe déjà (ATTENTION: supprime toutes les données!)
DROP DATABASE IF EXISTS smartcollab;

-- Créer la base de données
CREATE DATABASE smartcollab CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Utiliser la base de données
USE smartcollab;

-- ============================================================================
-- TABLE 1: PROJECTS
-- ============================================================================
-- Description: Contient les projets logiciels gérés par l'équipe
-- ============================================================================

CREATE TABLE projects (
    project_id INT AUTO_INCREMENT PRIMARY KEY,
    project_name VARCHAR(255) NOT NULL,
    project_start_date DATE NOT NULL,
    client_deadline DATE NOT NULL,
    actual_project_end_date DATE NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_project_name (project_name),
    INDEX idx_client_deadline (client_deadline)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 2: USERS
-- ============================================================================
-- Description: Contient les utilisateurs/développeurs de SmartCollab
-- ============================================================================

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone_number VARCHAR(20) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    primary_skill VARCHAR(50) NOT NULL,
    primary_skill_mastery_score DECIMAL(3,1) NOT NULL CHECK (primary_skill_mastery_score BETWEEN 0 AND 10),
    primary_skill_experience_months INT NOT NULL CHECK (primary_skill_experience_months >= 0),
    secondary_skill VARCHAR(50) NULL,
    secondary_skill_mastery_score DECIMAL(3,1) NULL CHECK (secondary_skill_mastery_score IS NULL OR secondary_skill_mastery_score BETWEEN 0 AND 10),
    secondary_skill_experience_months INT NULL CHECK (secondary_skill_experience_months IS NULL OR secondary_skill_experience_months >= 0),
    weekly_sprint_available_hours INT NOT NULL CHECK (weekly_sprint_available_hours BETWEEN 15 AND 40),
    work_commitment_score DECIMAL(3,1) NOT NULL CHECK (work_commitment_score BETWEEN 0 AND 10),
    role ENUM('admin', 'member') DEFAULT 'member',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_full_name (full_name),
    INDEX idx_primary_skill (primary_skill),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 3: SPRINTS
-- ============================================================================
-- Description: Contient les sprints Scrum pour chaque projet
-- ============================================================================

CREATE TABLE sprints (
    sprint_id INT AUTO_INCREMENT PRIMARY KEY,
    sprint_name VARCHAR(100) NOT NULL,
    sprint_start_date DATE NOT NULL,
    sprint_end_date DATE NOT NULL,
    project_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE ON UPDATE CASCADE,
    
    INDEX idx_project_id (project_id),
    INDEX idx_sprint_dates (sprint_start_date, sprint_end_date),
    
    CONSTRAINT chk_sprint_dates CHECK (sprint_end_date > sprint_start_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 4: TASKS
-- ============================================================================
-- Description: Contient toutes les tâches des projets (dataset principal pour ML)
-- ============================================================================

CREATE TABLE tasks (
    task_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    project_id INT NOT NULL,
    sprint_id INT NOT NULL,
    task_name VARCHAR(255) NOT NULL,
    task_description TEXT NULL,
    required_experience_level INT NOT NULL CHECK (required_experience_level BETWEEN 1 AND 10),
    task_type ENUM('Frontend', 'Backend', 'Mobile', 'QA', 'DevOps', 'DataScience', 'UXDesign', 'Testing', 'Documentation') NOT NULL,
    task_complexity INT NOT NULL CHECK (task_complexity BETWEEN 1 AND 7),
    estimated_time_hours DECIMAL(6,2) NOT NULL CHECK (estimated_time_hours > 0),
    actual_time_hours DECIMAL(6,2) NULL CHECK (actual_time_hours IS NULL OR actual_time_hours > 0),
    task_priority INT NOT NULL CHECK (task_priority BETWEEN 1 AND 5),
    start_date DATE NOT NULL,
    end_date DATE NULL,
    task_stage ENUM('Backlog', 'In Progress', 'Code Review', 'Testing', 'Done') DEFAULT 'Backlog',
    task_status ENUM('InProgress', 'Completed', 'Late') DEFAULT 'InProgress',
    ai_risk_score DECIMAL(5,2) NULL CHECK (ai_risk_score IS NULL OR ai_risk_score BETWEEN 0 AND 100),
    ai_recommended_assignee INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (sprint_id) REFERENCES sprints(sprint_id) ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (ai_recommended_assignee) REFERENCES users(user_id) ON DELETE SET NULL ON UPDATE CASCADE,
    
    INDEX idx_user_id (user_id),
    INDEX idx_project_id (project_id),
    INDEX idx_sprint_id (sprint_id),
    INDEX idx_task_status (task_status),
    INDEX idx_task_type (task_type),
    INDEX idx_task_stage (task_stage),
    INDEX idx_dates (start_date, end_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 5: PROJECT_MEMBERS (Table de liaison pour les membres d'un projet)
-- ============================================================================
-- Description: Gère les relations N-N entre projets et utilisateurs
-- ============================================================================

CREATE TABLE project_members (
    project_member_id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    user_id INT NOT NULL,
    role_in_project ENUM('Owner', 'Scrum Master', 'Developer', 'QA', 'Designer') DEFAULT 'Developer',
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
    
    UNIQUE KEY unique_project_member (project_id, user_id),
    INDEX idx_project_id (project_id),
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 6: TASK_COMMENTS (Commentaires sur les tâches)
-- ============================================================================
-- Description: Système de commentaires pour la collaboration
-- ============================================================================

CREATE TABLE task_comments (
    comment_id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    user_id INT NOT NULL,
    comment_text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (task_id) REFERENCES tasks(task_id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
    
    INDEX idx_task_id (task_id),
    INDEX idx_user_id (user_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 7: TASK_HISTORY (Historique des modifications de tâches)
-- ============================================================================
-- Description: Suit toutes les modifications des tâches pour l'analyse ML
-- ============================================================================

CREATE TABLE task_history (
    history_id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    user_id INT NOT NULL,
    action_type ENUM('created', 'updated', 'status_changed', 'assigned', 'completed') NOT NULL,
    old_value TEXT NULL,
    new_value TEXT NULL,
    changed_field VARCHAR(50) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (task_id) REFERENCES tasks(task_id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
    
    INDEX idx_task_id (task_id),
    INDEX idx_user_id (user_id),
    INDEX idx_action_type (action_type),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- TABLE 8: ML_PREDICTIONS (Stockage des prédictions ML)
-- ============================================================================
-- Description: Sauvegarde les prédictions du modèle ML pour analyse
-- ============================================================================

CREATE TABLE ml_predictions (
    prediction_id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    predicted_risk_score DECIMAL(5,2) NOT NULL CHECK (predicted_risk_score BETWEEN 0 AND 100),
    prediction_confidence DECIMAL(5,2) NOT NULL CHECK (prediction_confidence BETWEEN 0 AND 100),
    predicted_delay_probability DECIMAL(5,2) NOT NULL CHECK (predicted_delay_probability BETWEEN 0 AND 100),
    recommended_assignee_id INT NULL,
    model_version VARCHAR(50) NOT NULL,
    features_used JSON NULL,
    actual_outcome ENUM('OnTime', 'Late', 'Unknown') DEFAULT 'Unknown',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (task_id) REFERENCES tasks(task_id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (recommended_assignee_id) REFERENCES users(user_id) ON DELETE SET NULL ON UPDATE CASCADE,
    
    INDEX idx_task_id (task_id),
    INDEX idx_created_at (created_at),
    INDEX idx_model_version (model_version)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- VUES UTILES
-- ============================================================================

-- Vue: Statistiques par utilisateur
CREATE VIEW user_performance_stats AS
SELECT 
    u.user_id,
    u.full_name,
    u.primary_skill,
    COUNT(t.task_id) AS total_tasks,
    SUM(CASE WHEN t.task_status = 'Completed' THEN 1 ELSE 0 END) AS completed_on_time,
    SUM(CASE WHEN t.task_status = 'Late' THEN 1 ELSE 0 END) AS completed_late,
    SUM(CASE WHEN t.task_status = 'InProgress' THEN 1 ELSE 0 END) AS in_progress,
    AVG(CASE WHEN t.task_status IN ('Completed', 'Late') THEN t.actual_time_hours END) AS avg_time_per_task,
    ROUND(
        (SUM(CASE WHEN t.task_status = 'Completed' THEN 1 ELSE 0 END) * 100.0) / 
        NULLIF(COUNT(t.task_id), 0), 
        2
    ) AS success_rate_percentage
FROM users u
LEFT JOIN tasks t ON u.user_id = t.user_id
GROUP BY u.user_id, u.full_name, u.primary_skill;


-- Vue: Statistiques par projet
CREATE VIEW project_stats AS
SELECT 
    p.project_id,
    p.project_name,
    COUNT(DISTINCT s.sprint_id) AS total_sprints,
    COUNT(t.task_id) AS total_tasks,
    SUM(CASE WHEN t.task_status = 'Completed' THEN 1 ELSE 0 END) AS tasks_completed,
    SUM(CASE WHEN t.task_status = 'Late' THEN 1 ELSE 0 END) AS tasks_late,
    SUM(CASE WHEN t.task_status = 'InProgress' THEN 1 ELSE 0 END) AS tasks_in_progress,
    ROUND(
        (SUM(CASE WHEN t.task_status = 'Completed' THEN 1 ELSE 0 END) * 100.0) / 
        NULLIF(COUNT(t.task_id), 0), 
        2
    ) AS completion_rate_percentage
FROM projects p
LEFT JOIN sprints s ON p.project_id = s.project_id
LEFT JOIN tasks t ON s.sprint_id = t.sprint_id
GROUP BY p.project_id, p.project_name;


-- ============================================================================
-- TRIGGERS POUR AUTOMATISATION
-- ============================================================================

-- Trigger: Enregistrer la création d'une tâche dans l'historique
DELIMITER $$

CREATE TRIGGER after_task_insert
AFTER INSERT ON tasks
FOR EACH ROW
BEGIN
    INSERT INTO task_history (task_id, user_id, action_type, new_value)
    VALUES (NEW.task_id, NEW.user_id, 'created', CONCAT('Task created: ', NEW.task_name));
END$$

DELIMITER ;


-- Trigger: Enregistrer les modifications de statut
DELIMITER $$

CREATE TRIGGER after_task_status_update
AFTER UPDATE ON tasks
FOR EACH ROW
BEGIN
    IF OLD.task_status != NEW.task_status THEN
        INSERT INTO task_history (task_id, user_id, action_type, old_value, new_value, changed_field)
        VALUES (NEW.task_id, NEW.user_id, 'status_changed', OLD.task_status, NEW.task_status, 'task_status');
    END IF;
END$$

DELIMITER ;


-- ============================================================================
-- PROCÉDURES STOCKÉES UTILES
-- ============================================================================

-- Procédure: Obtenir les statistiques d'un sprint
DELIMITER $$

CREATE PROCEDURE get_sprint_statistics(IN sprint_id_param INT)
BEGIN
    SELECT 
        s.sprint_id,
        s.sprint_name,
        s.sprint_start_date,
        s.sprint_end_date,
        COUNT(t.task_id) AS total_tasks,
        SUM(CASE WHEN t.task_status = 'Completed' THEN 1 ELSE 0 END) AS completed_tasks,
        SUM(CASE WHEN t.task_status = 'Late' THEN 1 ELSE 0 END) AS late_tasks,
        SUM(CASE WHEN t.task_status = 'InProgress' THEN 1 ELSE 0 END) AS in_progress_tasks,
        AVG(t.task_complexity) AS avg_complexity,
        SUM(t.estimated_time_hours) AS total_estimated_hours,
        SUM(t.actual_time_hours) AS total_actual_hours
    FROM sprints s
    LEFT JOIN tasks t ON s.sprint_id = t.sprint_id
    WHERE s.sprint_id = sprint_id_param
    GROUP BY s.sprint_id, s.sprint_name, s.sprint_start_date, s.sprint_end_date;
END$$

DELIMITER ;


-- ============================================================================
-- DONNÉES DE TEST (Optionnel - Créer un admin par défaut)
-- ============================================================================

-- Créer un utilisateur admin par défaut
-- Mot de passe: Admin@123 (hashé avec bcrypt)
INSERT INTO users (
    full_name, 
    email, 
    phone_number, 
    password_hash, 
    primary_skill, 
    primary_skill_mastery_score, 
    primary_skill_experience_months,
    weekly_sprint_available_hours,
    work_commitment_score,
    role
) VALUES (
    'Admin SmartCollab',
    'admin@smartcollab.cm',
    '+237670000000',
    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5koiyUCyPVuzq',
    'Backend',
    10.0,
    120,
    40,
    10.0,
    'admin'
);


-- ============================================================================
-- AFFICHER LE RÉSUMÉ
-- ============================================================================

SELECT '✅ Base de données SmartCollab créée avec succès!' AS Status;
SELECT 'Tables créées:' AS Info;
SELECT TABLE_NAME, TABLE_ROWS 
FROM information_schema.TABLES 
WHERE TABLE_SCHEMA = 'smartcollab' 
AND TABLE_TYPE = 'BASE TABLE';

SELECT 'Vues créées:' AS Info;
SELECT TABLE_NAME 
FROM information_schema.TABLES 
WHERE TABLE_SCHEMA = 'smartcollab' 
AND TABLE_TYPE = 'VIEW';

-- ============================================================================
-- FIN DU SCRIPT
-- ============================================================================
