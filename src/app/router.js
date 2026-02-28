const React = require ('react')
const {
    createRootRoute,
    createRoute,
    createRouter,
    Outlet,
    Link,
    createMemoryHistory,
} = require( '@tanstack/react-router')

const rootRoute = createRootRoute({
    component: () =>
        React.createElement(
            React.Fragment,
            null,
            React.createElement('h1', null, 'App'),
            React.createElement(Outlet, null)
        ),
})

const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () =>
        React.createElement(
            'div',
            null,
            React.createElement('div', null, 'Home'),
            React.createElement(Link, { to: '/about' }, 'Go to About')
        ),
})

const aboutRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/about',
    component: () =>
        React.createElement('div', null, 'About'),
})

const routeTree = rootRoute.addChildren([homeRoute, aboutRoute])

module.exports = { createAppRouter }

function createAppRouter(initialPath = '/') {
    const history = createMemoryHistory({
        initialEntries: [initialPath],
    })

    return createRouter({
        routeTree,
        history,
    })
}