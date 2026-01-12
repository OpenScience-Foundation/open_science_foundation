'use client';

import { useEffect, useRef } from 'react';

interface Project {
  title: string;
  category: string;
  field: string;
  tagline: string;
  lead: string;
  startDate: string;
  website: string;
  websiteUrl?: string;
  description: string;
  science: Array<{ citation: string }>;
}

export default function Projects() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    cardsRef.current.forEach((card) => {
      if (card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease-out';
        observer.observe(card);
      }
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  const projects: Project[] = [
    {
      title: 'TwinHub @ Etherlaken',
      category: 'Open Data',
      field: 'Digital Health & Translational Science',
      tagline: 'Creating a physical place to experience, explore, and understand one\'s digital health twin.',
      lead: 'Prof. Robin Wilkening, PhD',
      startDate: '10/2025',
      website: 'etherlaken.com',
      websiteUrl: 'https://etherlaken.com',
      description: 'This open infrastructure project creates a physical place where people can directly encounter and experience their digital health twin. It is designed as an immersive on-site environment that makes the concept of a digital twin tangible, interactive, and understandable. The focus lies on experience, dialogue, and learning at the interface of humans and their digital representation.',
      science: [
        { citation: 'Zhang K, et al. Concepts and applications of digital twins in healthcare and medicine. <em>Patterns</em>. 2024;5(8):101028.' },
        { citation: 'Khoshfekr Rudsari H, et al. Digital twins in healthcare: a comprehensive review and future directions. <em>Front Digit Health</em>. 2025;7:1633539.' },
        { citation: 'Katsoulakis E, et al. Digital twins for health: a scoping review. <em>NPJ Digit Med</em>. 2024;7(1):77.' },
        { citation: 'Gilbert S, et al. Citizen data sovereignty is key to wearables and wellness data reuse for the common good. <em>npj Digit. Med.</em> 2024;7:27.' }
      ]
    },
    {
      title: 'Digital Twin in Medicine',
      category: 'Open Data & Collaboration',
      field: 'Precision Medicine & Data Science',
      tagline: 'Advancing a dynamic, generalized human digital twin powered by deep phenotyping and decentralized data architectures.',
      lead: 'Prof. Robin Wilkening, PhD',
      startDate: '09/2025',
      website: 'TBD',
      description: 'This research project is aimed at building a generalized, dynamic digital twin of the human body. It integrates deep phenotyping, longitudinal biomedical data, and advanced computational modeling, with a strong focus on data privacy, security, and decentralized storage. The project seeks to simulate health and disease across the human lifespan and to provide the scientific foundation for a new paradigm of predictive, preventive, and precision medicine.',
      science: [
        { citation: 'Engel GL. The need for a new medical model: a challenge for biomedicine. <em>Science</em>. 1977;196(4286):129-36.' },
        { citation: 'Haring R, Wallaschofski H. Diving through the "-omics": the case for deep phenotyping and systems epidemiology. <em>OMICS</em>. 2012;16(5):231-234.' },
        { citation: 'Iqbal JD, et al. A consensus statement on the use of digital twins in medicine. <em>NPJ Digit Med</em>. 2025;8(1):484.' },
        { citation: 'De Domenico M, et al. Challenges and opportunities for digital twins in precision medicine from a complex systems perspective. <em>NPJ Digit Med</em>. 2025;8(1):37.' },
        { citation: 'Emmert-Streib F, et al. The role of digital twins in P4 medicine: A paradigm for modern healthcare. <em>NPJ Digit Med</em>. 2025;8(1):735.' }
      ]
    },
    {
      title: 'Open Microscope Hardware - OpenUC2',
      category: 'Open Hardware & Reproducibility',
      field: 'Microscopy, Biophysics',
      tagline: 'Promoting open-source optical microscopy, enabling global education, access, collaboration, and automated infrastructure.',
      lead: 'Martin Etzrodt, PhD',
      startDate: '12/2025',
      website: 'openuc2.com',
      websiteUrl: 'https://openuc2.com/',
      description: 'We advocate for open hardware solutions in optical imaging and microscopy. We particularly support in this project the OpenUC2 platform\'s modular and fully open-source ecosystem. This approach delivers state-of-the-art automated microscopy education about microscopy and technology to scientists worldwide. It includes empowerment of scientists without direct access to the technology and collaborative research through remote-controlled instruments, collaborative infrastructure, and open lab automation hardware—transforming how research communities share resources, protocols, and discoveries across institutional and geographic boundaries.',
      science: [
        { citation: 'Tholen MME, et al. Open Microscopy in Challenge-Based Learning. <em>Biophysicist</em>. 2025;6(2):97-109.' },
        { citation: 'Diederich B, et al. A versatile and customizable low-cost 3D-printed open standard for microscopic imaging. <em>Nat Commun</em>. 2020;11:5979.' },
        { citation: 'Diederich B, et al. UC2-ESP: A general-purpose framework for open-source microscopy control. <em>arXiv</em>. 2025;2510.22552.' }
      ]
    },
    {
      title: 'Biophoton Lab',
      category: 'Open Data, Open Hardware',
      field: 'Biophysics',
      tagline: 'Developing ultra-sensitive photon detection, to study biological light emissions as health biomarkers.',
      lead: 'Martin Etzrodt, PhD',
      startDate: '11/2025',
      website: 'etherlaken.com',
      websiteUrl: 'https://etherlaken.com',
      description: 'This research initiative is pioneering the creation of advanced detection setups to perform measurements and interpret biological light emission for basic research and precision medicine by harnessing ultra-sensitive single-photon detection technologies capable of measuring 1-3.000 photons/cm²/s from organisms. We are supporting research in ultra-weak photon emissions from biological systems as potential biomarkers for physiological stability, stress states, and early disease processes.',
      science: [
        { citation: 'Gurwitsch A. Die Natur des spezifischen Erregers der Zellteilung. <em>Archiv für mikroskopische Anatomie und Entwicklungsmechanik</em>. 1923;100:11-40.' },
        { citation: 'Babcock NS. Open quantum systems theory of ultraweak ultraviolet photon emissions: Revisiting Gurwitsch\'s onion experiment. <em>Computational and Structural Biotechnology Journal</em>. 2024;26:78-91.' },
        { citation: 'Salari V, et al. Imaging ultraweak photon emission from living and dead mice and from plants under stress. <em>J Phys Chem Lett</em>. 2025;16:4354-4362.' },
        { citation: 'Van Wijk R. Light in Shaping Life: Biophotons in Biology and Medicine. Geldermalsen: Meluna Research; 2014.' }
      ]
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <h2 className="section-title">Projects</h2>
      <p className="section-intro">
        Our work focuses on building the foundations of open, reproducible, and accessible science 
        through flagship projects and strategic collaborations. We provide grants and support to 
        projects that advance open research practices.
      </p>
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="project-card"
          >
            <div className="project-header">
              <h3>{project.title}</h3>
              <div className="project-meta">
                <span className="project-category">{project.category}</span>
                <span className="project-field">{project.field}</span>
              </div>
            </div>
            
            <p className="project-tagline">{project.tagline}</p>
            
            <div className="project-details">
              <p><strong>Project lead:</strong> {project.lead}</p>
              <p><strong>Start date:</strong> {project.startDate}</p>
              <p><strong>Website:</strong> {
                project.websiteUrl ? (
                  <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer">{project.website}</a>
                ) : (
                  project.website
                )
              }</p>
            </div>
            
            <p className="project-description">{project.description}</p>
            
            <details className="project-science">
              <summary>The Science Behind</summary>
              <ul>
                {project.science.map((item, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: item.citation }} />
                ))}
              </ul>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
