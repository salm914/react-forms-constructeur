import { useState, type ReactNode } from 'react'
import { Provider } from 'react-redux'
import { createWizardStore } from '../store/wizardStore.js'

export interface WizardProviderProps {
    children: ReactNode
}

export function WizardProvider({ children }: WizardProviderProps) {
    const [store] = useState(createWizardStore)

    return (
        <Provider store={store}>
            {children}
        </Provider>
    )
}