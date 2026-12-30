remove these:
Logs and Metrics Visualization for Upload Server
Node.js + MongoDB on Local Kubernetes Cluster
Jenkins CI/CD Pipeline with GitHub Webhooks:
the second: Secure DevSecOps Pipeline for Flask App on Kubernetes
File Upload Server on Kubernetes


add these to the top portions:

1. End-to-End Cloud Deployment of a FastAPI Application on AWS: https://github.com/Dpk808/FastAPI-backend-AWS

Description:
Deployed a containerized FastAPI application on AWS using **ECS Fargate**, with **Amazon ECR, Application Load Balancer, and CloudFront** for scalable and secure delivery over HTTPS. Implemented a complete CI/CD pipeline using **GitHub Actions and AWS OIDC** for automated image builds and pushes, with **EventBridge and Lambda** triggering automatic ECS deployments whenever a new image is published. Also configured auto-scaling, CloudWatch monitoring, IAM permissions, and AWS Secrets Manager for application security and reliability.


2. Cargo - Event-Driven CI/CD Deployment on Microsoft Azure: https://github.com/Dpk808/End-to-End-Cargo-deployment-on-Azure

Description:
Built an event-driven CI/CD pipeline on **Microsoft Azure** to automate the deployment of a containerized application to **Azure Container Apps**. Integrated **GitHub Actions and Azure Container Registry (ACR)** to automatically build and publish Docker images, with **Azure Event Grid and Azure Functions** triggering deployments whenever a new image is pushed. Implemented secure authentication using **OIDC federated credentials**, Managed Identity, and RBAC, enabling fully automated deployments without manual intervention.


3. End-to-End Kubernetes Deployment with NGINX & Argo CD: https://github.com/Dpk808/NginX-ArgoCD-SD

Description:
Built and deployed a containerized full-stack application on a local Kubernetes cluster using **kind**, with **NGINX Gateway Fabric** handling path-based reverse proxy routing and Kubernetes Services distributing traffic across multiple backend replicas. Implemented Kubernetes self-healing and horizontal scaling, then integrated **Argo CD and GitHub** to establish a GitOps workflow, automatically synchronizing application deployments and replica changes whenever Kubernetes manifests are updated in the repository.


4. Cloud-Based Inventory Management Platform: https://github.com/Dpk808/Cloud-Based-Inventory-Management-Platform


Description:
Developed and deployed a full-stack **inventory management platform** using **React, FastAPI, and Supabase PostgreSQL**. Containerized the backend with Docker and deployed it to **Azure Container Apps** through **Azure Container Registry (ACR)**, while hosting the React frontend on **Vercel**. Configured environment variables, database connectivity, and CORS to establish secure communication between the frontend, backend, and database, then verified end-to-end functionality by adding products through the frontend and confirming the changes in Supabase.

5. ThreatLens - AI powered SAST/DAST scanner: https://github.com/Dpk808/ThreatLens-AI-powered-SAST-DAST-scanner

Description:
Developed **ThreatLens**, an AI-powered DevSecOps vulnerability scanning platform that integrates **SAST, SCA, SBOM generation, and container vulnerability scanning** using Bandit, Semgrep, Syft, OSV-Scanner, and Grype. Built a one-click scanning workflow that aggregates security reports and sends them to **GPT-5 Mini** for AI-driven vulnerability analysis and remediation recommendations. Generated developer-friendly HTML reports containing identified vulnerabilities, risk descriptions, suggested fixes, and secure coding guidance.


6. Secure DevSecOps Pipeline for Flask-Based Kubernetes Application: https://github.com/Dpk808/Secure-DevSecOps-Pipeline-for-Flask-Based-Kubernetes-Application

Description:
Built and deployed a containerized **Flask application on Kubernetes** using kind, with persistent storage configured through Kubernetes PVs and PVCs. Implemented a complete observability and runtime security stack using **Prometheus, Grafana, Loki, and Promtail** for metrics collection, log aggregation, and visualization. Integrated **Falco and Falcosidekick** to detect suspicious runtime activities, forward security events to Loki, and visualize alerts through Grafana dashboards.


7. CI/CD Pipeline with Jenkins: https://github.com/Dpk808/CI-CD-with-Jenkins-SD

Description:
Implemented a **CI/CD pipeline using Jenkins and GitHub Webhooks** to automate build execution whenever code changes are pushed to a GitHub repository. Configured Jenkins Pipeline with Git SCM integration, GitHub credentials, and Docker Pipeline plugins to automate the build process. Used **ngrok** to expose the locally hosted Jenkins server and enable GitHub webhook communication, demonstrating automated, event-driven pipeline execution without manually triggering builds.