import { configureStore } from '@reduxjs/toolkit'
import { wizardSlice } from './wizardSlice.js'

export function createWizardStore() {
    return configureStore({
        reducer: {
            wizard: wizardSlice.reducer,
        },
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware({ serializableCheck: false }),
    })
}

export type WizardStore = ReturnType<typeof createWizardStore>
export type WizardRootState = ReturnType<WizardStore['getState']>
export type WizardDispatch = WizardStore['dispatch']
