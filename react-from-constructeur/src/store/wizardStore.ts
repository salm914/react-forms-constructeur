import { configureStore } from '@reduxjs/toolkit'
import { wizardSlice } from './wizardSlice'

export function createWizardStore() {
    return configureStore({
        reducer: {
            wizard: wizardSlice.reducer,
        },
    })
}

export type WizardStore = ReturnType<typeof createWizardStore>
export type WizardRootState = ReturnType<WizardStore['getState']>
export type WizardDispatch = WizardStore['dispatch']
