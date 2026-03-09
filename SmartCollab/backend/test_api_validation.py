#!/usr/bin/env python3
"""
Test API validation for task constraints
"""
import requests
import json

def test_api_validation():
    # Get a valid JWT token first by logging in
    login_url = "http://localhost:5000/api/auth/login"
    login_data = {
        "email": "john.doe@example.com",
        "password": "hashedpassword123"
    }

    # Initial login attempt to get token
    response = requests.post(login_url, json=login_data)
    print(f"Login attempt: {response.status_code}")

    if response.status_code != 200:
        # Use a different user
        login_data = {"email": "marie.dupont@example.com", "password": "hashedpassword456"}
        response = requests.post(login_url, json=login_data)
        print(f"Second login try: {response.status_code}")

    if response.status_code == 200:
        token = response.json().get('access_token')
        print(f"✅ Token obtained: {token[:20]}...")
        
        headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
        
        # Test 1: INVALID - required_experience_level = 50 (exceeds max of 10)
        print("\n📌 Test 1: Invalid required_experience_level (50, should be 1-10)")
        invalid_task = {
            "task_name": "Payment Gateway",
            "task_type": "Backend",
            "task_complexity": 6,
            "required_experience_level": 50,  # INVALID
            "task_priority": 5,
            "estimated_time_hours": 16,
            "user_id": 2,
            "project_id": 4,
            "sprint_id": 1,
            "start_date": "2024-07-05"
        }
        
        resp = requests.post("http://localhost:5000/api/tasks", json=invalid_task, headers=headers)
        print(f"Status: {resp.status_code}")
        result = resp.json()
        if 'error' in result:
            print(f"✅ Caught error: {result['error']}")
        else:
            print(f"❌ No error for invalid value!")
        
        # Test 2: VALID - All constraints OK
        print("\n📌 Test 2: Valid task creation")
        valid_task = {
            "task_name": "Payment Gateway Integration Valid",
            "task_type": "Backend",
            "task_complexity": 6,
            "required_experience_level": 7,  # VALID (1-10)
            "task_priority": 5,
            "estimated_time_hours": 16,
            "user_id": 2,
            "project_id": 4,
            "sprint_id": 1,
            "start_date": "2024-07-05",
            "task_description": "Integrate Stripe payment gateway"
        }
        
        resp = requests.post("http://localhost:5000/api/tasks", json=valid_task, headers=headers)
        print(f"Status: {resp.status_code}")
        result = resp.json()
        if resp.status_code == 201:
            print(f"✅ Task created successfully!")
            print(f"   Task ID: {result.get('task', {}).get('task_id')}")
            ml_pred = result.get('ml_prediction', {})
            print(f"   ML Prediction Risk: {ml_pred.get('predicted_risk_score', 'N/A')}%")
            print(f"   ML Confidence: {ml_pred.get('prediction_confidence', 'N/A')}%")
        else:
            print(f"Error: {result.get('error', 'Unknown error')}")
    else:
        print(f"❌ Could not authenticate: {response.json()}")

if __name__ == '__main__':
    test_api_validation()
