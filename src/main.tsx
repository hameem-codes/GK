import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Hero } from './sections/Hero'
import { Services } from './sections/Services'
import { Industries } from './sections/Industries'
import { Clients } from './sections/Clients'
import { GallerySection } from './sections/Gallery'
import { WeighbridgeConfigurationSection } from './sections/WeighbridgeConfigurationSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { ContactSection } from './sections/ContactSection'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Hero />
    <Services />
    <Industries />
    <Clients />
    <GallerySection />
    <WeighbridgeConfigurationSection />
    <ProjectsSection />
    <ContactSection />
  </StrictMode>,
)
