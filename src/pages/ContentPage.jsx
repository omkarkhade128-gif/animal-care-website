import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageLayout from "../layout/PageLayout";
import {
  pageContent,
  navGroups,
  images,
} from "../data/siteData";
import { photo } from "../components/commonFunctions/commonFunctions";

export default function ContentPage({ pageKey }) {
  console.log("pageKey", pageKey, "pageContent", pageContent[pageKey]);

  const data = pageContent[pageKey] || [
    "Welcome",
    "Helpful resources for animal lovers",
    "Explore information, practical guidance and community support for animals and the people who care for them.",
    "Explore resources",
  ];
  const [isPopUpOpen, setIsPopUpOpen] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const isBasket = pageKey === "basket";
  const isAdobe = pageKey === "animal_adoption";
  const isLogin = pageKey === "login_signup";
  const isContact = pageKey === "contact";
  const isRegister = pageKey === "register_your_animal";
  const isCharity = pageKey === "charity_help";
  const isAbout = pageKey === "about";
  const isHealth = pageKey === "health";

  const image =
    images[
      Math.abs(pageKey.split("").reduce((a, c) => a + c.charCodeAt(0), 0)) %
        images.length
    ];

  // const infoCards = isCharity || isAbout

  return (
    <PageLayout>
      <section
        className="page-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(18,45,38,.82),rgba(18,45,38,.28)),url(${photo(image)})`,
        }}
      >
        <div className="container page-hero-content">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{data?.pageName}</span>
          </div>
          <h1>{data?.pageName}</h1>
          <p>{data?.subtitle}</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container content-layout">
          <article className="content-main">
            <span className="eyebrow dark">{data?.smallText}</span>
            <h2>{data?.heading}</h2>
            <p>{data?.description}</p>

            {isBasket ? (
              <div className="empty-state">
                <span>♡</span>
                <h3>Your basket is empty</h3>
                <p>
                  {" "}
                  Browse our shop categories to discover useful pet essentials.
                </p>
                <Link className="btn-primary-custom" to="/food">
                  Explore the shop ↗
                </Link>
              </div>
            ) : isLogin ? (
              <form
                className="content-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <label>
                  Email address
                  <input type="email" required placeholder="you@example.com" />
                </label>
                <label>
                  Password
                  <input
                    type="password"
                    required
                    minLength="6"
                    placeholder="At least 6 characters"
                  />
                </label>
                <button className="btn-primary-custom">Sign in</button>
                {submitted && (
                  <p className="success-note">
                    Demo form checked. Connect an authentication service to
                    enable sign-in.
                  </p>
                )}
              </form>
            ) : isContact || isRegister ? (
              <form
                className="content-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div className="form-row">
                  <label>
                    Full name
                    <input required placeholder="Your name" />
                  </label>
                  <label>
                    Email address
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                {isRegister && (
                  <div className="form-row">
                    <label>
                      Animal name
                      <input required placeholder="Pet's name" />
                    </label>
                    <label>
                      Animal type
                      <select>
                        <option>Dog</option>
                        <option>Cat</option>
                        <option>Other</option>
                      </select>
                    </label>
                  </div>
                )}
                <label>
                  {isRegister ? "Additional details" : "How can we help?"}
                  <textarea
                    rows="4"
                    required
                    placeholder="Write your message here..."
                  />
                </label>
                <button className="btn-primary-custom">
                  {isRegister ? "Save demo details" : "Send message"} ↗
                </button>

                {submitted && (
                  <p className="success-note">
                    Thanks! The demo form validated successfully. Connect a
                    backend to receive submissions.
                  </p>
                )}
              </form>
            ) : (
              <>
                {data?.animalAdoptionData && (
                  <section className="adobe-animal">
                    <div className="container">
                      <div className="row">
                        {data?.animalAdoptionData.map((ad) => (
                          <div className="col-md-4" key={ad.id}>
                            <div className="animal-card">
                              <span>
                                <img src={ad.path} alt={ad.title} />
                              </span>
                              <div className="title">
                                {ad.title}
                                <span
                                  className="plusCircle"
                                  onClick={() => {
                                    setIsPopUpOpen(ad);
                                  }}
                                >
                                  <i className="fa-solid fa-plus"></i>
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                )}

                {data?.cardInfo && (
                  <div className="info-cards">
                    {data?.cardInfo?.map((ch) => (
                      <div>
                        <span>{ch.id}</span>
                        <h3>{ch.title}</h3>
                        <p>{ch.description}</p>
                      </div>
                    ))}
                  </div>
                )}
      
                {isCharity && <h5>Support our work</h5>}

                {isCharity && (
                  <div className="info-cards">
                    <div>
                      <h3>$10</h3>
                    </div>
                    <div>
                      <h3>$25</h3>
                    </div>
                    <div>
                      <h3>$100</h3>
                    </div>
                  </div>
                )}

                <div className="notice-box">
                  <b>A helpful reminder</b>
                  <p>
                    Every animal is different. For health concerns, urgent
                    welfare issues or specific medical advice, contact a
                    qualified veterinary professional or relevant local
                    authority.
                  </p>
                </div>

                <Link
                  className="btn-primary-custom"
                  to={
                    pageKey === "animal_adoption"
                      ? "/registration"
                      : pageKey === "food" || pageKey === "accessories"
                        ? "/basket"
                        : pageKey === "charity-help"
                          ? "/donate"
                          : "/contact"
                  }
                >
                  {data?.buttonText || "Learn more"} ↗
                </Link>
              </>
            )}
          </article>
          <aside className="content-aside">
            <img src={photo(image)} alt="Animal care" loading="lazy" />
            <h3>Keep exploring</h3>
            <p>
              More helpful resources for animals and the people who love them.
            </p>
            {navGroups
              .flatMap((g) => g.items || [{ title: g.label, path: g.path }])
              .filter((x) => x.path !== `/${pageKey}`)
              .slice(0, 6)
              .map((x) => (
                <Link key={x.path} to={x.path}>
                  {x.title}
                  <span>↗</span>
                </Link>
              ))}
          </aside>
        </div>
      </section>
      <section className="bottom-cta">
        <div className="container">
          <div>
            <span className="eyebrow">HERE FOR EVERY ANIMAL</span>
            <h2>Need a little more guidance?</h2>
            <p>Get in touch or explore more of our animal care resources.</p>
          </div>
          <Link className="btn-light-custom" to="/contact">
            Contact our team ↗
          </Link>
        </div>
      </section>

      {isPopUpOpen !== null && (
        <div className="popupWrapper">
          <div className="popModel">
            <button className="close-btn" onClick={() => setIsPopUpOpen(null)}>
              x
            </button>
            <div className="popupImg">
              <img src={isPopUpOpen?.path} alt={isPopUpOpen?.title}></img>
            </div>
            <div className="popupContent">
              <h2>{isPopUpOpen?.title}</h2>
              <div className="genInfo">
                <span>{isPopUpOpen?.gender}</span>
                <span>{isPopUpOpen?.age}</span>
              </div>
              <p>{isPopUpOpen?.description}</p>
              <Link className="btn-primary-custom" to="/registration">
                Adobe Me ↗
              </Link>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
