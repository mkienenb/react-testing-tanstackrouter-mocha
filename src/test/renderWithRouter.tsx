import React from 'react'
import {act, render} from '@testing-library/react'
import { RouterProvider } from '@tanstack/react-router'
import { createAppRouter } from '../app/router'

export async function renderWithRouter(initialPath: string = '/') {
    const router = createAppRouter(initialPath)

    console.log('before mount')
    console.log('matches:', router.state.matches)
    console.log('location:', router.state.location)


    console.log('Object.keys(router)')
    console.log(Object.keys(router))

    console.log('before render')
    console.log('matches:', router.state.matches)
    console.log('location:', router.state.location)



    const result = render(<RouterProvider router={router} />)

    console.log('after render')
    console.log('matches:', router.state.matches)
    console.log('location:', router.state.location)

    // console.log('before load')
    // console.log('matches:', router.state.matches)
    // console.log('location:', router.state.location)
    //
    //
    // await act(async () => {
    //     await router.load()
    // })
    //
    // console.log('after load')
    // console.log('matches:', router.state.matches)
    // console.log('location:', router.state.location)

    return result
}