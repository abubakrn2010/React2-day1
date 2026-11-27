
import  { useEffect, useRef, useState } from 'react'

const UserRev = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const inputRef2 = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
   const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const [str, setstr] = useState('');
    const [count, setCount] = useState(0);
  const refCount = useRef(0);
  const [render, setRender] = useState(0);
    let variable = 0;

  const ref = useRef(0);
  const [state, setState] = useState(0);
  const [render2, setRender2] = useState(0);

    const [str2, setStr2] = useState('');
  const [count2, setCount2] = useState(0);

  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current++;

    console.log('Commit count:', renderCount.current);
  });

  return (
    <div>
      <div>
        <h1>Input Focus</h1>
        <input ref={inputRef} className="border" placeholder="Enter your name..." />

        <button onClick={() => inputRef.current?.focus()}>
          Focus Input
        </button>
      </div>

      <br /><br />

      <div>
        <h1>Clear Input</h1>
        <input ref={inputRef2} className="border" placeholder="Type something..." />

        <button onClick={() => {
          if (inputRef2.current) {
            inputRef2.current.value = '';
            setstr('');
          }
        }}>
          Clear
        </button>

        <button onClick={() => setstr(inputRef2.current?.value || '')}>
          Get Value
        </button>

        <h1>Input Value: {str}</h1>
      </div>

      <br /><br />

      <div>
        <h1>Change Element Color</h1>

        <div ref={boxRef} className="border w-40 h-40">
        </div>

        <button onClick={() => boxRef.current && (boxRef.current.style.backgroundColor = 'red')}>
          Red
        </button>

        <button onClick={() => boxRef.current && (boxRef.current.style.backgroundColor = 'green')}>
          Green
        </button>

        <button onClick={() => boxRef.current && (boxRef.current.style.backgroundColor = 'blue')}>
          Blue
        </button>
      </div><br /><br />

      <div>
      <h1>Navigation</h1>

      <button onClick={() => homeRef.current?.scrollIntoView({ behavior: 'smooth' })}>Home</button>
      <button onClick={() => aboutRef.current?.scrollIntoView({ behavior: 'smooth' })}>About</button>
      <button onClick={() => productsRef.current?.scrollIntoView({ behavior: 'smooth' })}>Products</button>
      <button onClick={() => contactRef.current?.scrollIntoView({ behavior: 'smooth' })}>Contact</button>

      <div ref={homeRef} className="h-screen bg-red-300 p-10">
        <h1>Home</h1>
      </div>

      <div ref={aboutRef} className="h-screen bg-green-300 p-10">
        <h1>About</h1>
      </div>

      <div ref={productsRef} className="h-screen bg-blue-300 p-10">
        <h1>Products</h1>
      </div>

      <div ref={contactRef} className="h-screen bg-yellow-300 p-10">
        <h1>Contact</h1>
      </div>
    </div><br /><br />

     <div>
      <h1>State Counter: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increment State
      </button>

      <br /><br />

      <h1>Ref Counter (last render): {refCount.current}</h1>

      <button onClick={() => refCount.current++}>
        Increment Ref
      </button>

      <br /><br />

      <button onClick={() => setRender(render + 1)}>
        Force Re-render
      </button>
    </div><br /><br />


     <div>
      <h1>Variable Counter: {variable}</h1>

      <button onClick={() => {
        variable++;
        console.log('Variable:', variable);
      }}>
        Increment Variable
      </button>

      <br /><br />

      <h1>Ref Counter: {ref.current}</h1>

      <button onClick={() => {
        ref.current++;
        console.log('Ref:', ref.current);
      }}>
        Increment Ref
      </button>

      <br /><br />

      <h1>State Counter: {state}</h1>

      <button onClick={() => {
        setState(state + 1);
        console.log('State:', state + 1);
      }}>
        Increment State
      </button>

      <br /><br />

      <button onClick={() => setRender2(render2 + 1)}>
        Force Re-render
      </button>
    </div><br /><br />

    <div>
      <h1>Render Tracker</h1>

      <input
        className="border"
        placeholder="Enter some text..."
        value={str2}
        onChange={(e) => setStr2(e.target.value)}
      />

      <br /><br />

      <h1>Counter: {count2}</h1>

      <button onClick={() => setCount2(count + 1)}>
        Increment
      </button>

      <br /><br />

      <h1>Commit Count: {renderCount.current}</h1>
    </div>

    </div>
  );
}

export default UserRev
