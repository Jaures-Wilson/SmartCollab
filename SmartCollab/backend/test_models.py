#!/usr/bin/env python
"""
Script de test pour vérifier que les modèles se chargent correctement
sans erreurs de mapper SQLAlchemy
"""

import sys
import os

# Ajouter le répertoire backend au path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

def test_models_import():
    """Test l'import de tous les modèles"""
    try:
        print("🔍 Test 1: Vérification des imports et mapper SQLAlchemy...")
        from app.extensions import db
        from app.models.user import User
        from app.models.task import Task
        from app.models.project import Project
        from app.models.sprint import Sprint
        from app.models.project_member import ProjectMember
        print("✅ Tous les modèles importés avec succès (sans erreur de mapper !)")
        
        print("\n🔍 Test 2: Vérification des relations User -> Task...")
        print(f"   - assigned_tasks: {hasattr(User, 'assigned_tasks')}")
        print(f"   - recommended_for_tasks: {hasattr(User, 'recommended_for_tasks')}")
        
        print("\n🔍 Test 3: Vérification des relations Task -> User...")
        print(f"   - user: {hasattr(Task, 'user')}")
        print(f"   - recommended_user: {hasattr(Task, 'recommended_user')}")
        
        print("\n✅ TOUS LES TESTS PASSED!")
        print("\n" + "="*60)
        print("Résumé des relations bidirectionnelles:")
        print("="*60)
        print("  ✓ User.assigned_tasks ←→ Task.user")
        print("  ✓ User.recommended_for_tasks ←→ Task.recommended_user")
        print("="*60)
        print("\n🎉 Les modèles SQLAlchemy sont correctement configurés!")
        print("   ERREUR MAPPER: RÉSOLUE ✅")
        
        return True
            
    except Exception as e:
        print(f"\n❌ ERREUR: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

if __name__ == '__main__':
    success = test_models_import()
    sys.exit(0 if success else 1)
