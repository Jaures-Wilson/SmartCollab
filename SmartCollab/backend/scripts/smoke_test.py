import requests
import sys
import time
from datetime import datetime, timedelta

BASE = 'http://localhost:5000/api'


def die(msg, code=2):
    print(msg)
    sys.exit(code)


def main():
    ts = int(time.time())
    email = f'smoketest+{ts}@example.com'
    password = 'SmokePass123!'

    print('Registering user', email)
    r = requests.post(f'{BASE}/auth/register', json={
        'email': email,
        'password': password,
        'full_name': 'Smoke Tester',
        'phone_number': '0000000000'
    })
    print('register', r.status_code, r.text)

    print('Logging in')
    r = requests.post(f'{BASE}/auth/login', json={'email': email, 'password': password})
    if r.status_code != 200:
        die(f'Login failed: {r.status_code} {r.text}')
    token = r.json().get('access_token')
    user = r.json().get('user') or {}
    user_id = user.get('user_id')
    headers = {'Authorization': 'Bearer ' + token}
    print('login ok user_id=', user_id)

    # create project
    project_name = f'Smoke Project {ts}'
    today = datetime.utcnow().date()
    deadline = today + timedelta(days=30)
    proj_body = {
        'project_name': project_name,
        'project_start_date': today.isoformat(),
        'client_deadline': deadline.isoformat()
    }
    print('Creating project')
    r = requests.post(f'{BASE}/projects', json=proj_body, headers=headers)
    if r.status_code not in (200, 201):
        die(f'Create project failed: {r.status_code} {r.text}')
    project = r.json().get('project')
    project_id = project.get('project_id')
    print('project created', project_id)

    # create sprint
    sprint_body = {
        'project_id': project_id,
        'sprint_name': 'Sprint 1',
        'sprint_start_date': (today + timedelta(days=1)).isoformat(),
        'sprint_end_date': (today + timedelta(days=14)).isoformat()
    }
    print('Creating sprint')
    r = requests.post(f'{BASE}/sprints', json=sprint_body, headers=headers)
    if r.status_code not in (200, 201):
        die(f'Create sprint failed: {r.status_code} {r.text}')
    sprint = r.json().get('sprint')
    sprint_id = sprint.get('sprint_id')
    print('sprint created', sprint_id)

    # create task
    task_body = {
        'task_name': 'Smoke Task',
        'description': 'Automated smoke test task',
        'task_type': 'Feature Development',
        'task_complexity': 3,
        'required_experience_level': 3,
        'task_priority': 3,
        'estimated_time_hours': 4,
        'start_date': (today + timedelta(days=1)).isoformat(),
        'end_date': (today + timedelta(days=7)).isoformat(),
        'assigned_to': user_id,
        'project_id': project_id,
        'sprint_id': sprint_id,
        'user_id': user_id
    }
    print('Creating task')
    r = requests.post(f'{BASE}/tasks', json=task_body, headers=headers)
    if r.status_code not in (200, 201):
        die(f'Create task failed: {r.status_code} {r.text}')
    task_resp = r.json()
    task = task_resp.get('task') or task_resp
    task_id = task.get('task_id')
    print('task created', task_id)

    # update task status
    print('Updating task status to Done')
    r = requests.put(f'{BASE}/tasks/{task_id}', json={'task_status': 'Done'}, headers=headers)
    if r.status_code not in (200, 201):
        die(f'Update task failed: {r.status_code} {r.text}')
    print('task updated')

    # fetch tasks by project
    print('Fetching tasks for project')
    r = requests.get(f'{BASE}/tasks/project/{project_id}', headers=headers)
    if r.status_code != 200:
        die(f'Fetch tasks failed: {r.status_code} {r.text}')
    tasks = r.json().get('tasks') or []
    print('tasks count for project:', len(tasks))

    # final verification
    found = any(t.get('task_id') == task_id for t in tasks)
    if not found:
        die('Created task not found in project tasks', 3)

    print('SMOKE TEST OK')
    return 0


if __name__ == '__main__':
    sys.exit(main())
