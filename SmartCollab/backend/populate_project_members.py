"""
Script pour populer la table project_members avec des utilisateurs
Cela crée des associations réalistes entre utilisateurs et projets
"""

from app import create_app
from app.extensions import db
from app.models.project_member import ProjectMember
from app.models.project import Project
from app.models.user import User

def populate_project_members():
    """Ajoute des utilisateurs aux projets de manière réaliste"""
    
    app = create_app()
    
    with app.app_context():
        try:
            # Récupérer tous les projets et utilisateurs
            projects = Project.query.all()
            users = User.query.all()
            
            print(f"✓ Trouvé {len(projects)} projets")
            print(f"✓ Trouvé {len(users)} utilisateurs")
            
            if not projects or not users:
                print("❌ Pas assez de projets ou d'utilisateurs!")
                return
            
            # Distribution des utilisateurs aux projets
            # Chaque projet aura 5-8 members
            users_per_project = 6
            roles = ['Owner', 'Scrum Master', 'Developer', 'Developer', 'Developer', 'QA', 'Designer']
            
            for project_idx, project in enumerate(projects):
                print(f"\n📁 Projet {project.project_id}: {project.project_name}")
                
                # Pour chaque projet, assigner des utilisateurs
                start_user_idx = (project_idx * users_per_project) % len(users)
                
                for role_idx in range(users_per_project):
                    user_idx = (start_user_idx + role_idx) % len(users)
                    user = users[user_idx]
                    role = roles[role_idx % len(roles)]
                    
                    # Vérifier que le member n'existe pas déjà
                    existing = ProjectMember.query.filter_by(
                        project_id=project.project_id,
                        user_id=user.user_id
                    ).first()
                    
                    if not existing:
                        member = ProjectMember(
                            project_id=project.project_id,
                            user_id=user.user_id,
                            role_in_project=role
                        )
                        db.session.add(member)
                        print(f"  ✓ Ajouté: {user.full_name} ({role})")
                    else:
                        print(f"  ⚠ Déjà présent: {user.full_name}")
            
            db.session.commit()
            print("\n✅ Population terminée avec succès!")
            
            # Afficher un résumé
            for project in projects:
                count = ProjectMember.query.filter_by(project_id=project.project_id).count()
                print(f"  {project.project_name}: {count} membres")
            
        except Exception as e:
            db.session.rollback()
            print(f"❌ Erreur: {str(e)}")
            import traceback
            traceback.print_exc()

if __name__ == '__main__':
    populate_project_members()
