import { useState, useEffect } from 'react'
import './App.scss'


interface AccordionItemProps {
  title: string;
  icon: string;
  description: string;
  items: string[];
  footer: string;
  isOpen: boolean;
  onToggle: () => void;
  id: string;
}

function AccordionItem({ title, icon, description, items, footer, isOpen, onToggle, id }: AccordionItemProps) {
  return (
    <article className={`context-card accordion-item ${isOpen ? 'open' : ''}`}>
      <button
        className="accordion-header"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${id}`}
        id={`accordion-button-${id}`}
      >
        <div className="context-icon" aria-hidden="true">{icon}</div>
        <h3>{title}</h3>
        <span className="accordion-toggle" aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>
      <div
        id={`accordion-content-${id}`}
        className="accordion-content"
        role="region"
        aria-labelledby={`accordion-button-${id}`}
      >
        <p className="context-description">{description}</p>
        <ul className="modern-list">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <p className="context-footer">{footer}</p>
      </div>
    </article>
  );
}

function App() {
  const [openAccordions, setOpenAccordions] = useState<Set<string>>(new Set(['building']));
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('.architecture-section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const contextData = [
    {
      id: 'building',
      title: 'Building Architecture',
      icon: '🏛️',
      description: 'The original and most widely recognized form. Building architecture involves creating physical spaces for human life. It blends engineering, art, culture, and psychology.',
      items: [
        'Materials and structure (steel, timber, concrete, load-bearing systems)',
        'Spatial design (rooms, circulation, flow)',
        'Light and environment (orientation, temperature, climate)',
        'Cultural meaning (symbols, styles, historical influences)',
        'Human experience (comfort, safety, belonging, awe)'
      ],
      footer: 'From ancient temples to modern skyscrapers, building architecture is both shelter and story.'
    },
    {
      id: 'software',
      title: 'Software / Code Architecture',
      icon: '💻',
      description: 'In technology, architecture describes the foundation of a software system. It outlines how components communicate, how data moves, and how problems are divided.',
      items: [
        'Patterns like MVC, microservices, layered architecture',
        'Dependencies and interfaces',
        'Scalability and reliability',
        'Performance constraints',
        'Abstraction layers',
        'Trade-offs between complexity and clarity'
      ],
      footer: 'Just as a building needs a sound structure to stand, software needs stable architecture to grow.'
    },
    {
      id: 'information',
      title: 'Information Architecture',
      icon: '📚',
      description: 'Information architecture organizes content, navigation, and meaning so users can understand and move through information.',
      items: [
        'Taxonomies (categorizing content)',
        'Navigation systems (menus, breadcrumbs, hierarchy)',
        'Labeling systems (clear naming)',
        'Metadata and structure',
        'User mental models'
      ],
      footer: 'Information architecture turns complexity into clarity.'
    },
    {
      id: 'biological',
      title: 'Biological Architecture',
      icon: '🌿',
      description: 'In biology, architecture emerges without a designer. Cells, organs, and entire ecosystems organize themselves according to genetic, chemical, and physical rules.',
      items: [
        'Cellular architecture — membranes, organelles, pathways',
        'Skeletal architecture — structure enabling movement',
        'Plant architecture — branching patterns, root structures',
        'Ecosystem architecture — food webs, nutrient cycles'
      ],
      footer: 'Biological architecture is adaptive, evolutionary, and often more efficient than anything humans design.'
    },
    {
      id: 'organizational',
      title: 'Organizational Architecture',
      icon: '👥',
      description: 'Organizations have architecture, even without blueprints. This includes structures of authority, communication pathways, workflows, and cultural patterns.',
      items: [
        'Structures of authority (hierarchies, networks, flat structures)',
        'Communication pathways (who talks to whom, and how often)',
        'Workflows and processes',
        'Cultural patterns (rituals, norms, incentives)'
      ],
      footer: 'If building architecture moves bodies, organizational architecture moves ideas.'
    },
    {
      id: 'conceptual',
      title: 'Conceptual Architecture',
      icon: '🧠',
      description: 'Beyond physical or functional systems, architecture can describe the structure of thought.',
      items: [
        'The architecture of an argument — premise, logic, conclusion',
        'The architecture of emotion — triggers, responses, meaning',
        'The architecture of time — routines, habits, rituals',
        'The architecture of a story — arcs, pacing, motifs'
      ],
      footer: 'Architecture becomes metaphorical but remains precise: structuring parts to form meaning.'
    }
  ];

  return (
    <main className={isVisible ? 'loaded' : ''}>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      
      <header>
        <div className="header-hero-bg mt-4" aria-hidden="true"></div>
        <h1>Architecture</h1>
        <p className="subtitle">A word of structure, intention, and the human impulse to design the world.</p>
      </header>

      <div id="main-content">
        <section aria-labelledby="intro-title" className="architecture-section fade-in">
          <div className="placeholder-image placeholder-city" aria-hidden="true"></div>
          <div className="section-content">
            <h2 id="intro-title" className="visually-hidden">Introduction</h2>
            <p className="lead-text">
              "Architecture" is a word defined by its layers—its history, its forms, its metaphors, and its countless applications. At first glance it names the design of buildings, but beneath that surface lies a vast network of meanings: how we organize information, how we construct software, how ecosystems self-arrange, how ideas take shape.
            </p>
            <p>
              This page explores the word architecture itself—its origins, its transformations, and the many worlds it builds.
            </p>
          </div>
        </section>

        <section aria-labelledby="what-title" className="architecture-section fade-in">
          <div className="placeholder-image placeholder-columns" aria-hidden="true"></div>
          <div className="section-content">
            <h2 id="what-title">What Is Architecture?</h2>
            <p>
              Architecture comes from the Greek <em>arkhitekton</em> (chief builder), combining <em>arkhi-</em> (principal) and <em>tekton</em> (craftsman). Traditionally, it meant mastery over building. Over time, the word expanded into a broader definition:
            </p>
            <blockquote>
              Architecture is the deliberate structuring of elements into a meaningful whole.
            </blockquote>
            <p>
              It can refer to a physical object, a conceptual model, a system, a pattern, or even a mindset.
            </p>
            <div className="definition-grid">
              <div className="definition-item">
                <span className="definition-icon" aria-hidden="true">🏗️</span>
                <div>
                  <strong>Structure</strong>
                  <p>Things arranged with purpose</p>
                </div>
              </div>
              <div className="definition-item">
                <span className="definition-icon" aria-hidden="true">⚙️</span>
                <div>
                  <strong>Function</strong>
                  <p>The relationship between form and use</p>
                </div>
              </div>
              <div className="definition-item">
                <span className="definition-icon" aria-hidden="true">✏️</span>
                <div>
                  <strong>Design</strong>
                  <p>The intention behind choices</p>
                </div>
              </div>
              <div className="definition-item">
                <span className="definition-icon" aria-hidden="true">📊</span>
                <div>
                  <strong>Order</strong>
                  <p>The organization of complexity</p>
                </div>
              </div>
              <div className="definition-item">
                <span className="definition-icon" aria-hidden="true">🔗</span>
                <div>
                  <strong>Relationship</strong>
                  <p>How parts interact</p>
                </div>
              </div>
            </div>
            <p className="definition-conclusion">
              Because these concepts are universal, the word easily extends beyond buildings into nearly any domain that deals with complexity.
            </p>
          </div>
        </section>

        <section aria-labelledby="contexts-title" className="architecture-section fade-in">
          <div className="placeholder-image placeholder-network" aria-hidden="true"></div>
          <div className="section-content">
            <h2 id="contexts-title">One Word, Many Structures</h2>
            <p className="section-intro">
              Architecture gains new meaning every time it enters a new discipline. Each field uses the same fundamental idea—intentional structure—but adapts it to its materials, challenges, and goals.
            </p>
            <div className="context-grid" role="list">
              {contextData.map((context) => (
                <AccordionItem
                  key={context.id}
                  id={context.id}
                  title={context.title}
                  icon={context.icon}
                  description={context.description}
                  items={context.items}
                  footer={context.footer}
                  isOpen={openAccordions.has(context.id)}
                  onToggle={() => toggleAccordion(context.id)}
                />
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="visual-title" className="architecture-section fade-in visual-section">
          <div className="section-content">
            <h2 id="visual-title">Architecture Across Domains</h2>
            <p className="section-intro">A visual representation of how architecture manifests across different fields:</p>
            <div className="domain-chart" role="img" aria-label="Bar chart showing relative complexity of architecture across different domains">
              <div className="chart-item" style={{'--chart-value': '100%'} as React.CSSProperties}>
                <div className="chart-bar">
                  <span className="chart-label">Physical Buildings</span>
                  <div className="chart-fill" style={{ maxWidth: '100%' }}></div>
                </div>
              </div>
              <div className="chart-item" style={{'--chart-value': '95%'} as React.CSSProperties}>
                <div className="chart-bar">
                  <span className="chart-label">Software Systems</span>
                  <div className="chart-fill" style={{ maxWidth: '75%' }}></div>
                </div>
              </div>
              <div className="chart-item" style={{'--chart-value': '90%'} as React.CSSProperties}>
                <div className="chart-bar">
                  <span className="chart-label">Information</span>
                  <div className="chart-fill" style={{ maxWidth: '60%' }}></div>
                </div>
              </div>
              <div className="chart-item" style={{'--chart-value': '85%'} as React.CSSProperties}>
                <div className="chart-bar">
                  <span className="chart-label">Biological Systems</span>
                  <div className="chart-fill" style={{ maxWidth: '40%' }}></div>
                </div>
              </div>
              <div className="chart-item" style={{'--chart-value': '80%'} as React.CSSProperties}>
                <div className="chart-bar">
                  <span className="chart-label">Organizations</span>
                  <div className="chart-fill" style={{ maxWidth: '30%' }}></div>
                </div>
              </div>
              <div className="chart-item" style={{'--chart-value': '75%'} as React.CSSProperties}>
                <div className="chart-bar">
                  <span className="chart-label">Abstract Concepts</span>
                  <div className="chart-fill" style={{ maxWidth: '20%' }}></div>
                </div>
              </div>
            </div>
            <p className="chart-note">* Relative representation of architectural complexity across domains</p>
          </div>
        </section>

        <section aria-labelledby="personal-title" className="architecture-section fade-in">
          <div className="placeholder-image placeholder-blueprint" aria-hidden="true"></div>
          <div className="section-content">
            <h2 id="personal-title">What Architecture Means to Me</h2>
            <div className="personal-content">
              <p>
                Architecture feels like the underlying pattern behind how I understand the world. Whether designing interfaces, writing code, or organizing thoughts, I'm drawn to structure: how pieces connect to form something coherent.
              </p>
              <p>
                Architecture becomes a language for clarity, intention, and creativity—a way to navigate complexity and make sense of it.
              </p>
              <p className="personal-insight">
                For me, the word is not static. It is a lens, a toolkit, and a reminder that good things—systems, objects, habits—are built thoughtfully, layer by layer.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="words-title" className="architecture-section fade-in">
          <div className="placeholder-image placeholder-sketch" aria-hidden="true"></div>
          <div className="section-content">
            <h2 id="words-title">Words That Grow From Architecture</h2>
            <div className="derivatives-grid">
              <div className="derivative">
                <h3>Architect</h3>
                <p>A designer, builder, or creator of structures—literal or metaphorical.</p>
              </div>
              <div className="derivative">
                <h3>Architectural</h3>
                <p>Relating to structure, form, or design. Used beyond buildings: architectural patterns, architectural decisions.</p>
              </div>
              <div className="derivative">
                <h3>Architecting</h3>
                <p>A modern verb (mainly in tech) meaning to design complex systems. Its usage reflects how the word evolved to fit new domains.</p>
              </div>
              <div className="derivative">
                <h3>Architecture as a Metaphor</h3>
                <p>
                  Expressions like:<br />
                  <em>the architecture of memory,<br />the architecture of trust,<br />the architecture of a workflow</em><br />
                  show just how deeply the concept of structure is embedded in human thinking.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="process-title" className="architecture-section fade-in process-section">
          <div className="placeholder-image placeholder-landscape" aria-hidden="true"></div>
          <div className="section-content">
            <h2 id="process-title">Making Architecture</h2>
            <p className="section-intro">
              Every form of architecture, whether concrete or abstract, follows familiar phases:
            </p>
            <div className="process-timeline">
              <div className="timeline-item">
                <div className="timeline-number">1</div>
                <div className="timeline-content">
                  <h4>Defining purpose</h4>
                  <p>Understanding what needs to be built and why</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-number">2</div>
                <div className="timeline-content">
                  <h4>Understanding context</h4>
                  <p>Analyzing constraints, resources, and environment</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-number">3</div>
                <div className="timeline-content">
                  <h4>Sketching structure</h4>
                  <p>Creating initial designs and blueprints</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-number">4</div>
                <div className="timeline-content">
                  <h4>Iterating</h4>
                  <p>Refining and improving through cycles</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-number">5</div>
                <div className="timeline-content">
                  <h4>Testing</h4>
                  <p>Validating functionality and performance</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-number">6</div>
                <div className="timeline-content">
                  <h4>Refining</h4>
                  <p>Polishing details and optimizing</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-number">7</div>
                <div className="timeline-content">
                  <h4>Communicating</h4>
                  <p>Documenting and sharing the design</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-number">8</div>
                <div className="timeline-content">
                  <h4>Maintaining</h4>
                  <p>Evolving and adapting over time</p>
                </div>
              </div>
            </div>
            <p className="process-conclusion">
              To architect something is to shape complexity into coherence.
            </p>
          </div>
        </section>

        <section aria-labelledby="conclusion-title" className="architecture-section fade-in">
          <div className="placeholder-image placeholder-urban" aria-hidden="true"></div>
          <div className="section-content">
            <h2 id="conclusion-title">A Word That Shapes Worlds</h2>
            <p className="lead-text">
              Architecture extends far beyond buildings. It names a universal human and natural tendency: to arrange, to organize, to structure.
            </p>
            <p>
              It appears in cities, software, ecosystems, families, thoughts, and stories.
            </p>
            <p className="conclusion-final">
              Wherever something is intentionally or naturally arranged, architecture reveals itself—quietly defining how we move, think, and live.
            </p>
          </div>
        </section>
      </div>

      <footer>
        <small>
          &copy; {new Date().getFullYear()} Architecture Research Project.
        </small>
      </footer>
    </main>
  );
}

export default App;
