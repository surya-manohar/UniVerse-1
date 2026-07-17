import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import heroImage from '@/assets/campus-marketplace-hero.png'

const categories = ['Textbooks', 'Tech', 'Furniture', 'Fashion', 'Notes', 'Events']

const easeOut = [0.22, 1, 0.36, 1] as const

function LandingPage() {
  return (
    <div className="premium-landing min-h-screen overflow-hidden">
      <div className="premium-grid" />
      <motion.div className="premium-blob premium-blob-one" animate={{ x: [0, 28, 0], y: [0, -24, 0], scale: [1, 1.08, 1] }} transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="premium-blob premium-blob-two" animate={{ x: [0, -26, 0], y: [0, 20, 0], scale: [1.06, 1, 1.06] }} transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }} />

      <nav className="premium-nav">
        <Link to="/" className="premium-brand"><span>U</span>UniVerse</Link>
        <div className="hidden items-center gap-7 text-sm font-semibold text-[#5d6880] md:flex"><a href="#discover" className="hover:text-[#2563eb]">Discover</a><a href="#why" className="hover:text-[#2563eb]">Why UniVerse</a></div>
        <div className="flex items-center gap-2"><Link to="/login" className="premium-login">Log in</Link><Link to="/register" className="premium-nav-cta">Get started <span>↗</span></Link></div>
      </nav>

      <main>
        <section className="premium-hero">
          <div className="relative z-10 max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: easeOut }} className="premium-kicker"><i /> The student marketplace, reimagined</motion.div>
            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.08, ease: easeOut }} className="premium-title">Campus life has <em>a better exchange.</em></motion.h1>
            <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.18, ease: easeOut }} className="premium-copy">A considered marketplace for students to pass on the things they love, find what they need, and make campus feel more connected.</motion.p>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.28, ease: easeOut }} className="mt-9 flex flex-wrap gap-3"><Link to="/marketplace" className="premium-primary">Explore the marketplace <span>→</span></Link><Link to="/register" className="premium-secondary">Create your account</Link></motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.55 }} className="premium-proof"><div className="premium-avatars"><b>AS</b><b>RK</b><b>MP</b><b>+9</b></div><p><strong>Built for students.</strong> Made for every next chapter.</p></motion.div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.93, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: 0.15, ease: easeOut }} className="premium-visual">
            <div className="premium-frame"><img src={heroImage} alt="A thoughtful university campus marketplace scene" /><div className="premium-image-shine" /></div>
            <motion.article animate={{ y: [0, -11, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }} className="premium-float-card premium-float-top"><span className="premium-card-dot" /><p>Just listed</p><strong>Engineering textbook set</strong><small>₹650 · Like new</small></motion.article>
            <motion.article animate={{ y: [0, 10, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }} className="premium-float-card premium-float-bottom"><div className="premium-mini-avatar">A</div><p>From your campus</p><strong>Made for meaningful finds.</strong></motion.article>
            <motion.div animate={{ rotate: [0, 180, 360] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} className="premium-orbit"><span /> <span /> <span /></motion.div>
          </motion.div>
        </section>

        <section className="premium-ticker" aria-label="Marketplace categories"><div>{[...categories, ...categories].map((category, index) => <span key={`${category}-${index}`}>{category}<i>✦</i></span>)}</div></section>

        <section id="discover" className="premium-section">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.7, ease: easeOut }} className="premium-section-head"><p>Designed around real student life</p><h2>Less scrolling. More <em>finding.</em></h2><span>Explore a marketplace that feels curated, local, and effortlessly useful.</span></motion.div>
          <div className="premium-feature-grid">
            {[['01', 'List in moments', 'Turn the things you no longer need into someone else’s next great find.'], ['02', 'Discover locally', 'Browse books, tech, furniture and essentials shared by your own campus community.'], ['03', 'Keep it personal', 'Every listing has a face, a story and a student on the other side.']].map(([number, title, copy], index) => <motion.article key={number} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -9 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.65, delay: index * 0.12, ease: easeOut }} className="premium-feature"><span>{number}</span><div className="premium-feature-line" /><h3>{title}</h3><p>{copy}</p><Link to="/marketplace">See what’s available <b>→</b></Link></motion.article>)}
          </div>
        </section>

        <section id="why" className="premium-cta-wrap"><motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.75, ease: easeOut }} className="premium-cta"><div><p>UNI VERSE / CAMPUS EDITION</p><h2>The good stuff is<br /><em>closer than you think.</em></h2></div><Link to="/register">Join UniVerse <span>→</span></Link></motion.div></section>
      </main>
      <footer className="premium-footer"><span>© {new Date().getFullYear()} UniVerse</span><span>For students, by students.</span></footer>
    </div>
  )
}

export default LandingPage
