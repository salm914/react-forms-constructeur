import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { WizardProvider } from '../context/wizardProvider.js'
import { ParentComponents } from './parentComponent.js'
import type { WizardStep } from '../store/wizardTypes.js'

const steps: WizardStep[] = [
    {
        title: 'Profile',
        content: ({ data, updateData }) => (
            <label>
                Name
                <input
                    value={String(data.name ?? '')}
                    onChange={(event) => updateData({ name: event.currentTarget.value })}
                />
            </label>
        ),
    },
    {
        title: 'Review',
        content: ({ data }) => <p>Review: {String(data.name ?? '(empty)')}</p>,
    },
]

describe('ParentComponents', () => {
    it('keeps form data and navigation independent across wizard instances', async () => {
        const submitFirst = vi.fn()
        const submitSecond = vi.fn()

        render(
            <WizardProvider>
                <ParentComponents
                    wizardId="first"
                    steps={steps}
                    onSubmit={submitFirst}
                />
                <ParentComponents
                    wizardId="second"
                    steps={steps}
                    onSubmit={submitSecond}
                />
            </WizardProvider>,
        )

        const nameInputs = screen.getAllByLabelText('Name')
        fireEvent.change(nameInputs[0], { target: { value: 'Ada' } })
        fireEvent.click(screen.getAllByRole('button', { name: 'Next' })[0])

        expect(screen.getByText('Review: Ada')).toBeTruthy()
        expect((screen.getByLabelText('Name') as HTMLInputElement).value).toBe('')

        fireEvent.click(screen.getByRole('button', { name: 'Back' }))
        expect((screen.getAllByLabelText('Name')[0] as HTMLInputElement).value).toBe('Ada')

        fireEvent.click(screen.getAllByRole('button', { name: 'Next' })[0])
        fireEvent.click(screen.getAllByRole('button', { name: 'Submit' })[0])
        await waitFor(() => expect(submitFirst).toHaveBeenCalledWith({ name: 'Ada' }))

        fireEvent.click(screen.getAllByRole('button', { name: 'Next' })[0])
        fireEvent.click(screen.getAllByRole('button', { name: 'Submit' })[1])
        await waitFor(() => expect(submitSecond).toHaveBeenCalledWith({}))
    })
})
