import React from 'react';
import {components} from '@/slices';
import {SliceZone} from '@prismicio/react';
import {notFound} from 'next/navigation';
import {createClient} from '@/prismicio';

import { getJSONLD } from '@/types/schema';
import Script from 'next/script';

export default async function HomePage() {
  const client = createClient();
  const page = await client.getSingle('home').catch(() => notFound());
  const settings = await client.getSingle('settings');

  const jsonLd = getJSONLD(settings.data);

  return (
      <main className={'min-h-svh w-full overflow-hidden'}>
        {/* SliceZone */}
        {page.data.slices && <SliceZone slices={page.data.slices} components={components}/>}
        {/* Add JSON-LD to your page */}
        <Script id={'ld-json-home'} type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}/>
      </main>
  );
}
