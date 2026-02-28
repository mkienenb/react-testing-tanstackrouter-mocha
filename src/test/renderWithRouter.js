const React = require( 'react')
const { render } = require( '@testing-library/react')
const { RouterProvider } = require( '@tanstack/react-router')
const { createAppRouter } = require( '../app/router.js')

module.exports = { renderWithRouter }

async function renderWithRouter(initialPath = '/') {
    const router = createAppRouter(initialPath)

    return render(
        React.createElement(RouterProvider, { router })
    )
}