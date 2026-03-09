#!/usr/bin/env python3
"""
Direct validation test for task constraints
"""

# Test the validation logic directly
def validate_task_constraints(data):
    """Simulate the validation from task controller"""
    errors = []
    
    # task_complexity doit être entre 1 et 7
    if not isinstance(data.get('task_complexity'), (int, float)) or data.get('task_complexity', 0) < 1 or data.get('task_complexity', 0) > 7:
        errors.append('task_complexity doit être un nombre entre 1 et 7')
    
    # required_experience_level doit être entre 1 et 10
    if not isinstance(data.get('required_experience_level'), (int, float)) or data.get('required_experience_level', 0) < 1 or data.get('required_experience_level', 0) > 10:
        errors.append('required_experience_level doit être un nombre entre 1 et 10')
    
    # task_priority doit être entre 1 et 5
    if not isinstance(data.get('task_priority'), (int, float)) or data.get('task_priority', 0) < 1 or data.get('task_priority', 0) > 5:
        errors.append('task_priority doit être un nombre entre 1 et 5')
    
    # estimated_time_hours doit être > 0
    if not isinstance(data.get('estimated_time_hours'), (int, float)) or data.get('estimated_time_hours', 0) <= 0:
        errors.append('estimated_time_hours doit être un nombre positif')
    
    return errors

# Test cases
tests = [
    {
        "name": "INVALID: required_experience_level = 50 (max is 10)",
        "data": {
            "task_complexity": 6,
            "required_experience_level": 50,  # INVALID
            "task_priority": 5,
            "estimated_time_hours": 16
        },
        "should_fail": True
    },
    {
        "name": "VALID: All constraints OK",
        "data": {
            "task_complexity": 6,
            "required_experience_level": 7,  # VALID
            "task_priority": 5,
            "estimated_time_hours": 16
        },
        "should_fail": False
    },
    {
        "name": "INVALID: task_complexity = 10 (max is 7)",
        "data": {
            "task_complexity": 10,  # INVALID
            "required_experience_level": 7,
            "task_priority": 5,
            "estimated_time_hours": 16
        },
        "should_fail": True
    },
    {
        "name": "INVALID: task_priority = 6 (max is 5)",
        "data": {
            "task_complexity": 6,
            "required_experience_level": 7,
            "task_priority": 6,  # INVALID
            "estimated_time_hours": 16
        },
        "should_fail": True
    },
    {
        "name": "INVALID: estimated_time_hours = 0 (must be > 0)",
        "data": {
            "task_complexity": 6,
            "required_experience_level": 7,
            "task_priority": 5,
            "estimated_time_hours": 0  # INVALID
        },
        "should_fail": True
    },
    {
        "name": "VALID: Min valid values (1, 1, 1, 0.5)",
        "data": {
            "task_complexity": 1,
            "required_experience_level": 1,
            "task_priority": 1,
            "estimated_time_hours": 0.5
        },
        "should_fail": False
    },
    {
        "name": "VALID: Max valid values (7, 10, 5, 100)",
        "data": {
            "task_complexity": 7,
            "required_experience_level": 10,
            "task_priority": 5,
            "estimated_time_hours": 100
        },
        "should_fail": False
    }
]

print("=" * 80)
print("TESTING CONSTRAINT VALIDATION")
print("=" * 80)

passed = 0
failed = 0

for i, test in enumerate(tests, 1):
    errors = validate_task_constraints(test["data"])
    has_errors = len(errors) > 0
    
    # Check if result matches expectation
    if test["should_fail"] == has_errors:
        status = "✅ PASS"
        passed += 1
    else:
        status = "❌ FAIL"
        failed += 1
    
    print(f"\nTest {i}: {status}")
    print(f"Name: {test['name']}")
    print(f"Expected to fail: {test['should_fail']}, Got errors: {has_errors}")
    if errors:
        for error in errors:
            print(f"  - {error}")

print("\n" + "=" * 80)
print(f"Results: {passed} passed, {failed} failed out of {len(tests)} tests")
print("=" * 80)
