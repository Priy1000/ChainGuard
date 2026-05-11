# 🚀 ChainGuard — Supply Chain Delay Prediction System

ChainGuard is a machine learning-powered web application designed to predict shipment delays and provide transportation risk analysis for smarter supply chain planning.

It combines predictive analytics, REST APIs, and interactive dashboards to help analyze logistics data and support operational decision-making.

---

## 📌 Features

* Shipment delay prediction
* Transportation risk analysis
* Batch shipment evaluation
* Interactive dashboard visualizations
* JWT-based authentication
* REST API architecture
* Model monitoring dashboard

---

## 🛠 Tech Stack

### Frontend

* HTML5
* CSS3
* Vanilla JavaScript
* Chart.js

### Backend

* Python
* Flask
* Flask-JWT-Extended
* Flask-CORS
* Gunicorn

### Machine Learning

* Scikit-learn
* XGBoost
* Pandas
* NumPy

### Dataset

* SCMS Delivery History Dataset

---

## 📁 Project Structure

```plaintext
project/
├── backend/
│   ├── app.py
│   ├── routes/
│   ├── models/
│   ├── ml/
│   └── saved_models/
│
├── frontend/
│   ├── css/
│   ├── js/
│   └── pages/
│
├── data/
└── README.md
```

---

## ⚡ Quick Start

### Clone Repository

```bash
git clone https://github.com/Priy1000/ChainGuard.git
cd ChainGuard
```

---

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python app.py
```

---

### Frontend Setup

Open:

```plaintext
frontend/index.html
```

Or run:

```bash
cd frontend
python -m http.server 3000
```

---

## 🔐 Demo Access

Demo credentials:

```plaintext
Email: demo@chainguard.ai
Password: demo123
```

Demo mode provides simulated backend responses for frontend testing and interface exploration.

---

## 🧠 Machine Learning Workflow

The system processes shipment records through:

### Data Preprocessing

* Missing value handling
* Feature encoding
* Scaling and normalization

### Feature Engineering

* Weather risk scoring
* Traffic risk scoring
* Transit duration estimation
* Distance bucketing
* Temporal shipment analysis

### Model Training

The platform supports:

* Random Forest
* Logistic Regression
* XGBoost

---

## 📊 Model Evaluation

The system evaluates models using:

* Accuracy
* Precision
* Recall
* F1 Score
* Confusion Matrix
* Feature Importance Analysis

Metrics are generated dynamically during backend training using the logistics dataset.

---

## 🌐 API Endpoints

| Method | Endpoint                   | Description       |
| ------ | -------------------------- | ----------------- |
| POST   | `/api/auth/register`       | User registration |
| POST   | `/api/auth/login`          | Authentication    |
| POST   | `/api/predictions/train`   | Model training    |
| POST   | `/api/predictions/predict` | Delay prediction  |
| POST   | `/api/predictions/batch`   | Batch analysis    |
| GET    | `/api/dashboard/stats`     | Dashboard metrics |

---

## 📂 Dataset Schema

Required CSV fields:

```plaintext
order_id
shipment_date
expected_delivery_date
origin
destination
transport_mode
distance_km
weight_kg
weather_conditions
traffic_conditions
priority
delay_days
is_delayed
```

---

## 📸 Application Screenshots

### Login Interface

![Login Interface](login_page.png)

### Dashboard

![Dashboard](dashboard.png)

### Prediction Module

![Prediction Module](prediction_module.png)

### Model Analytics

![Model Analytics](model_analytics.png)

---

## 🚀 Deployment Options

### Backend

* Render
* Railway

### Frontend

* Netlify
* Vercel

---

## 🔮 Future Enhancements

* Real-time shipment tracking
* Route visualization
* Delay alert notifications
* Predictive trend forecasting
* Multi-user organizational support

---

## 👩‍💻 Author

**Priya Bheemaraj Wadawadigi**

B.E. Computer Science and Design Undergraduate

---

## 📄 License

This project is intended for academic and learning purposes.
