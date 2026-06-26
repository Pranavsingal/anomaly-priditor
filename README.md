# AI-Powered-Financial-Transaction-Anomaly-Detection-System🚀

A full-stack web application designed to track transactions and automatically detect anomalies (suspicious financial transactions) using multiple statistical and mathematical models. Built with a React frontend, Node.js/Express backend, and MySQL database.

---

## 🏗️ Architecture & Tech Stack

This project is structured as a monorepo consisting of:
*   **Frontend**: React (Create React App), Axios, CSS
*   **Backend**: Node.js, Express, MySQL (mysql2 client with promises), CORS, Dotenv
*   **Database**: MySQL for storing transaction records

---

## 📂 Project Structure

```text
anomaly priditor/
├── client/                      # React Frontend Application
│   ├── public/                  # Public assets
│   ├── src/
│   │   ├── components/
│   │   │   └── TransactionForm.js # Form component with transaction entry & method selector
│   │   ├── App.js               # Main application component
│   │   └── index.js
│   ├── package.json
│   └── README.md
├── server/                      # Node.js Express Backend API
│   ├── routes/
│   │   └── transactions.js      # REST API route handler for transactions
│   ├── utils/
│   │   └── anomalyDetector.js   # Anomaly detection helper algorithms
│   ├── .env                     # Server environment configurations
│   ├── db.js                    # Database connection script
│   ├── server.js                # API server entrypoint
│   └── package.json
├── package.json                 # Root dependencies (e.g. axios)
└── README.md                    # This common documentation file
```

---

## 🧪 Anomaly Detection Algorithms

The backend includes several selectable anomaly detection methods in [server/utils/anomalyDetector.js](file:///c:/Users/erpra/OneDrive/Desktop/work/healthkart/anomaly%20priditor/server/utils/anomalyDetector.js):

1.  **Mean Anomaly Detection (`mean`)**
    *   *Logic*: Computes the average of all existing transaction amounts.
    *   *Threshold*: Triggers an anomaly if `New Amount > Mean * 2`.
2.  **Median Anomaly Detection (`median`)**
    *   *Logic*: Computes the middle value of sorted transaction amounts.
    *   *Threshold*: Triggers an anomaly if `New Amount > Median * 2`.
3.  **Mode Anomaly Detection (`mode`)**
    *   *Logic*: Finds the most frequent transaction amount in the database.
    *   *Threshold*: Triggers an anomaly if `New Amount > Mode * 2`.
4.  **Variance Anomaly Detection (`variance`)**
    *   *Logic*: Computes the variance (spread) of existing transactions.
    *   *Threshold*: Triggers if `New Amount > Mean + Variance`.
5.  **Z-Score Anomaly Detection (`zscore`)**
    *   *Logic*: Measures how many standard deviations the new amount is from the mean.
    *   *Threshold*: Triggers an anomaly if `Z-Score > 2` (standard dev).

---

## 🔄 How It Works (Step-by-Step Flow)

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Frontend as React App (Client)
    participant Backend as Express API
    participant DB as MySQL Database
    
    User->>Frontend: Enter details & choose detection method
    Frontend->>Backend: POST /api/transactions
    activate Backend
    Backend->>DB: SELECT amount FROM transactions
    DB-->>Backend: Existing transactions dataset
    Backend->>Backend: Run selected anomaly algorithm (mean, median, mode, variance, zscore)
    Backend->>DB: INSERT INTO transactions (new details)
    DB-->>Backend: Success
    Backend-->>Frontend: { message, isAnomaly: true/false }
    deactivate Backend
    
    alt isAnomaly is true
        Frontend->>User: Show Alert: "⚠ Suspicious Transaction Detected"
    else isAnomaly is false
        Frontend->>User: Show Alert: "Transaction added successfully"
    end
```

1. **User inputs transaction details**: Through the frontend user interface in [TransactionForm.js](file:///c:/Users/erpra/OneDrive/Desktop/work/healthkart/anomaly%20priditor/client/src/components/TransactionForm.js), you input the transaction details and choose one of the statistical models (Mean, Median, Mode, Variance, or Z-Score).
2. **REST API Request**: The React client submits the form data via an HTTP `POST` request to `/api/transactions` handled by the Node.js/Express backend.
3. **Fetching Historical Data**: The backend route handler in [transactions.js](file:///c:/Users/erpra/OneDrive/Desktop/work/healthkart/anomaly%20priditor/server/routes/transactions.js) queries all existing transaction amounts from the MySQL database using `SELECT amount FROM transactions`.
4. **Evaluating Anomaly**: The server feeds the list of past amounts and the new transaction amount into the chosen detector function within [anomalyDetector.js](file:///c:/Users/erpra/OneDrive/Desktop/work/healthkart/anomaly%20priditor/server/utils/anomalyDetector.js). If the new amount exceeds the defined threshold relative to the existing dataset, `isAnomaly` is set to `true`.
5. **Database Logging**: The transaction is then recorded in the database database regardless of its anomaly status.
6. **Response & Alerting**: The backend returns a response with the anomaly assessment. If `isAnomaly` is `true`, the user gets a warning alert popup on their screen immediately.

---

## 🛠️ Database Setup

Before running the application, make sure to create the database and table.

1.  Log in to your MySQL command-line or client.
2.  Create a database named `anomaly_detector` (or match the name in your server `.env` file):
    ```sql
    CREATE DATABASE IF NOT EXISTS anomaly_detector;
    USE anomaly_detector;
    ```
3.  Create the `transactions` table using the following schema:
    ```sql
    CREATE TABLE IF NOT EXISTS transactions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        amount DECIMAL(10, 2) NOT NULL,
        category VARCHAR(255) NOT NULL,
        transaction_type VARCHAR(50) NOT NULL,
        description TEXT,
        payment_method VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    ```

---

## ⚙️ Environment Configuration

Create a `.env` file inside the [server/](file:///c:/Users/erpra/OneDrive/Desktop/work/healthkart/anomaly%20priditor/server) directory:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=anomaly_detector
```

---

## 🚀 How to Run the Application

### 1. Start the Backend Server
Navigate to the `server` directory, install packages, and start the development server:
```bash
cd server
npm install
npm run dev
```
The server will run on `http://localhost:5000` (or the configured `PORT`).

### 2. Start the Frontend Client
Navigate to the `client` directory, install packages, and start the React client:
```bash
cd client
npm install
npm start
```
The client will run on `http://localhost:3000`.

---

## 🔌 API Reference

### Add Transaction (and check anomaly)

*   **Endpoint**: `POST /api/transactions`
*   **Request Body**:
    ```json
    {
      "amount": 2500,
      "category": "Electronics",
      "transaction_type": "Expense",
      "description": "Purchased iPad",
      "payment_method": "Credit Card",
      "method": "zscore"
    }
    ```
*   **Response (Success)**:
    ```json
    {
      "message": "Transaction added successfully",
      "isAnomaly": true
    }
    ```
