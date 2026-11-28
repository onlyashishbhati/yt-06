'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'

const FAQS = [
  {
    q: 'What does each leaf stand for?',
    a: 'Every file in the repository is one leaf. Files that live in the same folder sit together on the same branches, so a folder shows up as a patch of the canopy.',
  },
  {
    q: 'Why is my tree small or bare?',
    a: 'The tree grows with the repository. A handful of files gives a young maple with a few large leaves; thousands of files give a taller, fuller one.',
  },
  {
    q: 'Can I chart a private repository?',
    a: 'Not today. Reefmap talks to GitHub’s public API without a login, so only public repositories can be charted.',
  },
  {
    q: 'Is any of my code stored?',
    a: 'No. The tree is built live in your browser from GitHub’s API, and nothing is saved on a server. It disappears when you close the tab.',
  },
  {
    q: 'What does the rate-limit message mean?',
    a: 'GitHub caps how many anonymous API requests one network can make per hour, and shared connections can use that up fast. The cap resets on its own, so wait a few minutes and try again.',
  },
  {
    q: 'What about enormous repositories?',
    a: 'GitHub stops listing a repository’s tree after 100,000 entries, and Reefmap draws up to 20,000 leaves. Anything beyond that is left off the tree.',
  },
]

interface FAQItemProps {
  q: string
  a: string
  isOpen: boolean
  onToggle: () => void
}

function FAQItem({ q, a, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border-b border-foam-line">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-base font-medium tracking-tight text-ink sm:text-lg">{q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-foam-shade"
        >
          <Plus size={16} color="var(--color-ink)" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-10 text-sm leading-relaxed text-ink-dim">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="border-t border-foam-line">
      <div className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center font-heading text-3xl font-medium tracking-[-0.03em] text-ink sm:text-4xl"
        >
          Questions, answered
        </motion.h2>

        <div className="mt-10 border-t border-foam-line">
          {FAQS.map((item, i) => (
            <FAQItem
              key={item.q}
              {...item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}