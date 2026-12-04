import { createHead, UnheadProvider } from '@unhead/react/client';
import Index from '@/pages/Index';

/**
 * The site is a single static page: no router (navigation uses in-page
 * anchors, so it works on any Nsite gateway), no relay connections and no
 * login. Nostr is only used as a public link target.
 */
const head = createHead();

export function App() {
  return (
    <UnheadProvider head={head}>
      <Index />
    </UnheadProvider>
  );
}

export default App;
