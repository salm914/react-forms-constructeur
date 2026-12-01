import type { ReactNode } from 'react'

export interface WizardState {
    currentStep: number
    totalSteps: number
    formData: Record<string, unknown>
    completedSteps: number[]
    isSubmitting: boolean
    submitError: string | null
}

export interface WizardStepRenderProps {
    data: Record<string, unknown>
    updateData: (values: Record<string, unknown>) => void
}

export interface WizardStep {
    title: string
    content: ReactNode | ((props: WizardStepRenderProps) => ReactNode)
}

export interface ParentComponentsProps {
    steps: WizardStep[]
    onSubmit: (data: Record<string, unknown>) => void | Promise<void>
    initialData?: Record<string, unknown>
    wizardId?: string
    className?: string
    backLabel?: string
    nextLabel?: string
    submitLabel?: string
}
