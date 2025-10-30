# TODO: Fix Flask-RestX Response Serialization Error

## Current Issue
- Signup endpoint failing with 400 BAD REQUEST and 500 INTERNAL SERVER ERROR
- Error: "TypeError: Object of type Response is not JSON serializable"
- Decorators in `decorators.py` return `jsonify(...)` which creates Response objects
- Flask-RestX expects JSON-serializable Python objects (dict, list, str, int) with status codes

## Tasks
- [x] Update `handle_api_errors` decorator to return `(dict, status)` instead of `jsonify(...), status`
- [x] Update `jwt_required_and_get_user` decorator to return `(dict, status)` instead of `jsonify(...), status`
- [x] Update `role_required` decorator to return `(dict, status)` instead of `jsonify(...), status`
- [ ] Verify all routes return JSON-serializable objects with proper status codes
- [ ] Test signup endpoint functionality

## Files to Edit
- `backend/app/utils/decorators.py`

## Expected Outcome
- All endpoints return JSON-serializable objects (dicts) with status codes
- No Response objects are returned, preventing serialization errors
- Signup and other endpoints work correctly with Flask-RestX
