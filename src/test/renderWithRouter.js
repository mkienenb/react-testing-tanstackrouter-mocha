const React = require( 'react')
const { render } = require( '@testing-library/react')
const { RouterProvider } = require( '@tanstack/react-router')
const { createAppRouter } = require( '../app/router.js')
const { act } = require( 'react-dom/test-utils' )

module.exports = { renderWithRouter }

async function renderWithRouter(initialPath = '/') {
    console.log('NODE_ENV=' + process.env.NODE_ENV)

    const router = createAppRouter(initialPath)
    console.log('history object:', router.history)

    const originalPush = router.history.push?.bind(router.history)
    if (originalPush) {
        router.history.push = (...args) => {
            console.log('[history.push called]', args)
            return originalPush(...args)
        }
    }

    const originalUpdate = router.update?.bind(router)
    if (originalUpdate) {
        router.update = (...args) => {
            console.log('[router.update called]', args)
            return originalUpdate(...args)
        }
    }

    const originalLoad = router.load?.bind(router)
    if (originalLoad) {
        router.load = async (...args) => {
            console.log('[router.load called]')
            return originalLoad(...args)
        }
    }

    let result = render(
        React.createElement(RouterProvider, { router })
    );

    await act(async () => {})

    console.log('React version:', React.version)
    console.log('is React 18+?', !!React.useSyncExternalStore)

    return result
}