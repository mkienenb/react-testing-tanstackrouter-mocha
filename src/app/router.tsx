import {
    createRootRoute,
    createRoute,
    createRouter,
    Outlet,
    Link,
    createMemoryHistory,
} from '@tanstack/react-router'

const rootRoute = createRootRoute({
    component: () => (
        <>
            <h1>App</h1>
            <Outlet />
        </>
    ),
})

const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => (
        <div>
            <div>Home</div>
            <Link to="/about">Go to About</Link>
        </div>
    ),
})

const aboutRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/about',
    component: () => <div>About</div>,
})

const routeTree = rootRoute.addChildren([homeRoute, aboutRoute])

export function createAppRouter(initialPath: string = '/') {
    const history = createMemoryHistory({
        initialEntries: [initialPath],
    })

    return createRouter({
        routeTree,
        history,
    })
}

// REQUIRED for TanStack Router v1 typing
declare module '@tanstack/react-router' {
    interface Register {
        router: ReturnType<typeof createAppRouter>
    }
}