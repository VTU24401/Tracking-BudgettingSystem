# 🚀 How to Run Signup API - Complete Guide

## Quick Answer: 3 Steps to Run Signup API

### Step 1: Start Web Server
```bash
# Option A: XAMPP (Recommended)
1. Open XAMPP Control Panel
2. Click "Start" next to Apache
3. Apache should turn green

# Option B: PHP Built-in Server
cd "your-project-folder"
php -S localhost:8000
```

### Step 2: Access Correct URL
```
✅ Correct: http://localhost/budget-tracker/signup.php
❌ Wrong: file:///C:/Users/.../signup.php
```

### Step 3: Test with Tool
Open `test_signup_api.html` in your browser and click "Test Signup API"

---

## 📋 Detailed Step-by-Step Guide

### **Prerequisites Checklist**
- [ ] Web server installed (XAMPP/WAMP/MAMP or PHP)
- [ ] PHP files copied to server directory
- [ ] Database created and configured
- [ ] Server running (Apache green in XAMPP)

### **Method 1: Using the Test Tool (Easiest)**

1. **Open the test tool**:
   ```
   http://localhost/budget-tracker/test_signup_api.html
   ```

2. **Click "Check Server Setup"**:
   - This verifies your server is working
   - Checks if signup.php is accessible

3. **Fill in test data**:
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `123456`
   - Confirm: `123456`

4. **Click "Test Signup API"**:
   - Shows request details
   - Shows response from server
   - Tells you if it's working

### **Method 2: Using the Main Application**

1. **Open the main app**:
   ```
   http://localhost/budget-tracker/budget-tracker.html
   ```

2. **Click "Sign Up" tab**

3. **Fill registration form**:
   - Name: Your name
   - Email: Your email
   - Password: Min 6 characters
   - Confirm: Same password

4. **Click "Sign Up" button**

### **Method 3: Direct API Testing**

#### **Browser Testing**
```html
<!-- Create a simple test file -->
<form action="signup.php" method="POST">
    <input name="name" value="Test User">
    <input name="email" value="test@example.com">
    <input name="password" value="123456">
    <input name="confirmPassword" value="123456">
    <button type="submit">Test</button>
</form>
```

#### **cURL Testing**
```bash
curl -X POST http://localhost/budget-tracker/signup.php \
  -d "name=Test User" \
  -d "email=test@example.com" \
  -d "password=123456" \
  -d "confirmPassword=123456"
```

#### **JavaScript Testing**
```javascript
fetch('signup.php', {
    method: 'POST',
    body: new FormData(document.querySelector('form'))
})
.then(response => response.json())
.then(data => console.log(data));
```

---

## 🔍 What the Signup API Does

### **Input Parameters**
| Parameter | Required | Description |
|-----------|----------|-------------|
| `name` | Yes | User's full name |
| `email` | Yes | User's email address (unique) |
| `password` | Yes | Password (min 6 characters) |
| `confirmPassword` | Yes | Must match password |

### **Success Response**
```json
{
    "success": true,
    "message": "User registered successfully!",
    "user": {
        "id": "user_email_example_com",
        "name": "Test User",
        "email": "test@example.com"
    }
}
```

### **Error Responses**
```json
// Email already exists
{
    "success": false,
    "message": "Email already registered"
}

// Passwords don't match
{
    "success": false,
    "message": "Passwords do not match"
}

// Validation error
{
    "success": false,
    "message": "All fields are required"
}
```

---

## 🛠️ Troubleshooting Common Issues

### **Issue 1: "Failed to fetch"**
**Cause**: Not using web server
**Solution**: 
1. Start XAMPP Apache
2. Use http://localhost/ URL
3. Don't open file directly

### **Issue 2: "404 Not Found"**
**Cause**: signup.php missing or wrong location
**Solution**:
1. Verify signup.php exists in server directory
2. Check file permissions
3. Ensure correct URL path

### **Issue 3: "500 Internal Server Error"**
**Cause**: PHP error or database issue
**Solution**:
1. Check PHP error logs
2. Verify database connection in config.php
3. Ensure database tables exist

### **Issue 4: "Email already registered"**
**Cause**: Email already in database
**Solution**:
1. Use different email for testing
2. Clear database table if needed
3. Check database connection

---

## 🧪 Testing Scenarios

### **Test Case 1: Successful Registration**
```json
Input: {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
}
Expected: {"success": true, "message": "User registered successfully!"}
```

### **Test Case 2: Duplicate Email**
```json
Input: {
    "name": "Jane Doe",
    "email": "john@example.com", // Already exists
    "password": "password123",
    "confirmPassword": "password123"
}
Expected: {"success": false, "message": "Email already registered"}
```

### **Test Case 3: Password Mismatch**
```json
Input: {
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "confirmPassword": "different"
}
Expected: {"success": false, "message": "Passwords do not match"}
```

---

## 📊 Monitoring and Debugging

### **Check Server Logs**
```bash
# XAMPP Apache logs
C:/xampp/apache/logs/error.log

# PHP errors
C:/xampp/php/logs/php_error_log
```

### **Browser Console Debugging**
1. Press F12 in browser
2. Go to Network tab
3. Try signup
4. Check the request/response details

### **Database Verification**
```sql
-- Check if user was created
SELECT * FROM users WHERE email = 'test@example.com';

-- Check all users
SELECT * FROM users;
```

---

## ✅ Success Checklist

When signup API is working correctly:

- [ ] Server is running (Apache green)
- [ ] URL starts with http://localhost/
- [ ] signup.php returns JSON response
- [ ] New users appear in database
- [ ] No "Failed to fetch" errors
- [ ] Main application signup works

---

## 🆘 Need More Help?

### **Quick Test**
1. Open `test_signup_api.html`
2. Click all test buttons
3. Send me screenshot of results

### **What to Check First**
1. **URL**: Are you using http://localhost/?
2. **Server**: Is Apache running and green?
3. **Files**: Are PHP files in htdocs/ folder?
4. **Database**: Is MySQL running and configured?

The signup API is simple - it just needs a proper web server to run!
