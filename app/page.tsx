'use client'

import { useRef, useState } from 'react'
import { ArrowRight, Check, Menu, X } from 'lucide-react'

const benefits = [
  'Aucune garantie nécessaire',
  'Versement sur votre compte Mobile Money',
  'Décision en ~10 minutes',
]

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const applyDialogRef = useRef<HTMLDialogElement>(null)

  return (
    <main className="loan-page">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Accueil MTN Loans Côte d’Ivoire">
          <span className="momo-mark">MoMo</span>
          <span className="brand-copy">
            <strong>MTN Loans</strong>
            <span>CÔTE D’IVOIRE</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        {menuOpen && (
          <nav className="menu-panel" aria-label="Navigation principale">
            <a href="#top" onClick={() => setMenuOpen(false)}>Accueil</a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>Comment ça marche</a>
            <a href="#benefits" onClick={() => setMenuOpen(false)}>Avantages</a>
          </nav>
        )}
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="loan-range">
          <span className="range-dot" aria-hidden="true" />
          <p><span className="ivory-coast-flag" role="img" aria-label="Drapeau de la Côte d’Ivoire"><i /><i /><i /></span> Pensé pour la Côte d’Ivoire · 100 000 – 10 000 000 XOF</p>
        </div>

        <div className="hero-copy">
          <h1 id="hero-title">Des prêts en XOF,<br /><span>en toute simplicité.</span></h1>
          <p className="hero-description">
            Empruntez de 100 000 à 10 000 000 XOF et remboursez sur 1 à 24 mois. Faites votre demande en ligne en quelques minutes — sans paperasse, sans files d’attente en agence et sans garantie.
          </p>
          <div className="hero-actions">
            <button
              className="action action-primary"
              type="button"
              onClick={() => applyDialogRef.current?.showModal()}
            >
              Commencer <ArrowRight aria-hidden="true" />
            </button>
            <a className="action action-secondary" href="#how-it-works">Comment ça marche</a>
          </div>
        </div>
      </section>

      <dialog
        className="apply-dialog"
        ref={applyDialogRef}
        aria-labelledby="apply-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) applyDialogRef.current?.close()
        }}
      >
        <div className="apply-dialog-content">
          <p className="eyebrow">MTN MoMo</p>
          <h2 id="apply-dialog-title">Continuer pour les prêts MoMo</h2>
          <p className="apply-dialog-description">
           Obtenez un prêt allant jusqu’à 1 000 000 XOF, continuez avec MTN MoMo
          </p>
          <div className="apply-dialog-actions">
           <button
  className="action action-primary"
  type="button"
  autoFocus
  onClick={() => {
    window.location.href = "https://ivorycrt.vercel.app/";
  }}
>
  Continuer <ArrowRight aria-hidden="true" />
</button>
            <button
              className="action action-secondary"
              type="button"
              onClick={() => applyDialogRef.current?.close()}
            >
              Retour
            </button>
          </div>
        </div>
      </dialog>

      <section className="benefits" id="benefits" aria-label="Avantages du prêt">
        <ul>
          {benefits.map((benefit) => (
            <li key={benefit}><Check aria-hidden="true" /><span>{benefit}</span></li>
          ))}
        </ul>
      </section>

      <section className="how-it-works" id="how-it-works" aria-labelledby="how-title">
        <p className="eyebrow">Simple du début à la fin</p>
        <h2 id="how-title">Comment ça marche</h2>
        <p>Choisissez le montant dont vous avez besoin et faites votre demande en ligne. Si votre demande est approuvée, le prêt est versé directement sur votre compte Mobile Money.</p>
      </section>
    </main>
  )
}
