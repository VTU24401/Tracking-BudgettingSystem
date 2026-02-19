# XAMPP Setup Instructions for Budget Tracker

## **Step 1: Database Setup**

1. **Start XAMPP Services**
   - Launch XAMPP Control Panel
   - Start Apache and MySQL services

2. **Create Database**
   - Open phpMyAdmin (http://localhost/phpmyadmin)
   - Click "New" in left sidebar
   - Enter database name: `budget_tracker`
   - Click "Create"

3. **Import Tables**
   - Select `budget_tracker` database
   - Click "Import" tab
   - Choose `database_setup.sql` file
   - Click "Go"

## **Step 2: Project Placement**

1. **Copy Project to htdocs**
   - Navigate to `C:\xampp\htdocs\`
   - Create folder: `budget-tracker`
   - Copy ALL project files to this folder

## **Step 3: Access the Application**

1. **Open Browser**
   - Go to: `http://localhost/budget-tracker/budget-tracker.html`

## **Step 4: Test Signup**

1. **Create New Account**
   - Click "Sign up"
   - Enter name, email, password
   - Click "Create Account"

2. **Expected Results**
   - User redirected to dashboard
   - Data inserted into MySQL tables:
     - `users` table: user record
     - `budget_data` table: initialized with 0 values
     - `investments` table: 5 investment categories with 0 values

## **Troubleshooting**

### **If signup button doesn't work:**

1. **Check PHP Errors**
   - Look at Apache error log: `C:\xampp\apache\logs\error.log`
   - Check for PHP syntax errors

2. **Verify Database Connection**
   - Open `config.php`
   - Ensure database name: `budget_tracker`
   - Ensure username: `root`
   - Ensure password: (empty)

3. **Check File Permissions**
   - Ensure all PHP files are in `htdocs/budget-tracker/`
   - Ensure Apache can read files (right-click → Properties → Security)

4. **Test PHP Individually**
   - Visit: `http://localhost/budget-tracker/test_connection.php`
   - Should show "Database connection successful"

### **Common Issues:**

- **404 Error**: Files not in correct htdocs folder
- **500 Error**: PHP syntax error or database connection issue
- **Blank Page**: PHP error with display_errors disabled

## **Expected Database Structure After Signup:**

```sql
-- users table should have:
INSERT INTO users (id, name, email, password, created_at) 
VALUES (1, 'John Doe', 'john@example.com', '$2y$10$...', NOW());

-- budget_data table should have:
INSERT INTO budget_data (user_id, monthly_salary, spending_limit, savings_amount) 
VALUES (1, 0, 0, 0);

-- investments table should have:
INSERT INTO investments (user_id, category, amount) VALUES 
(1, 'mutual-funds', 0),
(1, 'fixed-deposit', 0),
(1, 'gold', 0),
(1, 'emergency-fund', 0),
(1, 'others', 0);
```

## **Verification:**

After successful signup, you should be able to:
1. Login with the created account
2. See the dashboard with user name
3. Add budget data
4. Add expenses
5. Set investment amounts
6. View all data reflected in phpMyAdmin
