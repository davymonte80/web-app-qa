# Manual Test Cases

## Authentication Tests

### TC001: Valid Login
- **Preconditions**: User is on login page
- **Steps**:
  1. Enter valid username and password
  2. Click Login button
- **Expected Result**: User is redirected to home page and session is established
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

### TC002: Invalid Login - Wrong Credentials
- **Preconditions**: User is on login page
- **Steps**:
  1. Enter invalid username and password
  2. Click Login button
- **Expected Result**: Error message displayed, user remains on login page
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

### TC003: Empty Credentials
- **Preconditions**: User is on login page
- **Steps**:
  1. Leave username and password fields empty
  2. Click Login button
- **Expected Result**: Validation error messages displayed
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

## Navigation Tests

### TC004: Navigation to Authenticated Pages
- **Preconditions**: User is logged in
- **Steps**:
  1. Click on navigation links (Home, User, Album, Photo)
- **Expected Result**: User is redirected to respective pages
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

### TC005: Access Protected Pages Without Authentication
- **Preconditions**: User is not logged in
- **Steps**:
  1. Try to access /home, /user, /album, /photo directly
- **Expected Result**: User is redirected to login page
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

## Home Page Tests

### TC006: Dashboard Data Display
- **Preconditions**: User is logged in and on home page
- **Steps**:
  1. Wait for data to load
- **Expected Result**: Summary cards show counts for users, albums, photos
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

## User Page Tests

### TC007: User List Display
- **Preconditions**: User is logged in and on user page
- **Steps**:
  1. Navigate to user page
- **Expected Result**: List of users from API is displayed
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

## Album Page Tests

### TC008: Album List Display
- **Preconditions**: User is logged in and on album page
- **Steps**:
  1. Navigate to album page
- **Expected Result**: List of albums from API is displayed
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

### TC009: Album Search Functionality
- **Preconditions**: User is on album page with albums loaded
- **Steps**:
  1. Enter search term in search box
  2. Observe filtered results
- **Expected Result**: Albums are filtered based on search term
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

### TC010: Album Search - No Results
- **Preconditions**: User is on album page with albums loaded
- **Steps**:
  1. Enter search term that matches no albums
- **Expected Result**: No albums displayed
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

## Photo Page Tests

### TC011: Photo List Display
- **Preconditions**: User is logged in and on photo page
- **Steps**:
  1. Navigate to photo page
- **Expected Result**: List of photos from API is displayed
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

## Backend API Tests

### TC012: API Authentication Required
- **Preconditions**: No authentication token
- **Steps**:
  1. Make GET request to /api/users, /api/albums, /api/photos
- **Expected Result**: 401 Unauthorized response
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

### TC013: API Valid Token
- **Preconditions**: Valid authentication token
- **Steps**:
  1. Make GET request to /api/users, /api/albums, /api/photos with token
- **Expected Result**: 200 OK with JSON data
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

### TC014: Token Endpoint
- **Preconditions**: Valid credentials
- **Steps**:
  1. Make POST request to /api/token/ with username and password
- **Expected Result**: 200 OK with access and refresh tokens
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail

### TC015: Invalid Token Credentials
- **Preconditions**: Invalid credentials
- **Steps**:
  1. Make POST request to /api/token/ with wrong username/password
- **Expected Result**: 401 Unauthorized
- **Actual Result**: [To be filled during testing]
- **Status**: Pass/Fail
