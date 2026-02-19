# Network Error Troubleshooting Guide

## Problem: "Network error: Failed to fetch" in Signup Page

This error occurs when the frontend (JavaScript) cannot communicate with the backend (PHP files).

## Quick Solutions

### 1. **Check if you're running on a web server**
❌ **Wrong**: Opening `file:///C:/Users/.../budget-tracker.html` directly in browser
✅ **Correct**: Opening `http://localhost/budget-tracker/` or `http://127.0.0.1/budget-tracker/`

### 2. **Verify PHP files are in the right place**
Make sure all these files are in your web server directory:
```
/htdocs/budget-tracker/ (or /www/budget-tracker/)
├── budget-tracker.html
├── script.js
├── backend.js
├── config.php
├── signup.php
├── login.php
├── save_budget.php
├── add_expense.php
├── save_investments.php
└── test_connection.php
```

### 3. **Test server connection**
Open `http://localhost/budget-tracker/server_test.html` in your browser and click "Test Server Connection"

## Detailed Troubleshooting

### Step 1: Check Web Server
**Apache/XAMPP/WAMP/MAMP users:**
1. Start Apache server
2. Make sure port 80 is not blocked
3. Check Apache error logs: `C:/xampp/apache/logs/error.log`

**Nginx users:**
1. Start Nginx service
2. Check configuration: `nginx -t`
3. Check Nginx logs: `/var/log/nginx/error.log`

### Step 2: Verify PHP is Working
Create a test file `info.php`:
```php
<?php
phpinfo();
?>
```
Access `http://localhost/budget-tracker/info.php` - you should see PHP info page.

### Step 3: Check File Permissions
- PHP files should have permissions: 644
- Folders should have permissions: 755
- On Windows: Make sure IIS/Apache has read permissions

### Step 4: Test Database Connection
Access `http://localhost/budget-tracker/test_connection.php` to verify:
- Database server is running
- Credentials in `config.php` are correct
- Database tables exist

### Step 5: Browser Console Debugging
1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Try signing up
4. Look for specific error messages

Common console errors:
- `404 Not Found`: PHP files missing
- `403 Forbidden`: File permissions issue
- `500 Internal Server Error`: PHP syntax error
- `CORS error`: Server configuration issue

## Common Issues and Solutions

### Issue 1: "Failed to fetch"
**Cause**: Browser security blocking file:// requests
**Solution**: Use proper web server URL (http://localhost/)

### Issue 2: "404 Not Found"
**Cause**: PHP files not uploaded or wrong path
**Solution**: Upload all PHP files to correct directory

### Issue 3: "500 Internal Server Error"
**Cause**: PHP syntax error or database connection issue
**Solution**: Check PHP error logs, test `config.php`

### Issue 4: "403 Forbidden"
**Cause**: File permissions or directory access denied
**Solution**: Set correct file permissions

## Testing Checklist

- [ ] Web server (Apache/Nginx) is running
- [ ] Accessing via `http://localhost/` not `file:///`
- [ ] All PHP files are uploaded
- [ ] `config.php` has correct database credentials
- [ ] Database server is running
- [ ] File permissions are correct
- [ ] No firewall blocking port 80/443
- [ ] PHP error logs show no issues

## Alternative: Local Development Setup

If you don't have a web server, use these options:

### Option 1: XAMPP (Recommended)
1. Download XAMPP from https://www.apachefriends.org/
2. Install and start Apache + MySQL
3. Place files in `C:/xampp/htdocs/budget-tracker/`
4. Access `http://localhost/budget-tracker/`

### Option 2: PHP Built-in Server
```bash
cd /path/to/budget-tracker
php -S localhost:8000
```
Then access `http://localhost:8000/budget-tracker.html`

### Option 3: VS Code Live Server
1. Install "Live Server" extension
2. Right-click `budget-tracker.html`
3. "Open with Live Server"
4. Note: PHP won't work - only for frontend testing

## Still Having Issues?

1. **Check browser console** for specific error messages
2. **Run server_test.html** for detailed diagnostics
3. **Check server logs** for PHP errors
4. **Verify database connection** with test_connection.php

The most common issue is not running the files through a proper web server with PHP support.
