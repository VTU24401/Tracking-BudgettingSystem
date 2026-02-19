# Budget Tracker - Database Setup Guide

## What Was Fixed

The original application had several issues preventing database storage:

1. **No Backend Integration**: Only used localStorage, no PHP backend
2. **Missing Form Attributes**: Inputs lacked `name` attributes for PHP submission
3. **JavaScript Prevented Submission**: `e.preventDefault()` stopped normal form submission
4. **No Database Structure**: No database tables or connection logic

## Setup Instructions

### 1. Database Setup

1. **Create MySQL Database**:
   ```sql
   CREATE DATABASE budget_tracker;
   ```

2. **Import Table Structure**:
   - Open `database_setup.sql` in MySQL client
   - Execute the SQL file to create all required tables

### 2. Configure Database Connection

Edit `config.php` with your database credentials:
```php
$host = 'localhost';
$dbname = 'budget_tracker';
$username = 'your_username';
$password = 'your_password';
```

### 3. Web Server Setup

1. **Place files in web directory** (e.g., htdocs, www)
2. **Ensure PHP is installed** (PHP 7.4+ recommended)
3. **Enable PDO MySQL extension**

### 4. Test the Application

1. **Open in browser**: `http://localhost/budget-tracker/`
2. **Create account**: Test signup functionality
3. **Login**: Test authentication
4. **Add budget**: Set monthly salary and spending limit
5. **Add expenses**: Test expense tracking
6. **Check database**: Verify data is stored in tables

## Database Tables Created

- **users**: User accounts with authentication
- **budget_data**: Monthly salary, spending limits, savings
- **expenses**: Individual expense records
- **investments**: Investment allocations by category

## How the Fix Works

### Before (Problem):
- Forms submitted to JavaScript only
- Data stored in browser localStorage
- No database persistence
- Missing `name` attributes on inputs

### After (Solution):
- Forms submit to PHP backend via AJAX
- Data stored in MySQL database
- Proper `name` attributes added to all inputs
- Backend API handles CRUD operations
- Real-time database synchronization

### Key Changes Made:

1. **Added PHP Backend Files**:
   - `config.php` - Database connection
   - `signup.php` - User registration
   - `login.php` - User authentication
   - `save_budget.php` - Budget data storage
   - `add_expense.php` - Expense tracking
   - `save_investments.php` - Investment data

2. **Updated HTML Forms**:
   - Added `name` attributes to all inputs
   - Proper form structure for PHP submission

3. **Modified JavaScript**:
   - Created `backend.js` API class
   - Updated form handlers to use backend API
   - Replaced localStorage with database calls

4. **Database Integration**:
   - All data now persists in database
   - User-specific data isolation
   - Real-time synchronization

## Testing Checklist

- [ ] User registration works
- [ ] User login works
- [ ] Budget data saves to database
- [ ] Expenses are stored correctly
- [ ] Investment data persists
- [ ] Data loads on page refresh
- [ ] Multiple users have separate data

## Troubleshooting

### Common Issues:

1. **Database Connection Error**:
   - Check MySQL credentials in `config.php`
   - Ensure database exists
   - Verify PHP MySQL extension

2. **Form Not Submitting**:
   - Check browser console for JavaScript errors
   - Verify `backend.js` is loading
   - Check network requests in dev tools

3. **Data Not Saving**:
   - Check PHP error logs
   - Verify database permissions
   - Ensure all required fields are filled

### Debug Mode:

Add this to PHP files for debugging:
```php
ini_set('display_errors', 1);
error_reporting(E_ALL);
```
