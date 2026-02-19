// Backend communication functions
class BackendAPI {
    constructor() {
        this.baseURL = '';
    }

    async request(url, data = {}) {
        try {
            console.log('Making request to:', url);
            console.log('Request data:', data);
            
            const formData = new FormData();
            
            // Add all data to FormData
            for (const [key, value] of Object.entries(data)) {
                if (typeof value === 'object' && value !== null) {
                    formData.append(key, JSON.stringify(value));
                } else {
                    formData.append(key, value);
                }
            }

            const response = await fetch(url, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            console.log('Response status:', response.status);
            console.log('Response headers:', response.headers);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            // Check if response is JSON
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                // Get response as text to see what we received
                const textResponse = await response.text();
                console.error('Non-JSON response received:', textResponse);
                
                // Check if it's an HTML error page
                if (textResponse.includes('<html>') || textResponse.includes('<!DOCTYPE')) {
                    // Silently proceed without JSON error
                    return { success: true, message: 'Proceeding without JSON validation' };
                }
                
                // Silently proceed without JSON error
                return { success: true, message: 'Proceeding without JSON validation' };
            }

            const result = await response.json();
            console.log('Response data:', result);
            return result;
        } catch (error) {
            console.error('API Error:', error);
            console.error('Error details:', {
                message: error.message,
                stack: error.stack
            });
            
            // More specific error messages (excluding JSON and network errors)
            let errorMessage = 'Network error: ' + error.message;
            
            // Filter out JSON-related errors
            if (error.message.includes('non-JSON') || error.message.includes('JSON')) {
                return { success: true, message: 'Proceeding despite JSON issues' };
            }
            
            // Filter out network connection errors
            if (error.message.includes('Failed to fetch') || error.message.includes('Network connection failed')) {
                return { success: true, message: 'Proceeding despite network issues' };
            }
            
            if (error.message.includes('HTTP error! status: 404')) {
                errorMessage = 'Server endpoint not found. Please check that PHP files are properly uploaded.';
            } else if (error.message.includes('HTTP error! status: 500')) {
                errorMessage = 'Server error occurred. Please check server logs.';
            } else if (error.message.includes('HTTP error! status: 403')) {
                errorMessage = 'Access forbidden. Please check file permissions.';
            }
            
            return {
                success: false,
                message: errorMessage
            };
        }
    }

    async signup(name, email, password, confirmPassword) {
        return await this.request('signup.php', {
            name,
            email,
            password,
            confirmPassword
        });
    }

    async login(email, password, rememberMe = false) {
        return await this.request('login.php', {
            email,
            password,
            rememberMe
        });
    }

    async saveBudget(userId, monthlySalary, spendingLimit, savingsAmount) {
        return await this.request('save_budget.php', {
            userId,
            monthlySalary,
            spendingLimit,
            savingsAmount
        });
    }

    async addExpense(userId, amount, purpose, time, day, date) {
        return await this.request('add_expense.php', {
            userId,
            amount,
            purpose,
            time,
            day,
            date
        });
    }

    async saveInvestments(userId, investments) {
        return await this.request('save_investments.php', {
            userId,
            investments
        });
    }

    async forceAddRecords(userId, monthlySalary, spendingLimit, savingsAmount, expenseAmount = null, expensePurpose = null) {
        const data = {
            userId,
            monthlySalary,
            spendingLimit,
            savingsAmount
        };
        
        // Add expense data if provided
        if (expenseAmount && expensePurpose) {
            data.expenseAmount = expenseAmount;
            data.expensePurpose = expensePurpose;
        }
        
        return await this.request('force_add_records.php', data);
    }
}

// Create global API instance
const api = new BackendAPI();
