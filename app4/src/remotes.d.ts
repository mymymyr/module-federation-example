declare module 'app3/App3Card' {
  import type { ComponentType } from 'react';

  export interface App3CardProps {
    title: string;
    description: string;
    tag: string;
  }

  const App3Card: ComponentType<App3CardProps>;
  export default App3Card;
}
