import { useEffect, useId } from 'react'
import type { FormEvent } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
    goToNextStep,
    goToPreviousStep,
    initializeWizard,
    removeWizard,
    setFormData,
    setSubmitting,
    setSubmitError,
    setTotalSteps,
} from '../store/wizardSlice.js'
import type { WizardRootState, WizardDispatch } from '../store/wizardStore.js'
import type { ParentComponentsProps } from '../store/wizardTypes.js'

export function ParentComponents({
    steps,
    onSubmit,
    initialData = {},
    wizardId: providedWizardId,
    className = '',
    backLabel = 'Back',
    nextLabel = 'Next',
    submitLabel = 'Submit',
}: ParentComponentsProps) {
    const generatedId = useId()
    const wizardId = providedWizardId ?? generatedId
    const dispatch = useDispatch<WizardDispatch>()
    const wizard = useSelector((state: WizardRootState) => state.wizard[wizardId])
    const currentStep = wizard?.currentStep ?? 0
    const formData = wizard?.formData ?? initialData
    const isSubmitting = wizard?.isSubmitting ?? false
    const submitError = wizard?.submitError ?? null
    const activeStepIndex = Math.max(0, Math.min(currentStep, steps.length - 1))
    const activeStep = steps[activeStepIndex]
    const isLastStep = activeStepIndex === steps.length - 1

    useEffect(() => {
        dispatch(initializeWizard({
            wizardId,
            totalSteps: steps.length,
            initialData,
        }))

        return () => {
            dispatch(removeWizard(wizardId))
        }
    }, [dispatch, wizardId])

    useEffect(() => {
        dispatch(setTotalSteps({ wizardId, value: steps.length }))
    }, [dispatch, steps.length, wizardId])

    const updateData = (values: Record<string, unknown>) => {
        dispatch(setFormData({ wizardId, value: values }))
    }

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (isSubmitting) return
        if (!isLastStep) {
            dispatch(goToNextStep(wizardId))
            return
        }

        dispatch(setSubmitError({ wizardId, value: null }))
        dispatch(setSubmitting({ wizardId, value: true }))

        try {
            await onSubmit(formData)
        } catch (error) {
            dispatch(setSubmitError({
                wizardId,
                value: error instanceof Error ? error.message : 'Form submission failed.',
            }))
        } finally {
            dispatch(setSubmitting({ wizardId, value: false }))
        }
    }

    if (steps.length === 0) {
        return <p role="alert">Add at least one step to the form wizard.</p>
    }

    const content = typeof activeStep.content === 'function'
        ? activeStep.content({ data: formData, updateData })
        : activeStep.content

    return (
        <form
            className={`wizard ${className}`.trim()}
            onSubmit={handleSubmit}
            aria-label={activeStep.title}
        >
            <ol className="wizard__progress" aria-label="Form progress">
                {steps.map((step, index) => {
                    const isComplete = wizard?.completedSteps.includes(index) ?? false
                    const isCurrent = index === activeStepIndex

                    return (
                        <li
                            className={[
                                'wizard__progress-step',
                                isCurrent && 'wizard__progress-step--current',
                                isComplete && 'wizard__progress-step--complete',
                            ].filter(Boolean).join(' ')}
                            key={`${index}-${step.title}`}
                            aria-current={isCurrent ? 'step' : undefined}
                        >
                            <span className="wizard__step-number" aria-hidden="true">
                                {isComplete ? '✓' : index + 1}
                            </span>
                            <span className="wizard__step-title">{step.title}</span>
                        </li>
                    )
                })}
            </ol>

            <section className="wizard__content" aria-live="polite">
                <h2 className="wizard__title">{activeStep.title}</h2>
                {content}
            </section>

            {submitError && (
                <p className="wizard__error" role="alert">{submitError}</p>
            )}

            <div className="wizard__actions">
                {activeStepIndex > 0 && (
                    <button
                        className="wizard__button wizard__button--secondary"
                        type="button"
                        onClick={() => dispatch(goToPreviousStep(wizardId))}
                        disabled={isSubmitting}
                    >
                        {backLabel}
                    </button>
                )}
                {isLastStep ? (
                    <button
                        className="wizard__button wizard__button--primary"
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Submitting...' : submitLabel}
                    </button>
                ) : (
                    <button
                        className="wizard__button wizard__button--primary"
                        type="submit"
                    >
                        {nextLabel}
                    </button>
                )}
            </div>
        </form>
    )
}
