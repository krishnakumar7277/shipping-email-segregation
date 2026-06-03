# 🚢 Shipping Email Segregation System

## 📌 Project Overview

Shipping Email Segregation System is a web-based application that automatically classifies shipping-related emails into different categories and extracts important information from them.

The system helps shipping companies reduce manual work by automatically identifying:

* Tonnage Emails
* Cargo VC Emails
* Cargo TC Emails

The extracted information is stored in MongoDB and displayed on a dashboard.

---

## 🚀 Features

### 1. Email Classification

Automatically classifies emails into:

* TONNAGE
* CARGO_VC
* CARGO_TC

---

### 2. Data Extraction

#### TONNAGE

Extracts:

* Vessel Name
* Vessel Size (DWT)
* Open Port

Example:

MV BLUE STAR DWT 38000 OPEN GABES TUNISIA

Output:

* Vessel Name: BLUE STAR
* Vessel Size: 38000
* Open Port: GABES TUNISIA

---

#### CARGO VC

Extracts:

* Cargo Name
* Loading Port
* Discharge Port
* Laycan

---

#### CARGO TC

Extracts:

* Account Name
* Delivery Port
* Redelivery Port
* Duration

---

### 3. Dashboard

Displays:

* Total Emails
* Total Tonnage Emails
* Total Cargo VC Emails
* Total Cargo TC Emails

---

### 4. Search System

Users can search emails using:

* Vessel Name
* Cargo Name
* Port Name

---

### 5. Vessel-Cargo Matching Engine

Matches:

* Vessel Open Port
* Cargo Loading Port

and suggests suitable vessel-cargo combinations.

---

## 🛠 Technology Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas / MongoDB Compass

---

## 📂 Project Structure

shipping-email-segregation/

├── frontend/

│ ├── index.html

│ ├── style.css

│ └── script.js

│

├── backend/

│ ├── config/

│ ├── controllers/

│ ├── models/

│ ├── routes/

│ ├── utils/

│ ├── .env

│ ├── server.js

│ └── package.json

│

└── README.md

---

## ⚙ Installation

### Clone Repository

git clone <repository-url>

### Backend Setup

cd backend

npm install

### Environment Variables

Create .env file

PORT=5000

MONGO_URI=your_mongodb_connection_string

### Start Backend

npm run dev

### Start Frontend

Open frontend/index.html in browser

---

## 📸 Sample Input

### TONNAGE

MV BLUE STAR DWT 38000 OPEN GABES TUNISIA

### CARGO VC

15000 MTS COAL

LOAD PORT : GABES

DISCHARGE PORT : INDIA

LAYCAN : JULY

### CARGO TC

ACC ABC SHIPPING

DELIVERY GABES

REDELIVERY INDIA

DURATION 30 DAYS

---

## 📊 Future Enhancements

* AI-Based Email Classification
* NLP Email Processing
* OCR for PDF Emails
* User Authentication
* Advanced Matching Algorithm
* Analytics Dashboard

---

## 👨‍💻 Developed By

Krishna Gupta

Summer Internship Project 2026

Shipping Email Segregation & Data Extraction System
