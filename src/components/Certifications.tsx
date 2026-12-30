import { useEffect, useState } from "react";
import { Award, Trophy, Flame, ExternalLink } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { Slider } from "@/components/ui/slider";

import KK_AWS from "../../Certificates/Kodekloud-Trainings/KK_100_Days_of_AWS.png";
import KK_AZURE from "../../Certificates/Kodekloud-Trainings/KK_100_Days_of_Azure.png";
import KK_ANSIBLE from "../../Certificates/Kodekloud-Trainings/KK_Ansible_Level1.png";
import KK_DOCKER from "../../Certificates/Kodekloud-Trainings/KK_Docker_Level1.png";
import AWS_SOLUTIONS_ARCHITECT from "../../Certificates/Certs/Solutions-Architect-Associate.png";
import CISCO_ETHICAL_HACKER from "../../Certificates/Certs/Cisci-Ethical-Hacker.png";
import JAVA_MASTERY from "../../Certificates/Certs/Java-Mastery.png";
import CPP_MASTERY from "../../Certificates/Certs/C++-Mastery.png";
import C_MASTERY from "../../Certificates/Certs/C-Mastery.png";
import CLOUDQUEST_PRACTITIONER from "../../Certificates/Cloudquest-Badges/Cloudquest-Cloud-Practitioner.png";
import CLOUDQUEST_DATA from "../../Certificates/Cloudquest-Badges/Cloudquest-Data-Analytics.png";
import CLOUDQUEST_GENAI_ARCHITECT from "../../Certificates/Cloudquest-Badges/Cloudquest-Generative-AI-Architect.png";
import CLOUDQUEST_GENAI_PRACTITIONER from "../../Certificates/Cloudquest-Badges/Cloudquest-Generative-ai-Practitioner.png";
import CLOUDQUEST_ML from "../../Certificates/Cloudquest-Badges/Cloudquest-Machine-Learning.png";
import CLOUDQUEST_NETWORKING from "../../Certificates/Cloudquest-Badges/Cloudquest-Networking.png";
import CLOUDQUEST_SECURITY from "../../Certificates/Cloudquest-Badges/Cloudquest-Security.png";
import CLOUDQUEST_SERVERLESS from "../../Certificates/Cloudquest-Badges/Cloudquest-Serverless-Developer.png";
import CLOUDQUEST_SOLUTIONS_ARCHITECT from "../../Certificates/Cloudquest-Badges/Cloudquest-Solutions-Architect.png";

const Certifications = () => {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [carouselSnap, setCarouselSnap] = useState(0);

  useEffect(() => {
    if (!carouselApi) return;

    const updateSelectedSnap = () => setCarouselSnap(carouselApi.selectedScrollSnap());
    updateSelectedSnap();
    carouselApi.on("select", updateSelectedSnap);
    carouselApi.on("reInit", updateSelectedSnap);

    return () => {
      carouselApi.off("select", updateSelectedSnap);
      carouselApi.off("reInit", updateSelectedSnap);
    };
  }, [carouselApi]);

  const professionalCertifications = [
    {
      title: "AWS Solutions Architect - Associate",
      img: AWS_SOLUTIONS_ARCHITECT,
      url: "http://cp.certmetrics.com/amazon/en/public/verify/credential/63a80cd0c1af446aab65fef33f73e24b",
    },
    {
      title: "Cisco Ethical Hacker",
      img: CISCO_ETHICAL_HACKER,
      url: "https://www.credly.com/badges/c9f6cc3e-06e3-4981-b8ee-bbcfb3c43079",
    },
    {
      title: "Become a Java Master",
      img: JAVA_MASTERY,
      url: "https://programiz.pro/certificates/9F992B2790DB",
    },
    {
      title: "Become a C++ Master",
      img: CPP_MASTERY,
      url: "https://programiz.pro/certificates/2EB28420E8A5",
    },
    {
      title: "Become a C Master",
      img: C_MASTERY,
      url: "https://programiz.pro/certificates/EBC8554B13E5",
    },
  ];

  const kodekloudChallenges = [
    {
      title: "AWS & Cloud",
      icon: "☁️",
      achievements: [
        { name: "50 Days AWS Challenge", completed: true },
        { name: "50 Days Azure Challenge", completed: true },
      ],
    },
    {
      title: "Infrastructure & Automation",
      icon: "⚙️",
      achievements: [
        { name: "Ansible Level 1 Challenge", completed: true },
        { name: "Ansible Level 2 Challenge", completed: true },
        { name: "40 Days Terraform Challenge", completed: true },
      ],
    },
    {
      title: "DevOps",
      icon: "🚀",
      achievements: [
        { name: "100 Days of DevOps", completed: true },
      ],
    },
  ];

  // KodeKloud certificate images and verification URLs (from Certificates/devops_certificates.md)
  const kodekloudCerts = [
    {
      title: "100 Days of Cloud (Azure)",
      img: KK_AZURE,
      url: "https://engineer.kodekloud.com/certificate-verification/5b191531-bc69-48c1-9d7f-1a30691529de",
    },
    {
      title: "100 Days of Cloud (AWS)",
      img: KK_AWS,
      url: "https://engineer.kodekloud.com/certificate-verification/94b224fe-de95-4b49-87a7-174a3e6aae8c",
    },
    {
      title: "Ansible - Level 1",
      img: KK_ANSIBLE,
      url: "https://engineer.kodekloud.com/certificate-verification/c936729e-8066-4e76-8ccd-3eaa82de50cd",
    },
    {
      title: "Docker - Level 1",
      img: KK_DOCKER,
      url: "https://engineer.kodekloud.com/certificate-verification/3dc2584a-ae09-4f1c-9967-b24578c63d15",
    },
  ];

  const cloudquestBadges = [
    { title: "Cloud Practitioner", img: CLOUDQUEST_PRACTITIONER },
    { title: "Data Analytics", img: CLOUDQUEST_DATA },
    { title: "Generative AI Architect", img: CLOUDQUEST_GENAI_ARCHITECT },
    { title: "Generative AI Practitioner", img: CLOUDQUEST_GENAI_PRACTITIONER },
    { title: "Machine Learning", img: CLOUDQUEST_ML },
    { title: "Networking", img: CLOUDQUEST_NETWORKING },
    { title: "Security", img: CLOUDQUEST_SECURITY },
    { title: "Serverless Developer", img: CLOUDQUEST_SERVERLESS },
    { title: "Solutions Architect", img: CLOUDQUEST_SOLUTIONS_ARCHITECT },
  ];

  return (
    <section id="certifications" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 glow-text">
          Certifications & Achievements
        </h2>

        {/* Professional Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8 flex items-center justify-center gap-2">
            <Award className="text-primary w-6 h-6" />
            Professional Certifications
          </h3>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {professionalCertifications.map((certificate, index) => (
                <a
                  key={certificate.title}
                  href={certificate.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-card border border-border rounded-lg overflow-hidden shadow-sm flex flex-col hover:border-primary transition-all duration-300 hover:glow-effect animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-white p-2 h-56 flex items-center justify-center">
                    <img
                      src={certificate.img}
                      alt={certificate.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="text-sm font-semibold">{certificate.title}</h4>
                    <p className="text-xs text-foreground/70 mt-1 inline-flex items-center gap-1">
                      View verification
                      <ExternalLink className="w-3 h-3" />
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* KodeKloud Challenges */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-8 flex items-center justify-center gap-2">
            <Flame className="text-orange-500 w-6 h-6" />
            KodeKloud Challenges
          </h3>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {kodekloudChallenges.map((category, index) => (
                <div
                  key={category.title}
                  className="bg-gradient-to-br from-card to-card/80 border border-primary/30 rounded-lg p-6 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 animate-fade-in"
                  style={{ animationDelay: `${(index + professionalCertifications.length) * 0.1}s` }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-4xl">{category.icon}</span>
                    <h3 className="text-lg font-semibold text-primary">{category.title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {category.achievements.map((achievement) => (
                      <li key={achievement.name} className="flex items-start gap-3">
                        <Trophy className="text-yellow-500 w-5 h-5 mt-0.5 flex-shrink-0" />
                        <span className="text-sm font-medium text-foreground">{achievement.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* KodeKloud Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-6">KodeKloud Certifications</h3>
          <p className="text-center text-sm text-foreground/80 mb-6">Click a certificate to open the verification link.</p>

          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {kodekloudCerts.map((certificate) => (
              <a
                key={certificate.title}
                href={certificate.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-card border border-border rounded-lg overflow-hidden shadow-sm flex flex-col"
              >
                <div className="bg-white p-2 h-56 flex items-center justify-center">
                  <img src={certificate.img} alt={certificate.title} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-semibold">{certificate.title}</h4>
                  <p className="text-xs text-foreground/70 mt-1">View verification</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Cloudquest Badges */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-6">
            <a
              href="https://www.credly.com/users/deepak-yadav.46a25d0e/badges/credly"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary transition-colors"
            >
              Cloudquest Badges
              <ExternalLink aria-hidden="true" className="h-2.5 w-2.5 opacity-70" />
            </a>
          </h3>

          <Carousel
            opts={{ align: "start", containScroll: "trimSnaps" }}
            setApi={setCarouselApi}
            aria-label="Cloudquest badges"
            className="w-full mx-auto"
          >
            <CarouselContent className="cursor-grab active:cursor-grabbing">
              {cloudquestBadges.map((badge) => (
                <CarouselItem key={badge.title} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/5">
                  <div className="bg-gradient-to-br from-card to-card/80 border border-primary/30 rounded-lg overflow-hidden shadow-sm">
                    <div className="p-2 h-56 flex items-center justify-center">
                      <img src={badge.img} alt={badge.title} className="h-full w-full object-contain" />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <Slider
            min={0}
            max={Math.max((carouselApi?.scrollSnapList().length ?? 1) - 1, 1)}
            step={1}
            value={[carouselSnap]}
            onValueChange={([snap]) => carouselApi?.scrollTo(snap)}
            aria-label="Scroll through Cloudquest badges"
            className="badge-carousel-slider mx-auto mt-6 max-w-xs"
          />
          <p className="mt-3 text-center text-xs text-foreground/60">Drag or swipe to explore more badges</p>
        </div>

      </div>
    </section>
  );
};

export default Certifications;
