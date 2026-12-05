
<div align="center">

# 🏠 MessMate
### Smart Hostel & Campus Support Portal

**Making Hostel Life Better with AWS**

[![AWS](https://img.shields.io/badge/Powered%20by-AWS-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white)](https://aws.amazon.com/)
[![Project](https://img.shields.io/badge/Project-MessMate-blue?style=for-the-badge)]()
[![Challenge](https://img.shields.io/badge/AWS%20ShipIt%20Challenge-Winner-success?style=for-the-badge)]()

🏆 **Winner – IIT Bombay Techfest × AWS ShipIt Challenge**

</div>

---

## 📌 About the Project

MessMate is a cloud-based hostel and campus support portal designed to simplify everyday student needs.

It provides a centralized platform where students can submit mess feedback, report Wi-Fi connectivity issues, and request room cleaning services.

The platform also includes an admin dashboard to monitor feedback and manage student requests efficiently.

## ✨ Key Features

| Feature | Description |
|---|---|
| 🍽️ Mess Feedback | Submit ratings and comments about food taste, hygiene and quality. |
| 📶 Wi-Fi Complaints | Report Wi-Fi connectivity issues. |
| 🧹 Room Cleaning | Submit room cleaning requests. |
| 📋 My Requests | View submitted hostel requests. |
| 🛠️ Admin Dashboard | Monitor feedback and update request statuses. |

---

## 🏗️ AWS Cloud Architecture

<div align="center">

### MessMate – Serverless Architecture

</div>

```mermaid
flowchart TD
    A["🎓 Students & Admin"] --> B["🌐 MessMate Web Application"]

    B --> C["☁️ Amazon CloudFront"]
    C --> D["🪣 Amazon S3<br/>Frontend Hosting"]

    B --> E["🔗 Amazon API Gateway<br/>POST | GET | PATCH"]
    E --> F["⚡ AWS Lambda<br/>Python Backend"]
    F --> G[("🗄️ Amazon DynamoDB<br/>MessMateRequests")]

    G --> F
    F --> E
    E --> B

    style A fill:#172554,color:#fff,stroke:#60A5FA
    style B fill:#1E3A8A,color:#fff,stroke:#93C5FD
    style C fill:#075985,color:#fff,stroke:#38BDF8
    style D fill:#166534,color:#fff,stroke:#86EFAC
    style E fill:#92400E,color:#fff,stroke:#FCD34D
    style F fill:#6B21A8,color:#fff,stroke:#D8B4FE
    style G fill:#991B1B,color:#fff,stroke:#FCA5A5
```

### 🔄 Request Processing Flow

1. Students access the MessMate web application.
2. Amazon CloudFront delivers frontend content stored in Amazon S3.
3. Amazon API Gateway receives student requests.
4. AWS Lambda processes requests using Python.
5. Amazon DynamoDB stores feedback and service request information.
6. Admins can retrieve requests and update their statuses.

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- AWS Lambda

### AWS Cloud Services
- Amazon S3
- Amazon CloudFront
- Amazon API Gateway
- Amazon DynamoDB

---

## 📸 Project Screenshots

Screenshots of the AWS implementation and project are available here:

📂 **[View Project Screenshots](screenshots/)**

---

## 🎥 Project Demo

<div align="center">

### Watch MessMate in Action

[▶️ Click Here to Watch the Demo Video](https://drive.google.com/file/d/1DAJg1_F9rDq2KuA2-jEb56V4zaN61bk-/view?usp=sharing)

</div>

---

## 💡 What I Learned

- Building a cloud-based web application using AWS.
- Integrating frontend applications with REST APIs.
- Implementing backend processing using AWS Lambda.
- Storing and retrieving application data using DynamoDB.
- Understanding serverless architecture.
- Connecting multiple AWS services to build a practical solution.

---

## 🏆 Achievement

**Winner – IIT Bombay Techfest × AWS ShipIt Challenge**

Built MessMate as part of the challenge, applying AWS cloud services to solve everyday hostel and campus support problems.

---

## 👩‍💻 Developer

**Lathika S**

Computer Science and Engineering  
Panimalar Engineering College

- GitHub: [@Lathika-319](https://github.com/Lathika-319)
- Project Repository: [MessMate](https://github.com/Lathika-319/MessMate)

---

<div align="center">

### ❤️ Built with curiosity, creativity and AWS.

**MessMate – Making Hostel Life Better!**

</div>
