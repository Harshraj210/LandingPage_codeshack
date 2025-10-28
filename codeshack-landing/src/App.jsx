import React, { useState } from 'react';

import CodeShackPreloader from './components/CodeShackPreloader.jsx';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleAnimationComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      
      {isLoading && <CodeShackPreloader onAnimationComplete={handleAnimationComplete} />}

      <main className="p-10 text-center">
        <h1 className="text-3xl font-bold">Landing page for CodeShack</h1>
        <p className="mt-4">All contents for codeshack</p>
      </main>
    </>
  );
}

export default App;