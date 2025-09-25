import { Model } from '@/components/stories/Model';
import dynamic from 'next/dynamic';
import React, { lazy, Suspense, useState } from 'react';
// @ts-ignore
const Buttons: any = dynamic(() => import("cards/button"), { ssr: false })

export default function Home() {
  
  return (
    <div className="">

      <Suspense fallback={
        <div className='flex items-center justify-center'>
          Loading...
        </div>
      }>
      
        <Buttons />
        
      </Suspense>
    </div>
  );
}
