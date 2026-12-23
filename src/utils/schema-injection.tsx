import {
  getJSONLD,
  CONTACTJSONLD,
  getAboutUsJSONLD,
  TESTIMONIALJSONLD,
  FAQJSONLD,
  ORTHOTICSJSONLD,
  PODIATRYJSONLD,
  FOOTCAREJSONLD,
  NEWPATIENTJSONLD,
} from '@/types/schema';
import { createClient } from '@/prismicio';

type Props = {
  uid: string;
};

export default async function SchemaInjector({uid}: Props) {
  const client = createClient();
  const settings = await client.getSingle('settings');

  const schemaMap: Record<string, object> = {
    'contact-us': CONTACTJSONLD,
    'about-us': getAboutUsJSONLD(settings.data),
    'faqs': FAQJSONLD,
    'orthotics-insoles': ORTHOTICSJSONLD,
    'podiatry': PODIATRYJSONLD,
    'foot-care': FOOTCAREJSONLD,
    'case-studies--testimonials' : TESTIMONIALJSONLD,
    'new-patient' : NEWPATIENTJSONLD,
    'default': getJSONLD(settings.data), // Fallback schema
    // Add more as needed
  };

  const schema = schemaMap[uid] ?? getJSONLD(settings.data);

  return (
      <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}}
      />
  );
}
