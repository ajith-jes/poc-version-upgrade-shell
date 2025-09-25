import React, { lazy, Suspense } from 'react';

// @ts-ignore
const Cards = lazy(() => import('cards/pages/text/index'));

export default function CardsPage() {

    return (
        <div>
            <Suspense fallback={
                <div className='flex items-center justify-center'>
                    Loading ...
                </div>
            }>
                <Cards />
            </Suspense>
        </div>
    )
}
