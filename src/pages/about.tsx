import "./about.css"; // Keep the same CSS from before

export function About() {
  return (
    <div className="about-page">
      {/* Hero Section - Beautiful e-commerce hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>About Us</h1>
          <p className="tagline">
            Curating the best products with passion and care since 2023
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="story">
        <div className="container">
          <h2>Our Story</h2>
          <div className="story-grid">
            <div className="story-text">
              <p>
                We started this store with a simple idea: make online shopping
                easy, fun, and trustworthy. Tired of cluttered sites and hidden
                fees, we built a clean space where quality products shine.
              </p>
              <p>
                Today, we hand-pick every item in our catalog to ensure it meets
                our high standards for design, durability, and value. Whether
                you're shopping for everyday essentials or something special,
                we're here to help you find it.
              </p>
            </div>
            <div className="story-image">
              <img
                src="https://imageretouchinglab.com/wp-content/uploads/2024/12/flat-lay-product-photography-ideas.webp"
                alt="Curated product showcase - flat lay style"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="mission">
        <div className="container">
          <h2>Our Mission</h2>
          <p className="mission-statement">
            To deliver exceptional products and an effortless shopping experience
            that puts customers first—every single time.
          </p>

          <div className="values-grid">
            <div className="value-card">
              <h3>Quality First</h3>
              <p>We only stock items we'd use ourselves.</p>
            </div>
            <div className="value-card">
              <h3>Transparency</h3>
              <p>No hidden fees, no surprises.</p>
            </div>
            <div className="value-card">
              <h3>Customer Happiness</h3>
              <p>Fast shipping and easy returns.</p>
            </div>
            <div className="value-card">
              <h3>Sustainability</h3>
              <p>Eco-friendly packaging whenever possible.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <div className="container">
          <h2>Meet the Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <img
                src="https://static.vecteezy.com/system/resources/thumbnails/040/136/149/small/ai-generated-diverse-group-of-people-united-teamwork-and-collaboration-concept-photo.jpg"
                alt="Diverse professional team"
              />
              <h3>Alex Rivera</h3>
              <p>Founder & CEO</p>
            </div>
            <div className="team-member">
              <img
                src="https://img.freepik.com/free-photo/authentic-small-youthful-marketing-agency_23-2150167358.jpg?semt=ais_hybrid&w=740&q=80"
                alt="Youthful marketing team"
              />
              <h3>Jamie Chen</h3>
              <p>Head of Product Curation</p>
            </div>
            <div className="team-member">
              <img
                src="https://static.vecteezy.com/system/resources/thumbnails/050/849/181/small/a-group-of-diverse-business-professionals-stand-together-in-a-modern-office-setting-they-all-look-confident-and-successful-dressed-in-smart-attire-and-smiling-warmly-at-the-camera-photo.jpg"
                alt="Confident business team"
              />
              <h3>Taylor Morgan</h3>
              <p>Customer Experience Lead</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Shop?</h2>
          <p>Browse our carefully curated collection today.</p>
          <a href="/store" className="cta-button">
            Visit the Store →
          </a>
        </div>
      </section>
    </div>
  );
}