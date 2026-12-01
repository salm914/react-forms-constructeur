import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { WizardState } from './wizardTypes.js'

export type WizardRegistry = Record<string, WizardState>

interface WizardInitialization {
    wizardId: string
    totalSteps: number
    initialData: Record<string, unknown>
}

interface WizardAction<T> {
    wizardId: string
    value: T
}

const createInitialState = (
    totalSteps: number,
    formData: Record<string, unknown>,
): WizardState => ({
    currentStep: 0,
    totalSteps,
    formData: { ...formData },
    completedSteps: [],
    isSubmitting: false,
    submitError: null,
})

export const wizardSlice = createSlice({
    name: 'wizard',
    initialState: {} as WizardRegistry,
    reducers: {
        initializeWizard: (state, action: PayloadAction<WizardInitialization>) => {
            const { wizardId, totalSteps, initialData } = action.payload
            if (!state[wizardId]) {
                state[wizardId] = createInitialState(totalSteps, initialData)
            }
        },
        removeWizard: (state, action: PayloadAction<string>) => {
            delete state[action.payload]
        },
        goToNextStep: (state, action: PayloadAction<string>) => {
            const wizard = state[action.payload]
            if (!wizard || wizard.currentStep >= wizard.totalSteps - 1) return

            if (!wizard.completedSteps.includes(wizard.currentStep)) {
                wizard.completedSteps.push(wizard.currentStep)
            }
            wizard.currentStep += 1
        },
        goToPreviousStep: (state, action: PayloadAction<string>) => {
            const wizard = state[action.payload]
            if (wizard && wizard.currentStep > 0) wizard.currentStep -= 1
        },
        setFormData: (
            state,
            action: PayloadAction<WizardAction<Record<string, unknown>>>,
        ) => {
            const wizard = state[action.payload.wizardId]
            if (wizard) Object.assign(wizard.formData, action.payload.value)
        },
        setTotalSteps: (state, action: PayloadAction<WizardAction<number>>) => {
            const wizard = state[action.payload.wizardId]
            if (wizard && action.payload.value > 0) {
                wizard.totalSteps = action.payload.value
                wizard.currentStep = Math.min(
                    wizard.currentStep,
                    action.payload.value - 1,
                )
                wizard.completedSteps = wizard.completedSteps.filter(
                    (step) => step < action.payload.value,
                )
            }
        },
        setSubmitting: (state, action: PayloadAction<WizardAction<boolean>>) => {
            const wizard = state[action.payload.wizardId]
            if (wizard) wizard.isSubmitting = action.payload.value
        },
        setSubmitError: (state, action: PayloadAction<WizardAction<string | null>>) => {
            const wizard = state[action.payload.wizardId]
            if (wizard) wizard.submitError = action.payload.value
        },
    },
})

export const {
    initializeWizard,
    removeWizard,
    goToNextStep,
    goToPreviousStep,
    setFormData,
    setTotalSteps,
    setSubmitting,
    setSubmitError,
} = wizardSlice.actions
