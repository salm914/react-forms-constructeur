
# React Form Wizard

[![npm version](https://img.shields.io/npm/v/react-forms-constructeur.svg)](https://www.npmjs.com/package/react-forms-constructeur)
[![npm downloads](https://img.shields.io/npm/dt/react-forms-constructeur.svg)](https://www.npmjs.com/package/react-forms-constructeur)
[![license](https://img.shields.io/npm/l/react-forms-constructeur.svg)](https://github.com/salm914/react-forms-constructeur/blob/main/LICENSE)

A reusable, multi-step form wizard for React. Each `ParentComponents` instance
keeps its own form data and progress.

## Install

```sh
npm install react-forms-constructeur
```

## Usage

Import the stylesheet and wrap your wizard instances in `WizardProvider`:

```tsx
import { ParentComponents, WizardProvider } from 'react-forms-constructeur'
import type { WizardStep } from 'react-forms-constructeur'
import 'react-forms-constructeur/style.css'

const steps: WizardStep[] = [
  {
    title: 'Contact details',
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
    content: ({ data }) => <p>Name: {String(data.name ?? '')}</p>,
  },
]

export function ContactForm() {
  return (
    <WizardProvider>
      <ParentComponents
        steps={steps}
        onSubmit={(data) => console.log('Submitted:', data)}
      />
    </WizardProvider>
  )
}
```

Render multiple `ParentComponents` under one provider for independent forms.
Use `wizardId` when you need to supply a stable, explicit instance identifier.
Each step has a `title` and `content`; content can be a React node or a render
function receiving the current `data` and an `updateData` function.

## Build and test

```sh
npm test
npm run build
```

## License

MIT
