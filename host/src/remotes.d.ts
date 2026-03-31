declare module 'app1/App1Card' {
  import type { ComponentType } from 'react';

  const App1Card: ComponentType;
  export default App1Card;
}

declare module 'app2/App2Card' {
  import type { ComponentType } from 'react';

  const App2Card: ComponentType;
  export default App2Card;
}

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

declare module 'app4/App4Card' {
  import type { ComponentType } from 'react';

  export interface App4CardProps {
    title: string;
    description: string;
    nestedTag: string;
  }

  const App4Card: ComponentType<App4CardProps>;
  export default App4Card;
}
