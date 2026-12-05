import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Atrament: kremowy papier z granatem w dzień, granatowy atrament ze złotem w nocy.
const { theme, problems } = makeColors({
  label: 'Atrament',
  roles: { accent: '#1f4e8c', danger: '#b2362e', success: '#3f7a43', warning: '#b07a12', pro: '#6a4c9c' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#ece4d2',
        'surface-1': '#f3ecde',
        'surface-2': '#f9f5ec',
        // Mocny granat: podświetlenie po najechaniu bierze odcień z tego koloru.
        'text-primary': '#132a6b',
        'text-secondary': '#34446b',
        'text-muted': '#55607a',
      },
    },
  },
  dark: {
    roles: { accent: '#d9a93f', danger: '#e0675c', success: '#6fb072', warning: '#e0a43a', pro: '#a58ad6' },
    gray: {
      // gray-0 to w ciemnym trybie kolor nakładki hover, ramek i głównych przycisków: złoto.
      stops: { 0: '#f0c96a' },
      anchors: {
        'surface-0': '#0f1626',
        'surface-1': '#151d30',
        'surface-2': '#1b2439',
        'surface-3': '#212b42',
        'text-primary': '#efe8d8',
        'text-secondary': '#c9c2b2',
        'text-muted': '#a39d90',
      },
    },
  },
})

const BASE: ThemeSetArgs = { colors: theme }

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Heading: { fontFamily: ['serif'], fontWeight: 'semibold' },
    UserMessage: { radius: 14, paddingX: 14, paddingY: 10 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
