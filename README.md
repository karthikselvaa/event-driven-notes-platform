# 🚀 Event-Driven Notes Platform

A production-grade distributed application demonstrating modern **event-driven microservices architecture** using:

* Node.js
* Apache Kafka
* Redis
* MongoDB
* MySQL
* React
* Docker

This project is designed to showcase scalable backend architecture, asynchronous communication, caching strategies, and frontend integration.

---

## 🏗 Architecture Overview

This system follows **Event-Driven Architecture (EDA)**.

### Core Services

* API Gateway (Node.js)
* Notes Service
* Worker Service (Kafka Consumer)
* Caching Layer (Redis)
* MongoDB (Document Store)
* MySQL (Relational Store)
* Apache Kafka (Event Streaming)
* React Frontend

### Flow

1. User creates a note via React UI
2. API Gateway validates and publishes event to Kafka
3. Worker consumes event
4. Data is stored in MongoDB & MySQL
5. Redis cache updated
6. UI fetches optimized response

---

## 🔄 Why Event-Driven?

* Loose coupling
* Horizontal scalability
* Asynchronous processing
* Resilience
* Easier system extension

---

## 🧠 Engineering Concepts Demonstrated

* Microservices architecture
* Event-driven communication
* Kafka producers & consumers
* Redis caching strategy
* Dual database strategy (SQL + NoSQL)
* Idempotent consumers
* Docker containerization
* Clean folder structure
* Scalable frontend architecture

---

## 🛠 Tech Stack

### Backend

* Node.js
* Express
* KafkaJS
* Redis
* MongoDB
* MySQL

### Frontend

* React
* Axios
* Modern hooks architecture

### DevOps

* Docker
* Docker Compose

---

## 🐳 Running with Docker

```bash
docker-compose up --build
```

Services exposed:

* Kafka → localhost:9092
* MongoDB → localhost:27017
* MySQL → localhost:3306
* Redis → localhost:6379
* API → localhost:3000
* React → localhost:5173

```

---

## 📦 Folder Structure

```

event-driven-notes-platform/
│
├── api-gateway/
├── notes-service/
├── worker-service/
├── frontend/
├── docker-compose.yml
└── README.md

```

---

## 📈 Scalability Strategy

- Stateless services
- Kafka-based async processing
- Redis for read performance
- DB separation for write/read optimization
- Containerized services

---

## 🧪 Future Enhancements

- Authentication & Authorization (JWT)
- Rate limiting
- Circuit breaker
- Observability (Prometheus + Grafana)
- Kubernetes deployment
- CI/CD pipeline

---

## 🎯 Purpose

This project is built for:

- System design demonstration
- Backend architecture practice
- Interview preparation
- Distributed systems learning

---

## 👨‍💻 Author

Karthikeyan Viswanathan  
Distributed Systems Enthusiast  

---
