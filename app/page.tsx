import Image from 'next/image';
import ContactForm from './ContactForm';
import Interactive from './Interactive';

export default function HomePage() {
  return (
    <>
      {/* ============== NAVIGATION ============== */}
      <header className="nav" id="nav">
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label="Waveful Digital Platforms — home">
            <Image
              src="/waveful_logo_dark.png"
              alt="Waveful Digital Platforms"
              width={180}
              height={120}
              className="brand-logo brand-logo-dark"
              priority
            />
            <Image
              src="/waveful_logo_light.png"
              alt=""
              aria-hidden="true"
              width={180}
              height={120}
              className="brand-logo brand-logo-light"
            />
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#platforms">Platforms</a>
            <a href="#services">Services</a>
            <a href="#technology">Technology</a>
            <a href="#markets">Markets</a>
            <a href="#about">About</a>
          </nav>

          <a href="#contact" className="btn btn-sm">
            Get in touch
          </a>

          <button
            className="nav-toggle"
            aria-label="Menu"
            aria-expanded="false"
            aria-controls="mobile-menu"
            id="navToggle"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
        <div className="mobile-menu" id="mobile-menu" hidden>
          <a href="#platforms">Platforms</a>
          <a href="#services">Services</a>
          <a href="#technology">Technology</a>
          <a href="#markets">Markets</a>
          <a href="#about">About</a>
          <a href="#contact" className="btn">
            Get in touch
          </a>
        </div>
      </header>

      <main id="top">
        {/* ============== HERO ============== */}
        <section className="hero">
          <div className="hero-video-wrap" aria-hidden="true">
            <video
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              poster="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80"
            >
              <source src="https://cdn.coverr.co/videos/coverr-data-flow-on-an-screen-2633/1080p.mp4" type="video/mp4" />
              <source src="https://cdn.pixabay.com/video/2023/04/24/159644-820000368_large.mp4" type="video/mp4" />
            </video>
            <div className="hero-overlay"></div>
            <div className="hero-grid"></div>
          </div>

          <div className="container hero-inner">
            <div className="eyebrow reveal" data-delay="0">
              <span className="dot"></span>
              <span>Waveful Digital Platforms</span>
            </div>

            <h1 className="hero-title reveal" data-delay="120">
              Building the <em>next wave</em>
              <br />
              of digital platforms,
              <br />
              marketplaces &amp; <span className="grad">AI-powered</span> apps.
            </h1>

            <p className="hero-sub reveal" data-delay="260">
              Waveful Digital develops, operates and scales modern digital platforms across business
              services, communities, lifestyle, education and specialist verticals — connecting
              people, data, services and opportunities in a smarter way.
            </p>

            <div className="hero-cta reveal" data-delay="380">
              <a href="#platforms" className="btn btn-primary">
                Explore our platforms
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a href="#contact" className="btn btn-ghost">
                Start a conversation
              </a>
            </div>

            <div className="hero-stats reveal" data-delay="520">
              <div className="stat">
                <div className="stat-num">6+</div>
                <div className="stat-label">Platform categories</div>
              </div>
              <div className="stat">
                <div className="stat-num">AI-ready</div>
                <div className="stat-label">Cloud-native architecture</div>
              </div>
              <div className="stat">
                <div className="stat-num">End-to-end</div>
                <div className="stat-label">Strategy to operation</div>
              </div>
            </div>
          </div>

          <a href="#promise" className="scroll-hint" aria-label="Scroll">
            <span></span>
          </a>
        </section>

        {/* ============== PROMISE / INTRO STRIP ============== */}
        <section className="promise" id="promise">
          <div className="container">
            <div className="promise-grid">
              <div className="promise-label">
                <span className="vlabel">Our Promise</span>
              </div>
              <div className="promise-text">
                <p className="lede">
                  We create digital platforms that{' '}
                  <span className="hl">
                    connect people, data, services and opportunities
                  </span>{' '}
                  in a smarter way — designed with product thinking, built on cloud-native
                  architecture, and enhanced with practical AI.
                </p>
                <div className="promise-pills">
                  <span className="pill">Platform-first thinking</span>
                  <span className="pill">Flexible product model</span>
                  <span className="pill">AI-ready architecture</span>
                  <span className="pill">Commercial focus</span>
                </div>
              </div>
            </div>
          </div>
          <div className="wave-divider" aria-hidden="true">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
              <path
                d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </section>

        {/* ============== PLATFORM PORTFOLIO ============== */}
        <section className="section dark" id="platforms">
          <div className="container">
            <header className="section-head">
              <div className="kicker">
                <span className="kicker-num">01</span>
                <span>Platform Portfolio</span>
              </div>
              <h2 className="section-title">
                One brand, a <em>portfolio</em> of digital ventures.
              </h2>
              <p className="section-sub">
                Waveful Digital is a flexible umbrella — each platform serves a focused market while
                sharing common technology, cloud infrastructure, design principles and security
                practices.
              </p>
            </header>

            <div className="platform-grid">
              <article className="card">
                <div
                  className="card-img"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80')",
                  }}
                ></div>
                <div className="card-body">
                  <div className="card-tag">Marketplaces</div>
                  <h3>Digital Marketplace Platforms</h3>
                  <p>
                    Connect buyers, service providers, professionals, suppliers and communities
                    through searchable listings, profiles, workflows, bookings, messaging and
                    payments.
                  </p>
                </div>
              </article>

              <article className="card card-feature">
                <div
                  className="card-img"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80')",
                  }}
                ></div>
                <div className="card-body">
                  <div className="card-tag accent">AI</div>
                  <h3>AI-Powered Applications</h3>
                  <p>
                    Applications that use artificial intelligence for recommendations, automation,
                    content generation, analysis, personalisation and decision support.
                  </p>
                </div>
              </article>

              <article className="card">
                <div
                  className="card-img"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1200&q=80')",
                  }}
                ></div>
                <div className="card-body">
                  <div className="card-tag">Communities</div>
                  <h3>Specialist Community Platforms</h3>
                  <p>
                    Niche platforms for communities with shared interests — learning, hobbies,
                    tourism, wildlife, lifestyle, local services or professional networks.
                  </p>
                </div>
              </article>

              <article className="card">
                <div
                  className="card-img"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80')",
                  }}
                ></div>
                <div className="card-body">
                  <div className="card-tag">Workflow</div>
                  <h3>Business Workflow Platforms</h3>
                  <p>
                    Cloud-based applications that streamline requests, approvals, quoting,
                    invoicing, support, compliance, onboarding and operational processes.
                  </p>
                </div>
              </article>

              <article className="card">
                <div
                  className="card-img"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80')",
                  }}
                ></div>
                <div className="card-body">
                  <div className="card-tag">Knowledge</div>
                  <h3>Knowledge &amp; Information Portals</h3>
                  <p>
                    Structured platforms that help users discover trusted content, guides,
                    directories, insights, educational resources and location-based information.
                  </p>
                </div>
              </article>

              <article className="card">
                <div
                  className="card-img"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80')",
                  }}
                ></div>
                <div className="card-body">
                  <div className="card-tag">Mobile</div>
                  <h3>Mobile App Ventures</h3>
                  <p>
                    Mobile-first applications for consumers, professionals and industry groups —
                    supported by cloud APIs, analytics and secure user management.
                  </p>
                </div>
              </article>
            </div>

            {/* Example streams */}
            <div className="streams">
              <h3 className="streams-title">Example product streams</h3>
              <div className="streams-grid">
                <div className="stream">
                  <div className="stream-ico">🌏</div>
                  <h4>Travel &amp; destination platforms</h4>
                  <p>Digital guides, local content, booking pathways, itineraries and partner listings.</p>
                </div>
                <div className="stream">
                  <div className="stream-ico">🦜</div>
                  <h4>EveryBird-style specialist apps</h4>
                  <p>
                    AI-assisted identification, care information, user profiles, history,
                    location-based info and community features.
                  </p>
                </div>
                <div className="stream">
                  <div className="stream-ico">⚙️</div>
                  <h4>IT marketspace platforms</h4>
                  <p>
                    Connecting businesses with technology professionals, consultants, support
                    services and managed offerings.
                  </p>
                </div>
                <div className="stream">
                  <div className="stream-ico">✨</div>
                  <h4>AI utility apps</h4>
                  <p>
                    Focused applications that solve everyday or business problems with automation
                    and intelligent workflows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============== SERVICES ============== */}
        <section className="section" id="services">
          <div className="container">
            <header className="section-head">
              <div className="kicker">
                <span className="kicker-num">02</span>
                <span>Services &amp; Capabilities</span>
              </div>
              <h2 className="section-title">
                End-to-end, from <em>idea</em> to operation.
              </h2>
              <p className="section-sub">
                Product strategy, design, engineering, cloud, integration, analytics and ongoing
                support — under one roof.
              </p>
            </header>

            <div className="svc-grid">
              <div className="svc">
                <div className="svc-num">01</div>
                <h3>Digital Product Strategy</h3>
                <p>Product discovery, platform concept definition, business model planning, roadmaps, feature prioritisation and MVP planning.</p>
              </div>
              <div className="svc">
                <div className="svc-num">02</div>
                <h3>Platform Design &amp; UX</h3>
                <p>User journeys, wireframes, interface design, brand-aligned layouts, content structure and customer experience optimisation.</p>
              </div>
              <div className="svc">
                <div className="svc-num">03</div>
                <h3>Marketplace Development</h3>
                <p>Listings, profiles, search, workflows, messaging, bookings, subscriptions, commissions and partner management features.</p>
              </div>
              <div className="svc">
                <div className="svc-num">04</div>
                <h3>AI App Development</h3>
                <p>AI-assisted content generation, recommendations, image analysis, document processing, chatbots and intelligent data workflows.</p>
              </div>
              <div className="svc">
                <div className="svc-num">05</div>
                <h3>Cloud &amp; DevOps</h3>
                <p>Cloud architecture, hosting, CI/CD pipelines, monitoring, backups, security hardening, scalability and deployment automation.</p>
              </div>
              <div className="svc">
                <div className="svc-num">06</div>
                <h3>API &amp; Integration</h3>
                <p>Payments, maps, identity, CRM, email, calendar, messaging, analytics, third-party data and enterprise system integrations.</p>
              </div>
              <div className="svc">
                <div className="svc-num">07</div>
                <h3>Data &amp; Analytics</h3>
                <p>Dashboards, user behaviour insights, operational reporting, platform metrics, marketplace analytics and growth reporting.</p>
              </div>
              <div className="svc">
                <div className="svc-num">08</div>
                <h3>Support &amp; Operations</h3>
                <p>Application support, incident management, platform administration, security updates, performance and continuous enhancement.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============== TECHNOLOGY ============== */}
        <section className="section tech" id="technology">
          <div className="tech-bg" aria-hidden="true"></div>
          <div className="container">
            <div className="tech-grid">
              <div className="tech-left">
                <div className="kicker">
                  <span className="kicker-num">03</span>
                  <span>Technology Foundation</span>
                </div>
                <h2 className="section-title">
                  Built on a <em>secure, scalable</em> cloud-native foundation.
                </h2>
                <p className="section-sub">
                  Waveful platforms are engineered for both consumer-scale and enterprise-grade
                  workloads — modern APIs, containerised deployment, hardened security, and AI
                  services woven in where they create real value.
                </p>
                <a href="#contact" className="btn btn-primary">
                  Discuss your architecture
                </a>
              </div>

              <ul className="tech-list">
                <li>
                  <div className="tech-ico">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <h4>Web &amp; mobile applications</h4>
                    <p>Responsive user experiences across every device class.</p>
                  </div>
                </li>
                <li>
                  <div className="tech-ico">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M3 16a4 4 0 014-4 5 5 0 019.6-1.5A4 4 0 0119 18H7a4 4 0 01-4-2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h4>Cloud-native architecture</h4>
                    <p>Modern APIs and containerised deployment patterns.</p>
                  </div>
                </li>
                <li>
                  <div className="tech-ico">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h4>Security &amp; access control</h4>
                    <p>Authentication, RBAC, audit logging and data protection by design.</p>
                  </div>
                </li>
                <li>
                  <div className="tech-ico">
                    <svg viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
                      <path
                        d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4>AI-enabled services</h4>
                    <p>Automation, recommendations, content intelligence, image &amp; document analysis.</p>
                  </div>
                </li>
                <li>
                  <div className="tech-ico">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M8 7H6a3 3 0 000 6h2M16 7h2a3 3 0 010 6h-2M8 10h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <h4>Integration-ready APIs</h4>
                    <p>Payments, maps, communications, analytics and third-party systems.</p>
                  </div>
                </li>
                <li>
                  <div className="tech-ico">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M3 12h4l3-7 4 14 3-7h4"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4>Monitoring &amp; operations</h4>
                    <p>Performance tuning, backup strategy and continuous improvement.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============== MARKETS ============== */}
        <section className="section" id="markets">
          <div className="container">
            <header className="section-head">
              <div className="kicker">
                <span className="kicker-num">04</span>
                <span>Target Markets</span>
              </div>
              <h2 className="section-title">
                Intentionally <em>broad</em>. Deliberately focused.
              </h2>
              <p className="section-sub">
                Waveful supports multiple digital product streams without being locked into a
                single industry.
              </p>
            </header>

            <div className="market-table">
              <div className="market-row market-head">
                <div>Market segment</div>
                <div>Opportunity</div>
              </div>
              <div className="market-row">
                <div><strong>Small &amp; medium businesses</strong></div>
                <div>Workflow platforms, customer portals, service marketplaces and automation tools.</div>
              </div>
              <div className="market-row">
                <div><strong>Communities &amp; niche groups</strong></div>
                <div>Specialist apps, information portals, member platforms and digital engagement tools.</div>
              </div>
              <div className="market-row">
                <div><strong>Professional services</strong></div>
                <div>Expert marketplaces, lead generation platforms, booking systems and collaboration tools.</div>
              </div>
              <div className="market-row">
                <div><strong>Education &amp; training</strong></div>
                <div>Learning tools, study apps, content platforms and AI-assisted knowledge products.</div>
              </div>
              <div className="market-row">
                <div><strong>Lifestyle &amp; consumer</strong></div>
                <div>Mobile applications, local discovery platforms, information services and personalised digital experiences.</div>
              </div>
              <div className="market-row">
                <div><strong>Enterprise partners</strong></div>
                <div>White-label platforms, integration projects and custom digital platform development.</div>
              </div>
            </div>
          </div>
        </section>

        {/* ============== WHY WAVEFUL ============== */}
        <section className="section why">
          <div className="container">
            <header className="section-head">
              <div className="kicker">
                <span className="kicker-num">05</span>
                <span>Why Waveful</span>
              </div>
              <h2 className="section-title">Five reasons teams choose us.</h2>
            </header>

            <div className="why-grid">
              <div className="why-card">
                <div className="why-num">01</div>
                <h3>Platform-first thinking</h3>
                <p>The focus isn&apos;t just on building apps — it&apos;s on creating scalable digital ecosystems that compound value over time.</p>
              </div>
              <div className="why-card">
                <div className="why-num">02</div>
                <h3>Flexible product model</h3>
                <p>One brand can support multiple ventures, partner platforms and niche applications without compromise.</p>
              </div>
              <div className="why-card">
                <div className="why-num">03</div>
                <h3>AI-ready architecture</h3>
                <p>Platforms enhanced with automation, intelligent recommendations and AI-assisted workflows from day one.</p>
              </div>
              <div className="why-card">
                <div className="why-num">04</div>
                <h3>Commercial focus</h3>
                <p>Designed with subscriptions, commissions, lead generation, partner revenue or licensing in mind — not as an afterthought.</p>
              </div>
              <div className="why-card">
                <div className="why-num">05</div>
                <h3>Backed by Onsys Pty Ltd</h3>
                <p>Established technology delivery, ongoing support capability and deep cloud &amp; software expertise underpin everything we ship.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============== ENGAGEMENT MODELS ============== */}
        <section className="section dark engage" id="about">
          <div className="container">
            <header className="section-head">
              <div className="kicker">
                <span className="kicker-num">06</span>
                <span>Engagement Models</span>
              </div>
              <h2 className="section-title">
                Four ways to <em>work</em> with us.
              </h2>
            </header>

            <div className="engage-grid">
              <div className="engage-card">
                <h3>Owned Platform Development</h3>
                <p>Waveful builds and operates its own digital platforms and apps as branded product ventures.</p>
              </div>
              <div className="engage-card">
                <h3>Partner Platform Development</h3>
                <p>We collaborate with business partners to design, build and operate platforms for specific industries.</p>
              </div>
              <div className="engage-card">
                <h3>White-Label Platforms</h3>
                <p>Reusable platform foundations customised for clients, associations, communities or regional operators.</p>
              </div>
              <div className="engage-card">
                <h3>Custom Digital Solutions</h3>
                <p>End-to-end design and development of digital platforms, marketplaces, portals, SaaS products and AI applications.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============== CONTACT / CTA ============== */}
        <section className="section contact" id="contact">
          <div className="container">
            <div className="contact-card">
              <div className="contact-bg" aria-hidden="true"></div>
              <div className="contact-inner">
                <div className="contact-text">
                  <div className="kicker light">
                    <span className="kicker-num">07</span>
                    <span>Let&apos;s talk</span>
                  </div>
                  <h2 className="section-title light">
                    Have an idea worth <em>building</em>?
                  </h2>
                  <p>
                    From early-stage concepts to enterprise-grade rollouts, we&apos;d love to hear
                    what you&apos;re working on. Get in touch and a member of our team will reach
                    back within one business day.
                  </p>

                  <ul className="contact-list">
                    <li>
                      <span className="ci">📍</span>
                      <div>
                        <strong>Australian office</strong>
                        Level 3, 480 Collins Street, Melbourne, VIC 3000
                      </div>
                    </li>
                    <li>
                      <span className="ci">📞</span>
                      <div>
                        <strong>Phone</strong>
                        <a href="tel:1800431416">1800 431 416</a>
                      </div>
                    </li>
                    <li>
                      <span className="ci">✉️</span>
                      <div>
                        <strong>Email</strong>
                        <a href="mailto:sales@onsys.com.au">sales@onsys.com.au</a>
                      </div>
                    </li>
                    <li>
                      <span className="ci">🏢</span>
                      <div>
                        <strong>Parent company</strong>
                        Onsys Pty Ltd · ABN 49 602 081 005
                      </div>
                    </li>
                  </ul>
                </div>

                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============== FOOTER ============== */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <a href="#top" className="brand" aria-label="Waveful Digital Platforms — home">
              <Image
                src="/waveful_logo_dark.png"
                alt="Waveful Digital Platforms"
                width={180}
                height={120}
                className="brand-logo"
              />
            </a>
            <p>
              Building the next wave of digital platforms, marketplaces and AI-powered applications
              for modern businesses and communities.
            </p>
          </div>

          <div className="footer-cols">
            <div>
              <h5>Platform</h5>
              <a href="#platforms">Portfolio</a>
              <a href="#services">Services</a>
              <a href="#technology">Technology</a>
            </div>
            <div>
              <h5>Company</h5>
              <a href="#markets">Markets</a>
              <a href="#about">Engagement</a>
              <a href="#contact">Contact</a>
            </div>
            <div>
              <h5>Contact</h5>
              <a href="mailto:sales@onsys.com.au">sales@onsys.com.au</a>
              <a href="tel:1800431416">1800 431 416</a>
              <span>Melbourne, Australia</span>
            </div>
          </div>
        </div>

        <div className="footer-base">
          <div className="container">
            <span>
              © <span id="yr"></span> Waveful Digital Platforms · A business name of Onsys Pty Ltd
              · ABN 49 602 081 005
            </span>
            <span className="footer-tag">The next wave of practical digital innovation.</span>
          </div>
        </div>
      </footer>

      <Interactive />
    </>
  );
}
