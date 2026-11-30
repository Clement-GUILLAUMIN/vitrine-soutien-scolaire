import { Fragment, useState, useEffect, useRef } from 'react'
import './App.css'
import logo from './assets/logo_soutien_maxim.jpeg'
import { annonces, competences, cv } from './FrontendData.jsx'
import photoClement from './assets/photo_clement.jpg'

const email_clem = "clement.guillaumin.dev@gmail.com"
const tel_clem = "06 77 43 63 65"

/* ---------- Petits composants réutilisables ---------- */

function Chevron({ up }) {
  return (
    <svg viewBox="0 0 64 28" width="56" height="24" fill="none" stroke="currentColor"
         strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={up ? "M6 22 L32 6 L58 22" : "M6 6 L32 22 L58 6"} />
    </svg>
  )
}

// Accordéon générique : items = [{ title, content }], un seul ouvert à la fois
function Accordion({ items, open, setOpen }) {
  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <article key={item.title} className={`accordion-item ${isOpen ? "open" : ""}`}>
            <button
              className="accordion-title"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              {item.title}
              <span className="chevron" aria-hidden="true">▾</span>
            </button>
            <div className="accordion-body">
              <div>{item.content}</div>
            </div>
          </article>
        )
      })}
    </div>
  )
}

/* ---------- Sections ---------- */

function Accueil() {
  return (
    <div className="hero">
      <h2 className="hero-title">
        <span>Besoin de</span>
        <strong>Soutien<br />scolaire ?</strong>
      </h2>

      <div className="hero-body">
        <img src={photoClement} alt="Portrait" className="hero-photo" />

        <div className="hero-info">
          <p className="hero-text">
            Je propose du soutien scolaire en présentiel et en distanciel.
          </p>
          <ul className="badges">
            <li>Primaire</li>
            <li>Collège</li>
            <li>Lycée</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function Services({ open, setOpen }) {
  const items = annonces.map((a) => ({
    title: a.titre,
    content: (
      <>
        <p>{a.matieres}</p>
        {a.liste && (
          <ul>{a.liste.map((m) => <li key={m}>{m}</li>)}</ul>
        )}
        <p>
          <strong>Tarif</strong><br />
          Présentiel : {a.tarif.presentiel} €/h<br />
          Distanciel : {a.tarif.distanciel} €/h
        </p>
      </>
    ),
  }))

  return (
    <>
      <h2>Services proposés</h2>
      <Accordion items={items} open={open} setOpen={setOpen} />
    </>
  )
}

function Contact() {
  return (
    <>
      <h2>Mon contact</h2>
      <ul>
        <li>email : <a href={`mailto:${email_clem}`}>{email_clem}</a></li>
        <li>téléphone : {tel_clem} </li>
      </ul>
    </>
  )
}

const TITRES_COMPETENCES = ["Mes compétences", "Mon CV complet"]

function Competences({ open, setOpen }) {
  const items = [
    {
      title: TITRES_COMPETENCES[0],
      content: <ul>{competences.map((c) => <li key={c}>{c}</li>)}</ul>,
    },
    {
      title: TITRES_COMPETENCES[1],
      content: (
        <div className="cv">
         <a className="btn" href={cv.pdf} download="CV.pdf">Télécharger le PDF</a>
          <div className="cv-window" tabIndex={0} aria-label="Aperçu du CV">
            <img src={cv.image} alt="CV" className="cv-page" />
          </div>
        </div>
      ),
    },
  ]

  return (
    <>
      <h2>Compétences et CV</h2>
      <Accordion items={items} open={open} setOpen={setOpen} />
    </>
  )
}

// `items` = sous-sections affichées dans la sidebar
const sections = [
  { id: "accueil", label: "Accueil", Component: Accueil },
  { id: "services", label: "Services", Component: Services, items: annonces.map((a) => a.titre) },
  { id: "contact", label: "Contact", Component: Contact },
  { id: "competences", label: "Compétences", Component: Competences, items: TITRES_COMPETENCES },
]

/* ---------- Application ---------- */

export default function App() {
  const [active, setActive] = useState("accueil")
  const [open, setOpen] = useState({})   // sous-section ouverte par section, ex. { services: 0, competences: 1 }
  const contentRef = useRef(null)
  const index = sections.findIndex((s) => s.id === active)

  const setOpenIn = (id, i) => setOpen((o) => ({ ...o, [id]: i }))

  useEffect(() => {
    const content = contentRef.current
    content.focus({ preventScroll: true }) // pour que les touches fonctionnent dès l'arrivée

    // La section qui traverse le milieu de la zone de contenu devient "active"
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { root: content, rootMargin: "-50% 0px -50% 0px" }
    )
    content.querySelectorAll("section").forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Arrivée sur une section à sous-sections : on ouvre la première si rien n'est ouvert
  useEffect(() => {
    const s = sections.find((s) => s.id === active)
    if (s.items) setOpen((o) => (o[active] == null ? { ...o, [active]: 0 } : o))
  }, [active])

  const goTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" })
    contentRef.current.focus({ preventScroll: true })
  }

  const openFromMenu = (sectionId, i) => {
    setOpenIn(sectionId, i)
    goTo(sectionId)
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <header>Diplômé L3 Informatique <br />Propose Soutien Scolaire</header>
        <img src={logo} alt="Logo" className="logo" />
        <nav>
          {sections.map((s) => (
            <Fragment key={s.id}>
              <button
                className={s.id === active ? "active" : ""}
                onClick={() => goTo(s.id)}
              >
                {s.label}
              </button>

              {s.items && (
                <ul className="submenu">
                  {s.items.map((title, i) => (
                    <li key={title}>
                      <button
                        className={active === s.id && open[s.id] === i ? "active" : ""}
                        onClick={() => openFromMenu(s.id, i)}
                      >
                        {title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </Fragment>
          ))}
        </nav>
      </aside>

      <div className="content-wrap">
        <main className="content" ref={contentRef} tabIndex={0}>
          {sections.map((s) => (
            <section key={s.id} id={s.id}>
              <s.Component open={open[s.id]} setOpen={(i) => setOpenIn(s.id, i)} />
            </section>
          ))}
        </main>

        {index > 0 && (
          <button className="arrow arrow-up" onClick={() => goTo(sections[index - 1].id)}>
            <Chevron up />
            <span>section précédente</span>
          </button>
        )}
        {index < sections.length - 1 && (
          <button className="arrow arrow-down" onClick={() => goTo(sections[index + 1].id)}>
            <span>section suivante</span>
            <Chevron />
          </button>
        )}
      </div>
    </div>
  )
}
