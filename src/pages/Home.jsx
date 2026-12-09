import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageLayout from "../layout/PageLayout";

const img = (id, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const features = [
  [
    "photo-1543466835-00a7907e9de1",
    "Find your companion",
    "Thoughtful guidance to help you choose the right animal for your home.",
    "/animal-adoption",
  ],
  [
    "photo-1516734212186-a967f81ad0d7",
    "Everyday animal care",
    "Simple routines for nutrition, grooming, training and wellbeing.",
    "/animal-care",
  ],
  [
    "photo-1450778869180-41d0601e046e",
    "Make a difference",
    "Volunteer, support a shelter or help an animal in your community.",
    "/volunteer",
  ],
];

export default function Home() {
  const [breed, setBreed] = useState("");
  const [location, setLocation] = useState("Anywhere");
  const [gender, setGender] = useState("Any");
  const [slide, setSlide] = useState(0);
  const navigate = useNavigate();

  const slides = [
    {
      eyebrow: "A better world for every animal",
      title: "Big love. Little animals. Lifelong friendship.",
      text: "Discover adoption resources, practical care guides and a community that puts animal wellbeing first.",
      image: "photo-1548199973-03cce0bbc87b",
    },
    {
      eyebrow: "Care starts with understanding",
      title: "Help them live their happiest life.",
      text: "Build healthy habits and find trusted guidance for every stage of your companion’s life.",
      image: "photo-1517849845537-4d257902454a",
    },
    {
      eyebrow: "Small actions. Real impact.",
      title: "Be the reason a tail keeps wagging.",
      text: "Support rescue work, meet local volunteers and discover ways to help animals in need.",
      image: "photo-1450778869180-41d0601e046e",
    },
  ];

  const current = slides[slide];

  return (
    <PageLayout>
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(18,45,38,.82),rgba(18,45,38,.12)),url(${img(current.image, 1800)})`,
          height: "100vh",
        }}
      >
        <div className="container hero-content">
          <span className="eyebrow">{current.eyebrow}</span>
          <h1>{current.title}</h1>
          <p>{current.text}</p>
          <div className="hero-actions">
            <Link className="btn-primary-custom" to="/animal-adoption">
              Explore adoption <span>↗</span>
            </Link>
            <Link className="btn-ghost" to="/animal-care">
              Care resources
            </Link>
          </div>
          <div className="slider-controls">
            <button
              onClick={() =>
                setSlide((slide + slides.length - 1) % slides.length)
              }
              aria-label="Previous slide"
            >
              ←
            </button>
            {slides.map((s, i) => (
              <button
                key={s.title}
                className={slide === i ? "dot active" : "dot"}
                aria-label={`Show slide ${i + 1}`}
                onClick={() => setSlide(i)}
              />
            ))}
            <button
              onClick={() => setSlide((slide + 1) % slides.length)}
              aria-label="Next slide"
            >
              →
            </button>
          </div>
        </div>
        <div className="hero-note">
          <span>✦</span>
          <div>
            <b>Care changes everything</b>
            <small>For pets, people and communities</small>
          </div>
        </div>
      </section>

      <section className="search-wrap">
        <div className="container">
          <form
            className="pet-search"
            onSubmit={(e) => {
              e.preventDefault();
              navigate(
                `/find-a-dog?breed=${encodeURIComponent(breed)}&location=${encodeURIComponent(location)}&gender=${encodeURIComponent(gender)}`,
              );
            }}
          >
            <div className="search-intro">
              <span className="eyebrow dark">FIND YOUR BEST FRIEND</span>
              <h2>A new chapter starts here.</h2>
            </div>
            <label>
              Breed
              <select value={breed} onChange={(e) => setBreed(e.target.value)}>
                <option value="">All breeds</option>
                <option>Labrador</option>
                <option>Golden Retriever</option>
                <option>Beagle</option>
                <option>German Shepherd</option>
                <option>Poodle</option>
              </select>
            </label>
            <label>
              Location
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option>Anywhere</option>
                <option>London</option>
                <option>Manchester</option>
                <option>Birmingham</option>
                <option>Scotland</option>
                <option>Wales</option>
              </select>
            </label>
            <label>
              Gender
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option>Any</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </label>
            <button className="btn-primary-custom" type="submit">
              Find a dog ↗
            </button>
          </form>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow dark">
                A LITTLE HELP GOES A LONG WAY
              </span>
              <h2>Good care begins with good information.</h2>
            </div>
            <p>
              Whether you’re welcoming a pet or supporting animals in your
              community, we’re here to help you take the next step.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((f, i) => (
              <article className="feature-card" key={f[1]}>
                <Link to={f[3]} className="feature-image">
                  <img src={img(f[0], 800)} alt={f[1]} loading="lazy" />
                  <span>0{i + 1}</span>
                </Link>
                <div className="feature-copy">
                  <h3>{f[1]}</h3>
                  <p>{f[2]}</p>
                  <Link className="text-link" to={f[3]}>
                    Explore more <span>↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="split-section">
        <div className="split-image">
          <img
            src={img("photo-1544568100-847a948585b9", 1200)}
            alt="Dog enjoying time outdoors"
            loading="lazy"
          />
        </div>
        <div className="split-copy">
          <span className="eyebrow dark">HEALTHY, HAPPY, TOGETHER</span>
          <h2>They rely on us. Let’s give them our best.</h2>
          <p>
            From preventative health and enrichment to safe spaces and trusted
            support, small daily choices can make a lifetime of difference.
          </p>
          <ul>
            <li>✓ Build a routine that works for your pet</li>
            <li>✓ Know when to seek veterinary advice</li>
            <li>✓ Find support in your local community</li>
          </ul>
          <Link to="/animal-health-monitoring" className="btn-primary-custom">
            Explore wellbeing guides ↗
          </Link>
        </div>
      </section>

      <section className="community-section">
        <div className="container community-inner">
          <div>
            <span className="eyebrow">BETTER TOGETHER</span>
            <h2>Kindness is a team effort.</h2>
            <p>
              Help create a safer, kinder world for animals—one action at a
              time.
            </p>
          </div>
          <div className="community-actions">
            <Link to="/volunteer">
              Volunteer your time <span>↗</span>
            </Link>
            <Link to="/charity-help">
              Support animal charities <span>↗</span>
            </Link>
            <Link to="/our-shelters">
              Find a local shelter <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="quote-section">
        <div className="container quote-inner">
          <span className="quote-mark">“</span>
          <blockquote>
            “The bond we share with animals reminds us to be kinder, more
            patient, and more present.”
          </blockquote>
          <p>— The Animal & Care community</p>
          <div className="trust-points">
            <span>♡ Compassion first</span>
            <span>✦ Practical guidance</span>
            <span>◎ Community powered</span>
          </div>
        </div>
      </section>



    </PageLayout>
  );
}
