// src/test/setup.ts

import 'global-jsdom/register'

export const mochaHooks = {
    async afterEach() {
        await new Promise((r) => setTimeout(r, 0))
    }
}