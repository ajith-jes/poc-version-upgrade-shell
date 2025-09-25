import dynamic from 'next/dynamic';
import React, { lazy, Suspense } from 'react';
// @ts-ignore
const Button: any = dynamic(() => import("cards/button"), { ssr: false })

export default function Home() {
  return (
    <div className="">
      <Suspense fallback={
        <div className='flex items-center justify-center'>
          Loading...
        </div>
      }>
        <Button />
      </Suspense>
    </div>
  );
}
