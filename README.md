# 💄 Cosmetic Sales Analysis Project

## 📌 Project Overview

This project is a real-world style Data Analyst portfolio project using:

* PostgreSQL
* SQL
* Python
* Pandas
* Matplotlib

The project simulates a cosmetic sales database containing:

* 500 customers
* 10 cosmetic products
* 10,760 transaction records

The goal of this project is to perform business analysis using SQL queries and Python visualization.

---

# 🚀 Technologies Used

* Python
* PostgreSQL
* Psycopg2
* Pandas
* Matplotlib
* Jupyter Notebook

---

# 📂 Project Structure

```bash
Cosmetic-Sales-Analysis/
│
├── notebooks/
│   ├── 01_Connection.ipynb
│   ├── 02_Create_Tables.ipynb
│   └── 03_Data_Analysis.ipynb
│
├── images/
│
├── README.md
│
├── requirements.txt
│
└── .gitignore
```

---

# 📊 Database Schema

The project uses 3 relational tables:

## 1. customers

| Column      | Type               |
| ----------- | ------------------ |
| customer_id | SERIAL PRIMARY KEY |
| name        | VARCHAR            |
| city        | VARCHAR            |
| age         | INT                |

---

## 2. products

| Column       | Type               |
| ------------ | ------------------ |
| product_id   | SERIAL PRIMARY KEY |
| product_name | VARCHAR            |
| category     | VARCHAR            |
| brand        | VARCHAR            |
| price        | INT                |

---

## 3. orders

| Column      | Type               |
| ----------- | ------------------ |
| order_id    | SERIAL PRIMARY KEY |
| customer_id | INT                |
| product_id  | INT                |
| quantity    | INT                |
| order_date  | DATE               |

---

# 🔥 Analysis Performed

This project includes several business analyses:

* Total Revenue Analysis
* Best Selling Product
* Top Customer Analysis
* Sales by City
* Monthly Revenue Trend

---

# 📈 Visualization

Visualization created using Matplotlib:

* Best Selling Product Bar Chart
* Monthly Revenue Trend Line Chart
* Sales by City Chart

---

# 🎯 Business Insights

Some insights generated from this project:

* Identify top-selling cosmetic products
* Analyze customer spending behavior
* Detect top-performing cities
* Monitor monthly sales trends

---

# ▶️ How to Run

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/Cosmetic-Sales-Analysis.git
```

## 2. Install Requirements

```bash
pip install -r requirements.txt
```

## 3. Open Jupyter Notebook

```bash
jupyter notebook
```

---

# 👨‍💻 Author

Created by Joko Santoso

Aspiring Data Analyst Portfolio Project
