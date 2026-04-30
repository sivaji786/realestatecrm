# Real Estate CRM Requirements Documentation

## 1. Product Overview
A comprehensive Customer Relationship Management (CRM) system built from scratch, tailored for a real estate company to manage ventures, plot sales, financial transactions, and customer relationships. The system will provide role-based access to ensure data security, privacy, and operational efficiency.

## 2. User Roles
The system will support three primary roles, each requiring their own login and tailored access:
1.  **Admin / Application Owner / CEO:** Full access to the entire system. Can manage ventures, track overall sales progress, view all transactions, oversee the sales team, and manage user accounts.
2.  **Sales Team:** Access to track ventures, manage plot availability, handle customer interactions, and process/view specific transactions within their scope.
3.  **Customer:** Limited, secure access to view their purchased/reserved plots, personal transaction history, and pending balances.

## 3. Core Modules & Features

### 3.1 Authentication & Role-Based Access Control (RBAC)
*   **Login System:** Secure login portal for all user roles.
*   **Role-Based Dashboards:** Each user will land on a personalized dashboard presenting features and data relevant to their permissions.
*   **Access Management:** Strict enforcement of data visibility and feature access based on the user's role.

### 3.2 Venture Management Module (Admin & Sales)
*   **Add Venture:** Feature for the Application Owner/Admin to create and configure a new real estate venture/project.
*   **Plot Division:** Tool to logically divide a single venture into multiple individual plots.
*   **Plot Management:** 
    *   Define specific plot details (e.g., plot number, dimensions, price).
    *   Set and update plot statuses (e.g., "Available for Sale", "Reserved", "Sold").

### 3.3 Sales & Inventory Tracking Module (Admin & Sales)
*   **Venture Tracking:** High-level monitoring of the overall status and progress of each venture.
*   **Inventory Dashboard:** Visual and tabular representations showing:
    *   Total number of plots in a venture.
    *   Count of plots sold.
    *   Count of plots available for sale.
*   **Customer Assignment:** Capability to link a sold or reserved plot directly to a customer's profile.

### 3.4 Transaction & Financial Tracking Module (Admin & Sales)
*   **Transaction History:** Log and track every individual payment made against a specific plot sale.
*   **Balance & Status Tracking:** Automatically calculate and display:
    *   Total transaction value.
    *   Amount paid to date.
    *   Pending balance.
    *   Overall payment status (e.g., "Pending", "Partially Paid", "Completed").
*   **Customer Verification:** Easy access to review customer details associated with specific plots and transactions.

### 3.5 Customer Portal Module (Customer)
*   **My Plots:** View comprehensive details of the specific plots they have purchased.
*   **My Transactions:** View a personal history of all payments made to the real estate company.
*   **Outstanding Dues:** Clear visibility into any pending balances for their respective plots.
