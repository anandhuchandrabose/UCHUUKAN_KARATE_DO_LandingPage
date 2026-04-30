import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Transition from "../components/Transition/Transition";
import ParallaxImage from "../components/ParallaxImage/ParallaxImage";
import "./Home.css";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis } from "lenis/react";
import { Globe, Trophy, Target, Sparkles } from "lucide-react";
import { HeroSection } from "@/components/ui/hero-section-2";
import { InteractiveImageAccordion } from "@/components/ui/interactive-image-accordion";
import { motion, type Variants } from "framer-motion";

const Home: React.FC = () => {
  useLenis(() => {
    // optional scroll handling
  });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const trigger = ScrollTrigger.create({
      trigger: ".mix-tape",
      start: "top bottom",
      end: "bottom bottom",
      onUpdate: (self) => {
        gsap.set(".strip", {
          x: self.progress * 300,
        });
      },
    });

    return () => {
      trigger.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 80 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: "easeOut" },
    },
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.12,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  return (
    <ReactLenis root>
      <div className="page home">
        <section className="hero">
          <div className="hero-img">
            <ParallaxImage src="src/assets/bg/homekarate.png" alt="" />
          </div>

          <div className="hero-header">
            <p className="subheading">Attingal Karate</p>
            <h1>
              UCHUUKAN
              <br /> KARATE DO
            </h1>
            <p>
              A New-Age Martial Arts System for Personal Growth and Social
              Wellness
            </p>
            <div className="stickers">
              <img src="/stickers.png" alt="stickers" />
            </div>
            <div className="hero-actions flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="hero-cta inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-red-700"
              >
                Get in touch
              </Link>
              <Link
                to="/signin"
                className="hero-login inline-flex items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-white/90 hover:text-red-700"
              >
                Log in
              </Link>
            </div>
          </div>

          <div className="news-article">
            <div className="news-article-title">
              <p className="primary">
                Belt Test: 2025 <br /> on 15th December
              </p>
            </div>
            <div className="news-article-info">
              <p>15.12.2025</p>
              <p>Latest Updates</p>
            </div>
          </div>
        </section>

        <motion.section
          className="credibility"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <motion.div
            className="credibility-partners"
            variants={itemVariants}
          >
            <div className="credibility-partners-label">Trusted by:</div>
            <div className="credibility-partners-logos">
              {["Logoipsum", "KARATECO", "ZenSpark", "dojo.lab", "Kinetic"].map(
                (label) => (
                  <span key={label} className="credibility-logo">
                    {label}
                  </span>
                )
              )}
            </div>
          </motion.div>

          <motion.div
            className="credibility-benefits"
            variants={staggerContainer}
          >
            <motion.div
              className="credibility-benefits-intro"
              variants={itemVariants}
            >
              <span className="credibility-benefits-eyebrow">Benefits</span>
              <h2 className="credibility-benefits-title">
                A New-Age Martial Arts System for Personal Growth and Social Wellness
              </h2>
              <p className="credibility-benefits-subtitle">
                UCHUUKAN KARATE DO is a progressive and transformative Karate training system founded by Sensei Sambath V in 2008. A senior instructor of the esteemed Alan Thilak Karate School International, Sambath V developed Uchuukan after years of training in traditional Shito-Ryu Karate under the direct guidance of Dai Sensei Moses Thilak, a legendary figure who brought Kenei Mabuni, the son of Shito-Ryu founder Kenwa Mabuni, to India and other Alan Thilak Karate school masters.<br/> <br/>

Through intensive martial arts practice and philosophical study, Sambath V realized that while Karate styles may differ in body language, their core principles are fundamentally unified. Recognizing the individuality of body movement, he believed that enforcing a rigid, uniform style often suppresses the natural growth and performance potential of each practitioner.<br/>

UCHUUKAN KARATE DO is thus built on the belief that Karate must evolve beyond stylistic boundaries and focus on personal development, mental clarity, physical freedom, and practical self-awareness. <br/>

UCHUUKAN KARATE DO acknowledges this social transformation. While it still honors Karate&apos;s roots in self-defense, its primary focus today is personal growth—helping individuals build:
              </p>
            </motion.div>
            <motion.div
              className="credibility-benefits-grid"
              variants={staggerContainer}
            >
              {benefitItems.map((item) => (
                <motion.article
                  key={item.title}
                  className="credibility-benefit-card"
                  variants={itemVariants}
                >
                  <div className="credibility-benefit-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
        </motion.section>

        <motion.section
          className="overview"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={sectionVariants}
        >
          <motion.div className="overview-copy" variants={staggerContainer}>
            <motion.div className="overview-heading" variants={itemVariants}>
              <span className="overview-eyebrow">Perspective</span>
              <h2>Integration of Karate with Modern Disciplines</h2>
              <p>
                UCHUUKAN KARATE DO integrates traditional martial principles with modern educational psychology, sports science, and human development philosophies. <br/> It also opens up career pathways in:
              </p>
            </motion.div>

            <motion.ol
              className="overview-list"
              variants={staggerContainer}
            >
              {overviewItems.map((item) => (
                <motion.li key={item.number} variants={itemVariants}>
                  <span className="overview-list-index">
                    {item.number.toString().padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ol>

            <motion.a
              className="overview-cta"
              href="#discover"
              variants={itemVariants}
            >
              Discover More
            </motion.a>
          </motion.div>
          <motion.div className="overview-visual" variants={itemVariants}>
            <img
              src="https://images.unsplash.com/photo-1603479439780-e190bed9f313?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=991"
              alt="Karate podium blocks symbolizing progress"
              loading="lazy"
            />
          </motion.div>
        </motion.section>

        <motion.section
          className="testimonial"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={sectionVariants}
        >
          <motion.div className="testimonial-visual" variants={itemVariants}>
            <img
              src="https://images.unsplash.com/photo-1611121786740-0cfbab1b0823?auto=format&fit=crop&w=900&q=80"
              alt="Balanced stone sculpture"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            className="testimonial-content"
            variants={staggerContainer}
          >
            <motion.div className="testimonial-quote" variants={itemVariants}>
              UCHUUKAN KARATE DO is a progressive and transformative Karate training system founded by Sensei Sambath V in 2008. A senior instructor of the esteemed Alan Thilak Karate School International, Sambath V developed Uchuukan after years of training in traditional Shito-Ryu Karate under the direct guidance of Dai Sensei Moses Thilak, a legendary figure who brought Kenei Mabuni, the son of Shito-Ryu founder Kenwa Mabuni, to India and other Alan Thilak Karate school masters
            </motion.div>
            <motion.div className="testimonial-author" variants={itemVariants}>
              <p className="testimonial-name">Sensei Sambath V</p>
              <p className="testimonial-role">Head Coach, UCHUUKAN KARATE DO </p>
            </motion.div>
          </motion.div>
        </motion.section>

        <HeroSection
          className="mt-[-1px]"
          logo={{
            text: "UCHUUKAN KARATE DO",
            url: "/6537946.jpg",
            alt: "Uchuukan Karate Do Logo",
          }}
          slogan="Attingal • Kerala • Since 2008"
          title={
            <span className="font-semibold text-[clamp(3rem,7vw,4.8rem)] leading-[1.05] tracking-tight">
              Attingal Karate Team – The Institutional Backbone
            </span>
          }
          subtitle="Founded and registered under the Travancore-Cochin Literary, Scientific and Charitable Societies Act, the Attingal Karate Team serves as the official welfare and administrative body of UCHUUKAN KARATE DO. It is open to all Uchuukan practitioners through a nominal annual membership fee of ₹200"
          callToAction={{ text: "Join the dojo", href: "#contact" }}
          backgroundImage="https://images.unsplash.com/photo-1603479439780-e190bed9f313?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=991"
          backgroundAlt="Karate practitioner preparing for kata"
          contactInfo={{
            website: "uchuukan.com",
            phone: "+91 9745 436 818",
            address: "Attingal, Kerala",
          }}
        />
      </div>

      <motion.section
        className="credibility1"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={sectionVariants}
      >
        <motion.div
          className="credibility-benefits1"
          variants={staggerContainer}
        >
          <motion.div
            className="credibility-benefits-intro1"
            variants={itemVariants}
          >
            <span className="credibility-benefits-eyebrow">Training Hub</span>
            <h2 className="credibility-benefits-title">
              Swasthiya Fitness Space
            </h2>
            <p className="credibility-benefits-subtitle">
              To provide international-standard training, Sambath V, with the
              support of friends, founded Swasthiya Fitness Space, with the
              motto: &quot;Space for Mind-Body Harmony.&quot; It acts as the training
              headquarters of the Attingal Karate Team and offers a high-quality
              facility for: Karate training, Fitness development, Instructor
              training and Educational seminars
            </p>
          </motion.div>
          <motion.div className="overview-visual1" variants={itemVariants}>
            <img
              src="https://images.unsplash.com/photo-1603479439780-e190bed9f313?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=991"
              alt="Karate podium blocks symbolizing progress"
              loading="lazy"
            />
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.section
        className="achievements"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={{
          hidden: { opacity: 0, y: 60 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        }}
      >
        <div className="achievements-heading">
          <span className="achievements-eyebrow">Achievements &amp; Growth</span>
          <h2>Seventeen Years of Relentless Progress</h2>
          <p>
            UCHUUKAN KARATE DO and the Attingal Karate Team continue to expand
            their footprint, mentoring instructors and empowering students
            across Kerala. We have produced champions at district, state,
            national, and international levels.
          </p>
        </div>
        <motion.ul
          className="achievements-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.2,
              },
            },
          }}
        >
          {achievementStats.map((item) => (
            <motion.li
              key={item.title}
              className="achievements-card"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: "easeOut" },
                },
              }}
            >
              <span className="achievements-number">{item.value}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.li>
          ))}
        </motion.ul>
      </motion.section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={sectionVariants}
      >
        <InteractiveImageAccordion
          className="bg-white"
          eyebrow="Commissions"
          title="Organizational Structure and Sub-Committees"
          description="Attingal Karate Team maintains specialized commissions to keep programs efficient, transparent, and future-ready."
          items={accordionItems}
        />
      </motion.section>

      <motion.section
        id="contact"
        className="contact-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <motion.div className="contact-inner" variants={staggerContainer}>
          <motion.div className="contact-info" variants={itemVariants}>
            <span className="contact-eyebrow">Connect</span>
            <h2>Train with Uchuukan Karate Do</h2>
            <p>
              Whether you want to enrol, collaborate, or host a seminar, our
              team in Attingal is ready to guide you. Reach out and experience
              disciplined practice, mindful conditioning, and community-driven
              martial arts.
            </p>
            <dl className="contact-details">
              <div>
                <dt>Call</dt>
                <dd>
                  <a href="tel:+919745436818">+91 9745 436 818</a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:hello@uchuukan.com">hello@uchuukan.com</a>
                </dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>Attingal Karate Team HQ, Swasthiya Fitness Space</dd>
              </div>
            </dl>
            <a href="#contact" className="contact-cta">
              Book an Intro Session
            </a>
          </motion.div>
          <motion.div className="contact-map" variants={itemVariants}>
            <div className="map-frame">
              <iframe
                title="UCHUUKAN KARATE DO Location"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3937.4517926205744!2d76.8177744750481!3d8.688216593744704!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05fb2b6d6e88ff%3A0x9299a8f805d5d286!2sAttingal%2C%20Kerala!5e0!3m2!1sen!2sin!4v1717478400000"
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.section
        className="dojo-wordmark"
        aria-label="Attingal Karate wordmark"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={sectionVariants}
      >
        <motion.span variants={itemVariants}>Attingal Karate</motion.span>
      </motion.section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-eyebrow">UCHUUKAN KARATE DO</span>
            <p>
              Building confident, compassionate martial artists through
              mindful coaching, structured progression, and a community-first
              ethos since 2008.
            </p>
          </div>
          <div className="footer-columns">
            <div>
              <h3>Visit</h3>
              <ul>
                <li>Swasthiya Fitness Space</li>
                <li>Attingal, Kerala 695101</li>
              </ul>
            </div>
            <div>
              <h3>Contact</h3>
              <ul>
                <li>
                  <a href="tel:+919745436818">+91 9745 436 818</a>
                </li>
                <li>
                  <a href="mailto:hello@uchuukan.com">hello@uchuukan.com</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Follow</h3>
              <ul>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Attingal Karate Team. All rights reserved.</span>
        </div>
      </footer>

    </ReactLenis>
  );
};

export default Transition(Home);

const benefitItems = [
  {
    icon: <Trophy className="size-5" aria-hidden />,
    title: "Physical health and control",
    description:
      "Track podium finishes, belt milestones, and kata mastery in one streamlined dashboard.",
  },
  {
    icon: <Globe className="size-5" aria-hidden />,
    title: "Mental resilience",
    description:
      "Synchronize classes across multiple centres with shared curriculum, events, and grading standards.",
  },
  {
    icon: <Target className="size-5" aria-hidden />,
    title: "Self-confidence and courage",
    description:
      "Deliver kata feedback, strength goals, and sparring drills tailored to each athlete's pathway.",
  },
  {
    icon: <Sparkles className="size-5" aria-hidden />,
    title: "Discipline and emotional regulation",
    description:
      "Spot training momentum, identify leaders in the making, and celebrate dojo-wide milestones.",
  },
];

const overviewItems = [
  {
    number: 1,
    title: "Sports and championships",
    description:
      "Live dashboards translate grading stats and attendance into visuals coaches can act on instantly.",
  },
  {
    number: 2,
    title: "Teaching and coaching",
    description:
      "Share weekly focus areas and competition prep at a glance so teachers, students, and parents stay in sync.",
  },
  {
    number: 3,
    title: "Art and performance",
    description:
      "Project kata breakdowns or kumite clips with annotations that keep seminars and briefings engaging.",
  },
  {
    number: 4,
    title: "Refereeing and event organization",
    description:
      "Review your entire dojo network—classes, batches, events—in one clear, confident overview.",
  },
];

const achievementStats = [
  {
    value: "30+",
    title: "Instructors",
    description:
      "Guiding classes across Kerala with Uchukaan methodologies and mentoring pipelines.",
  },
  {
    value: "5K+",
    title: "Students Trained",
    description:
      "Learners of all ages experiencing disciplined growth, resilience, and confidence.",
  },
  {
    value: "50+",
    title: "Local Centres",
    description:
      "Community dojos delivering consistent training and support year round.",
  },
  {
    value: "30+",
    title: "Partner Institutions",
    description:
      "Schools and colleges embedding Uchukaan Karate into their holistic curriculum.",
  },
];

const accordionItems = [
  {
    id: 1,
    title: "Technical Commission",
    imageUrl:
      "https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=1000&q=80",
    caption: "Beginners kata practice",
    description:
      "Designs kata syllabi, grading rubrics, and instructor refreshers so every dojo teaches with precision.",
  },
  {
    id: 2,
    title: "Referee Commission",
    imageUrl:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80",
    caption: "Senior kumite drills",
    description:
      "Mentors officials in WKF rules, ensuring Uchukaan tournaments are judged with consistency and integrity.",
  },
  {
    id: 3,
    title: "Media & Documentation Commission",
    imageUrl:
      "https://images.unsplash.com/photo-1517832207067-4db24a2ae47c?auto=format&fit=crop&w=1000&q=80",
    caption: "Tournament conditioning",
    description:
      "Archives dojo milestones, produces training resources, and keeps members informed with timely updates.",
  },
  {
    id: 4,
    title: "Publicity & Marketing Committee",
    imageUrl:
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1000&q=80",
    caption: "Mentor development",
    description:
      "Shares Uchukaan stories, promotions, and outreach campaigns to grow community presence across Kerala.",
  },
  {
    id: 5,
    title: "Sports Commission",
    imageUrl:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1000&q=80",
    caption: "Mind-body harmony space",
    description:
      "Plans competition calendars, supports athletes, and drives performance analytics for continuous improvement.",
  },
  {
    id: 6,
    title: "Athletic Commission",
    imageUrl:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1000&q=80",
    caption: "Mind-body harmony space",
    description:
      "Crafts strength, conditioning, and recovery programs that keep karatekas balanced and resilient.",
  },
  {
    id: 7,
    title: "Complaint Redressal Cell",
    imageUrl:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1000&q=80",
    caption: "Mind-body harmony space",
    description:
      "Provides a transparent channel for feedback, ensuring every member feels heard and supported.",
  },
];
