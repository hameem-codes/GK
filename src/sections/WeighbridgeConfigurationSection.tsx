import { lazy, Suspense, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { SectionLabel } from '../components/SectionLabel'
import {
  BottomInformationPanels,
  ComponentInformationPanel,
} from '../components/weighbridge/ComponentInformationPanel'
import { ConfigurationToggle } from '../components/weighbridge/ConfigurationToggle'
import type {
  InstallationConfig,
  WeighbridgePartId,
} from '../data/weighbridgeConfig'

const LazyWeighbridgeScene = lazy(() =>
  import('../components/weighbridge/WeighbridgeScene').then((m) => ({
    default: m.WeighbridgeScene,
  })),
)

export function WeighbridgeConfigurationSection() {
  // Default: Pit-less selected as specified
  const [config, setConfig] = useState<InstallationConfig>('pitless')
  const [selectedPart, setSelectedPart] =
    useState<WeighbridgePartId | null>(null)
  const prefersReducedMotion = Boolean(useReducedMotion())

  const handleConfigChange = (next: InstallationConfig) => {
    setConfig(next)
    // Keep 5th row synchronized when switching configurations
    if (next === 'pittype' && selectedPart === 'approach-ramp') {
      setSelectedPart('concrete-pit')
    } else if (next === 'pitless' && selectedPart === 'concrete-pit') {
      setSelectedPart('approach-ramp')
    }
  }

  return (
    <motion.section
      id="product-explorer"
      aria-labelledby="weighbridge-config-heading"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="border-t border-[#292522]/8 bg-[#F7F0E9] px-5 py-14 text-[#292522] sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Top Header Row: Left Eyebrow + Headline, Right Configuration Toggle */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <SectionLabel>WEIGHBRIDGE CONFIGURATION</SectionLabel>
            <h2
              id="weighbridge-config-heading"
              className="mt-2.5 font-sans text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-[#292522] sm:text-4xl lg:text-[2.65rem]"
            >
              Two Installation Options.
              <br />
              <span className="text-[#A45F3A]">Built for Your Site.</span>
            </h2>
          </div>

          <div className="lg:pt-4">
            <ConfigurationToggle value={config} onChange={handleConfigChange} />
          </div>
        </div>

        {/* Main Content Grid: Left 5-Row Panel + Center/Right 3D Model */}
        <div className="mt-4 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4 xl:col-span-3">
            <p className="mb-4 font-sans text-xs leading-relaxed text-[#5C534C] sm:text-[13px]">
              Choose the installation type that suits your site requirements —
              Pit-less (above ground) or Pit-type (in-ground).
            </p>

            <ComponentInformationPanel
              config={config}
              selectedPart={selectedPart}
              onSelectPart={setSelectedPart}
            />
          </div>

          <div className="lg:col-span-8 xl:col-span-9">
            <Suspense
              fallback={
                <div className="flex h-[400px] w-full items-center justify-center rounded-2xl bg-[#EFE7DE] font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#6D655E] sm:h-[470px] lg:h-[520px]">
                  Loading 3D Weighbridge Configuration...
                </div>
              }
            >
              <LazyWeighbridgeScene
                config={config}
                selectedPart={selectedPart}
                onSelectPart={setSelectedPart}
                prefersReducedMotion={prefersReducedMotion}
              />
            </Suspense>
          </div>
        </div>

        {/* Bottom Two Information Panels */}
        <BottomInformationPanels config={config} />
      </div>
    </motion.section>
  )
}
