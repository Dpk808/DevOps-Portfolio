import { ChevronDown, ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Projects = () => {
  const projects = [
    {
      title: "End-to-End Cloud Deployment of a FastAPI Application on AWS",
      description:
        "Deployed a containerized FastAPI application on AWS using ECS Fargate, with Amazon ECR, Application Load Balancer, and CloudFront for scalable and secure delivery over HTTPS. Implemented a complete CI/CD pipeline using GitHub Actions and AWS OIDC for automated image builds and pushes, with EventBridge and Lambda triggering automatic ECS deployments whenever a new image is published. Also configured auto-scaling, CloudWatch monitoring, IAM permissions, and AWS Secrets Manager for application security and reliability.",
      tags: ["AWS", "ECS Fargate", "FastAPI", "GitHub Actions", "CloudFront"],
      githubLink: "https://github.com/Dpk808/FastAPI-backend-AWS",
    },
    {
      title: "Cargo - Event-Driven CI/CD Deployment on Microsoft Azure",
      description:
        "Built an event-driven CI/CD pipeline on Microsoft Azure to automate the deployment of a containerized application to Azure Container Apps. Integrated GitHub Actions and Azure Container Registry (ACR) to automatically build and publish Docker images, with Azure Event Grid and Azure Functions triggering deployments whenever a new image is pushed. Implemented secure authentication using OIDC federated credentials, Managed Identity, and RBAC, enabling fully automated deployments without manual intervention.",
      tags: ["Azure", "GitHub Actions", "ACR", "Event Grid", "Container Apps"],
      githubLink: "https://github.com/Dpk808/End-to-End-Cargo-deployment-on-Azure",
    },
    {
      title: "End-to-End Kubernetes Deployment with NGINX & Argo CD",
      description:
        "Built and deployed a containerized full-stack application on a local Kubernetes cluster using kind, with NGINX Gateway Fabric handling path-based reverse proxy routing and Kubernetes Services distributing traffic across multiple backend replicas. Implemented Kubernetes self-healing and horizontal scaling, then integrated Argo CD and GitHub to establish a GitOps workflow, automatically synchronizing application deployments and replica changes whenever Kubernetes manifests are updated in the repository.",
      tags: ["Kubernetes", "NGINX", "Argo CD", "Kind", "GitOps"],
      githubLink: "https://github.com/Dpk808/NginX-ArgoCD-SD",
    },
    {
      title: "Cloud-Based Inventory Management Platform",
      description:
        "Developed and deployed a full-stack inventory management platform using React, FastAPI, and Supabase PostgreSQL. Containerized the backend with Docker and deployed it to Azure Container Apps through Azure Container Registry (ACR), while hosting the React frontend on Vercel. Configured environment variables, database connectivity, and CORS to establish secure communication between the frontend, backend, and database, then verified end-to-end functionality by adding products through the frontend and confirming the changes in Supabase.",
      tags: ["React", "FastAPI", "Supabase", "Azure", "Vercel"],
      githubLink: "https://github.com/Dpk808/Cloud-Based-Inventory-Management-Platform",
    },
    {
      title: "ThreatLens - AI powered SAST/DAST scanner",
      description:
        "Developed ThreatLens, an AI-powered DevSecOps vulnerability scanning platform that integrates SAST, SCA, SBOM generation, and container vulnerability scanning using Bandit, Semgrep, Syft, OSV-Scanner, and Grype. Built a one-click scanning workflow that aggregates security reports and sends them to GPT-5 Mini for AI-driven vulnerability analysis and remediation recommendations. Generated developer-friendly HTML reports containing identified vulnerabilities, risk descriptions, suggested fixes, and secure coding guidance.",
      tags: ["DevSecOps", "SAST", "DAST", "AI", "SBOM"],
      githubLink: "https://github.com/Dpk808/ThreatLens-AI-powered-SAST-DAST-scanner",
    },
    {
      title: "Secure DevSecOps Pipeline for Flask-Based Kubernetes Application",
      description:
        "Built and deployed a containerized Flask application on Kubernetes using kind, with persistent storage configured through Kubernetes PVs and PVCs. Implemented a complete observability and runtime security stack using Prometheus, Grafana, Loki, and Promtail for metrics collection, log aggregation, and visualization. Integrated Falco and Falcosidekick to detect suspicious runtime activities, forward security events to Loki, and visualize alerts through Grafana dashboards.",
      tags: ["DevSecOps", "Kubernetes", "Prometheus", "Grafana", "Falco"],
      githubLink: "https://github.com/Dpk808/Secure-DevSecOps-Pipeline-for-Flask-Based-Kubernetes-Application",
    },
    {
      title: "CI/CD Pipeline with Jenkins",
      description:
        "Implemented a CI/CD pipeline using Jenkins and GitHub Webhooks to automate build execution whenever code changes are pushed to a GitHub repository. Configured Jenkins Pipeline with Git SCM integration, GitHub credentials, and Docker Pipeline plugins to automate the build process. Used ngrok to expose the locally hosted Jenkins server and enable GitHub webhook communication, demonstrating automated, event-driven pipeline execution without manually triggering builds.",
      tags: ["Jenkins", "GitHub", "CI/CD", "Docker", "ngrok"],
      githubLink: "https://github.com/Dpk808/CI-CD-with-Jenkins-SD",
    },
    {
      title: "SonarCloud-Integrated DevSecOps Workflow",
      description:
        "Built a DevSecOps workflow integrating SonarCloud with GitHub for continuous code quality and vulnerability analysis. Automated builds, tests, and container deployments using GitHub Actions. SonarCloud provided detailed insights into maintainability, security, and code health, ensuring continuous integration and continuous security (CI + CS) within the pipeline.",
      tags: ["SonarCloud", "GitHub Actions", "Code Quality", "Security", "CI/CS"],
      githubLink: "https://github.com/Dpk808/DevSecOps-Sonarcube",
    },
    {
      title: "AI-Ops Pipeline for Anomaly Detection and Predictive Monitoring",
      description:
        "Designed an AI-Ops pipeline combining Kubernetes (Colima), Prometheus, Loki, and Grafana for anomaly detection and predictive analytics. Implemented lightweight ML models to forecast system trends and detect unusual behavior, triggering Slack alerts for proactive incident response. This project represents the fusion of AI, DevOps, and observability for intelligent operations.",
      tags: ["AI-Ops", "ML", "Anomaly Detection", "Slack", "Predictive Analytics"],
      githubLink: "https://github.com/Dpk808/AI-Ops_Slack-Alerts",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-bg">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 glow-text">
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="bg-card border-border hover:border-primary transition-all duration-300 hover:glow-effect group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <details className="group mb-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between rounded-md border border-border px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                    What I build
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <CardDescription className="mt-3 text-foreground/80 text-sm leading-relaxed">
                    {project.description}
                  </CardDescription>
                </details>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-primary/10 text-primary px-2 py-1 rounded border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {project.githubLink && project.githubLink !== "#" && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
