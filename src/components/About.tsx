const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-bg">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 glow-text">
          About Me
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-8 animate-fade-in">
            <p className="text-lg text-foreground/90 leading-relaxed mb-6">
              I'm Deepak Yadav, a Cybersecurity graduate with a Bachelor of Science in Information
              Technology from King's College and an AWS Certified Solutions Architect – Associate.
              I build secure, automated, and scalable cloud infrastructure with a focus on{" "}
              <span className="text-primary font-semibold">DevOps</span>,{" "}
              <span className="text-primary font-semibold">DevSecOps</span>, and{" "}
              <span className="text-primary font-semibold">Cloud Security</span>.
            </p>
            <p className="text-lg text-foreground/90 leading-relaxed mb-6">
              I previously worked as a Junior Cybersecurity Analyst at Raechal Enterprises,
              supporting security operations for financial-sector clients including Everest Bank,
              F1Soft, and eSewa. My experience includes vulnerability assessment, Falcon Sensor
              deployment and monitoring, and security logging and monitoring with Loki and Grafana.
            </p>
            <p className="text-lg text-foreground/90 leading-relaxed">
              I have hands-on experience with{" "}
              <span className="text-primary font-semibold">Kubernetes</span>,{" "}
              <span className="text-primary font-semibold">AWS</span>,{" "}
              <span className="text-primary font-semibold">CI/CD pipelines</span>, and security
              tools including Trivy, Snyk, Bandit, and Falco. I’m interested in DevOps, DevSecOps,
              and Cloud Security roles where I can build reliable delivery systems and integrate
              security throughout the development lifecycle.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
