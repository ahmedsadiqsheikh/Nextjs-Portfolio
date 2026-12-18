"use client";

import type { FormEvent } from "react";
import { siteConfig } from "@/data/site";

export default function Contact() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert(
      "This contact form is a demo. Please contact me by email or LinkedIn."
    );
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section-title">
          <div className="section-label">Contact</div>
          <h2>
            Get In <em>Touch</em>
          </h2>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>
              Let&apos;s <span>Work</span>
              <br />
              Together
            </h3>
            <p className="contact-sub">
              Have a project in mind or want to say hello? Contact me.
            </p>

            <div className="contact-detail">
              <i className="fas fa-envelope"></i>
              <div>
                <h4>Email</h4>
                <p>
                  <a href={`mailto:${siteConfig.email}`}>
                    {siteConfig.emailLabel}
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-detail">
              <i className="fab fa-linkedin"></i>
              <div>
                <h4>LinkedIn</h4>
                <p>
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {siteConfig.linkedinLabel}
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-detail">
              <i className="fas fa-map-marker-alt"></i>
              <div>
                <h4>Location</h4>
                <p>{siteConfig.location}</p>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <div className="contact-form-wrap">
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      id="name"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      id="email"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    name="phone"
                    id="phone"
                    placeholder="Your phone number"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="feedback">Message</label>
                  <textarea
                    className="form-control"
                    name="feedback"
                    id="feedback"
                    placeholder="Write your message"
                  ></textarea>
                </div>

                <div className="form-btns">
                  <button type="submit" id="formsend">
                    <span>Send Message</span>
                  </button>
                  <button type="reset" id="formreset">
                    Clear
                  </button>
                </div>

                <p className="form-note">
                  <i className="fas fa-info-circle"></i> This is a demo form. It
                  does not send messages yet. Please contact me by email or
                  LinkedIn.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
