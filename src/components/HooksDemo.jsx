import { useCounter } from "../hooks/useCounter";
import { useToggle } from "../hooks/useToggle";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useFetch } from "../hooks/useFetch";
import { useInput } from "../hooks/useInput";
import { useDebounce } from "../hooks/useDebounce";
import { usePrevious } from "../hooks/usePrevious";
import { useHover } from "../hooks/useHover";
import { useTitle } from "../hooks/useTitle";
import { useTimeout } from "../hooks/useTimeout";
import { useClipboard } from "../hooks/useClipboard";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useOnlineStatus } from "../hooks/useOnlineStatus";
import { useGeolocation } from "../hooks/useGeolocation";
import { useTheme } from "../hooks/useTheme";
import { useState } from "react";

export default function HooksDemo() {
  // 1. Counter
  const { count, increment, decrement, reset } = useCounter(0);

  // 2. Toggle
  const [isOpen, toggle] = useToggle();

  // 3. LocalStorage
  const [themeLS, setThemeLS] = useLocalStorage("theme", "dark");

  // 4. Fetch
  const { data, loading } = useFetch("https://jsonplaceholder.typicode.com/posts/1");

  // 5. Input
  const input = useInput("");

  // 6. Debounce
  const debouncedValue = useDebounce(input.value, 1000);

  // 7. Previous
  const prev = usePrevious(count);

  // 8. Hover
  const [hovered, ref] = useHover();

  // 9. Title
  useTitle(`Count: ${count}`);

  // 10. Timeout
  useTimeout(() => console.log("Timeout fired!"), 3000);

  // 11. Clipboard
  const { copy } = useClipboard();

  // 12. MediaQuery
  const isMobile = useMediaQuery("(max-width: 768px)");

  // 13. Online status
  const isOnline = useOnlineStatus();

  // 14. Geolocation
  const { latitude, longitude } = useGeolocation();

  // 15. Theme
  const { theme, toggleTheme } = useTheme("light");

  return (
    <div className={`hooks-grid ${theme}`}>
      {/* Counter */}
      <div className="card">
        <h3>useCounter</h3>
        <p>Count: {count} (prev: {prev ?? "-"})</p>
        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
        <button onClick={reset}>Reset</button>
      </div>

      {/* Toggle */}
      <div className="card">
        <h3>useToggle</h3>
        <p>State: {isOpen ? "ON" : "OFF"}</p>
        <button onClick={toggle}>Toggle</button>
      </div>

      {/* LocalStorage */}
      <div className="card">
        <h3>useLocalStorage</h3>
        <p>Saved Theme: {themeLS}</p>
        <button onClick={() => setThemeLS("dark")}>Dark</button>
        <button onClick={() => setThemeLS("light")}>Light</button>
      </div>

      {/* Fetch */}
      <div className="card">
        <h3>useFetch</h3>
        {loading ? <p>Loading...</p> : <p>{data?.title}</p>}
      </div>

      {/* Input & Debounce */}
      <div className="card">
        <h3>useInput + useDebounce</h3>
        <input {...input} placeholder="Type here..." />
        <p>Debounced: {debouncedValue}</p>
      </div>

      {/* Hover */}
      <div className="card" ref={ref}>
        <h3>useHover</h3>
        <p>{hovered ? "Hovering 👆" : "Not hovering"}</p>
      </div>

      {/* Timeout */}
      <div className="card">
        <h3>useTimeout</h3>
        <p>Logs message after 3s (check console)</p>
      </div>

      {/* Clipboard */}
      <div className="card">
        <h3>useClipboard</h3>
        <button onClick={() => copy("Hello from hooks!")}>Copy Text</button>
      </div>

      {/* MediaQuery */}
      <div className="card">
        <h3>useMediaQuery</h3>
        <p>{isMobile ? "📱 Mobile" : "🖥️ Desktop"}</p>
      </div>

      {/* OnlineStatus */}
      <div className="card">
        <h3>useOnlineStatus</h3>
        <p>{isOnline ? "✅ Online" : "❌ Offline"}</p>
      </div>

      {/* Geolocation */}
      <div className="card">
        <h3>useGeolocation</h3>
        <p>Lat: {latitude ?? "?"}</p>
        <p>Lng: {longitude ?? "?"}</p>
      </div>

      {/* Theme */}
      <div className="card">
        <h3>useTheme</h3>
        <p>Current: {theme}</p>
        <button onClick={toggleTheme}>Toggle Theme</button>
      </div>
    </div>
  );
}
