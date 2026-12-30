'use client'

import {
  trackFunnelEvent,
  trackFunnelEventOnce,
} from '@/lib/analytics/funnel-events'
import {
  calculatorFlowV2Enabled,
  clampToAllowedStep,
  flowVersionMeta,
  mapStep,
} from '@/lib/calculator-flow'
import { packageDisplayName } from '@/lib/products/package-groups'
import { SOLAR_MODELS, isPackageCode } from '@/lib/solar-models'
import { cn } from '@/lib/utils'
import { activeLenis } from '@/providers/SmoothScrollProvider'
import { useSolarAboCalculatorStore } from '@/stores/solar-abo-calculator.store'
import { residentialCalculatorService } from '@/services/residential-calculator.service'
import { useLocale, useTranslations } from 'next-intl'
import { parseAsInteger, useQueryState } from 'nuqs'
import { useEffect, useRef, useState } from 'react'

import Steps from '@/components/Steps'

import type { SolarModel } from '@/stores/solar-abo-calculator.store'
import { CalculatorEmbedContext } from './CalculatorEmbedContext'
import SolarModelSelection from './SolarModelSelection'
import Step1HouseholdSize from './steps/Step2HouseholdSize'
import Step2Devices from './steps/Step3Devices'
import Step3RoofAreas from './steps/Step4RoofAreas'
import Step4RoofCovering from './steps/Step5RoofCovering'
import Step5ContactDetails from './steps/Step6ContactDetails'
import Screen1Address from './v2/Screen1Address'
import Screen3Consumption from './v2/Screen3Consumption'

const SESSION_ACTIVE_KEY = 'solar-calculator-session-active'

const PAGE_BG =
  'linear-gradient(180deg, rgba(242, 244, 232, 1) 45%, rgba(220, 233, 230, 1) 84%)'

export default function CalculatorClient({
  embedded = false,
}: {
  embedded?: boolean
}) {
  const t = useTranslations('solarAboCalculator')
  const tModels = useTranslations('solarModels')
  const locale = useLocale()
  const {
    solarModel,
    currentStep,
    goToStep,
    setSolarModel,
    setSelectedPackage,
    clearSelectedPackage,
    selectedPackageCode,
  } = useSolarAboCalculatorStore()

  const [stepParam, setStepParam] = useQueryState('step', parseAsInteger)
  const [modelParam, setModelParam] = useQueryState('model')
  const [packageParam, setPackageParam] = useQueryState('package')
  const [resetReady, setResetReady] = useState(false)

  useEffect(() => {
    sessionStorage.setItem(SESSION_ACTIVE_KEY, '1')
    setResetReady(true)
    return () => {
      sessionStorage.removeItem(SESSION_ACTIVE_KEY)
    }
  }, [])

  const modelSelectedFiredRef = useRef(false)
  const packageRequestedRef = useRef<string | null>(null)
  useEffect(() => {
    if (!resetReady) return
    if (!modelParam) return
    if (
      modelParam === 'solar-free' ||
      modelParam === 'solar-direct' ||
      modelParam === 'solar-abo'
    ) {
      const model = modelParam as SolarModel
      const packageCode = isPackageCode(packageParam) ? packageParam : null
      if (solarModel !== model) {
        setSolarModel(model)
      }
      if (packageCode && packageRequestedRef.current !== packageCode) {
        packageRequestedRef.current = packageCode
        const language = (
          ['en', 'de', 'fr', 'it'].includes(locale) ? locale : 'de'
        ) as 'en' | 'de' | 'fr' | 'it'
        residentialCalculatorService
          .getPackages(language, SOLAR_MODELS[model].packageFilter)
          .then(packages => {
            if (useSolarAboCalculatorStore.getState().solarModel !== model) {
              return
            }
            const match = packages.find(pkg => pkg.code === packageCode)
            if (match) setSelectedPackage(match)
            else clearSelectedPackage()
          })
          .catch(() => {})
      }
      if (!modelSelectedFiredRef.current) {
        modelSelectedFiredRef.current = true
        trackFunnelEvent('model_selected', {
          meta: {
            model: modelParam,
            preselected: true,
            ...(packageCode ? { package: packageCode } : {}),
          },
        })
      }
    }
    setModelParam(null, { history: 'replace' })
    if (packageParam) setPackageParam(null, { history: 'replace' })
  }, [
    resetReady,
    modelParam,
    packageParam,
    locale,
    solarModel,
    setSolarModel,
    setSelectedPackage,
    clearSelectedPackage,
    setModelParam,
    setPackageParam,
  ])
  const initRef = useRef(false)
  const fromUrlRef = useRef(false)
  const lastPushedRef = useRef<number | null>(null)

  useEffect(() => {
    if (embedded) return
    if (!resetReady || initRef.current) return
    initRef.current = true

    if (stepParam !== null && stepParam !== currentStep) {
      const target = clampToAllowedStep(
        stepParam,
        useSolarAboCalculatorStore.getState()
      )
      if (target !== currentStep) {
        fromUrlRef.current = true
        lastPushedRef.current = target
        goToStep(target)
      } else {
        lastPushedRef.current = currentStep
      }
      if (target !== stepParam) {
        setStepParam(target, { history: 'replace' })
      }
    } else if (stepParam === null) {
      lastPushedRef.current = currentStep
      setStepParam(currentStep, { history: 'replace' })
    } else {
      lastPushedRef.current = stepParam
    }
  }, [embedded, resetReady, stepParam, currentStep, goToStep, setStepParam])

  useEffect(() => {
    if (embedded) return
    if (!initRef.current) return
    if (fromUrlRef.current) {
      fromUrlRef.current = false
      lastPushedRef.current = currentStep
      return
    }
    if (lastPushedRef.current === currentStep) return
    lastPushedRef.current = currentStep
    setStepParam(currentStep, { history: 'push' })
  }, [embedded, currentStep, setStepParam])

  const stepEventRef = useRef<number | null>(null)
  const initialModelRef = useRef(solarModel)
  useEffect(() => {
    if (stepEventRef.current === currentStep) return
    if (embedded) {
      if (!solarModel) return
      if (stepEventRef.current === null && initialModelRef.current) {
        stepEventRef.current = currentStep
        return
      }
    }
    stepEventRef.current = currentStep
    if (currentStep === 1) return
    trackFunnelEvent('calculator_step_viewed', {
      step: currentStep,
      ...(calculatorFlowV2Enabled ? { meta: { ...flowVersionMeta } } : {}),
    })
  }, [embedded, solarModel, currentStep])

  const handleStepOneInteraction = () => {
    if (calculatorFlowV2Enabled) return
    const state = useSolarAboCalculatorStore.getState()
    if (state.currentStep !== 1) return
    trackFunnelEventOnce('calculator_step_viewed', { step: 1 })
  }

  useEffect(() => {
    if (embedded) return
    const handler = () => {
      const raw = new URLSearchParams(window.location.search).get('step')
      const n = raw ? parseInt(raw, 10) : null
      const state = useSolarAboCalculatorStore.getState()
      fromUrlRef.current = false
      if (n === null || isNaN(n)) return
      const target = clampToAllowedStep(n, state)
      if (target !== state.currentStep) {
        fromUrlRef.current = true
        state.goToStep(target)
      }
    }
    window.addEventListener('popstate', handler)
    return () => window.removeEventListener('popstate', handler)
  }, [embedded])

  const wrapperRef = useRef<HTMLDivElement>(null)
  const prevStepRef = useRef(currentStep)
  useEffect(() => {
    if (!embedded) return
    if (prevStepRef.current === currentStep) return
    prevStepRef.current = currentStep
    const raf = requestAnimationFrame(() => {
      const el = wrapperRef.current
      if (!el || el.getBoundingClientRect().top > window.innerHeight) return
      const top = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - 112
      )
      if (activeLenis) {
        activeLenis.resize()
        activeLenis.scrollTo(top)
      } else {
        window.scrollTo({ top, behavior: 'smooth' })
      }
    })
    return () => cancelAnimationFrame(raf)
  }, [embedded, currentStep])

  const renderStep = () => {
    if (calculatorFlowV2Enabled) {
      switch (currentStep) {
        case 1:
          return <Screen1Address />
        case 2:
          return <Step3RoofAreas />
        case 3:
          return <Screen3Consumption />
        case 4:
          return <Step5ContactDetails />
        default:
          return <Screen1Address />
      }
    }
    switch (currentStep) {
      case 1:
        return <Step1HouseholdSize />
      case 2:
        return <Step2Devices />
      case 3:
        return <Step3RoofAreas />
      case 4:
        return <Step4RoofCovering />
      case 5:
        return <Step5ContactDetails />
      default:
        return <Step1HouseholdSize />
    }
  }

  const isMapStep = currentStep === mapStep

  if (embedded) {
    return (
      <CalculatorEmbedContext.Provider value={true}>
        <div
          ref={wrapperRef}
          onPointerDownCapture={handleStepOneInteraction}
          onKeyDownCapture={handleStepOneInteraction}
          className="relative rounded-[24px] border border-[#546963]/40 overflow-clip scroll-mt-28 [overflow-anchor:none]"
          style={{ background: PAGE_BG }}
        >
          {!calculatorFlowV2Enabled && !solarModel ? (
            <SolarModelSelection />
          ) : (
            <>
              <Steps />
              <div
                className={cn(
                  isMapStep &&
                    'relative h-[70svh] min-h-[560px] overflow-hidden rounded-[24px]'
                )}
              >
                {renderStep()}
              </div>
            </>
          )}
        </div>
      </CalculatorEmbedContext.Provider>
    )
  }

  if (!calculatorFlowV2Enabled && !solarModel) {
    return (
      <div
        onPointerDownCapture={handleStepOneInteraction}
        onKeyDownCapture={handleStepOneInteraction}
        className="h-svh flex flex-col"
        style={{
          paddingTop: '77px',
          background: PAGE_BG,
        }}
      >
        <div className="flex-1">
          <SolarModelSelection />
        </div>
      </div>
    )
  }

  return (
    <div
      onPointerDownCapture={handleStepOneInteraction}
      onKeyDownCapture={handleStepOneInteraction}
      data-lenis-prevent
      className={cn(
        'h-svh relative',
        isMapStep ? 'overflow-hidden' : 'overflow-y-auto pb-20'
      )}
      style={{
        paddingTop: '77px',
        background: PAGE_BG,
      }}
    >
      <Steps />

      {selectedPackageCode && solarModel && !isMapStep && (
        <p className="mx-auto mt-4 w-fit rounded-full border border-[#062E25]/20 bg-white/70 px-4 py-1.5 text-sm font-medium text-[#062E25]">
          {t('preselectedPackage', {
            name: packageDisplayName(selectedPackageCode),
            model: tModels(`${SOLAR_MODELS[solarModel].messageKey}.name`),
          })}
        </p>
      )}

      <div className={cn(isMapStep && 'h-full')}>{renderStep()}</div>
    </div>
  )
}
