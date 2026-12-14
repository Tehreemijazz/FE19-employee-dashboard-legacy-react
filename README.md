# FE19 – Employee Dashboard (Legacy React Patterns, Class Components)

Run: `npm install && npm start`
Tip: in development, CRA shows a red error overlay on caught errors — press Esc / the X to see the boundary's fallback UI.

## Requirement map
| # | Requirement | Where |
|---|---|---|
| 1 | Class-component dashboard | `App.js`, all of `components/` |
| 2–3 | Error Boundary + fallback UI | `components/ErrorBoundary.js` |
| 4 | Reusable error handling | `<ErrorBoundary name fallback onError>` and `withErrorBoundary(Component)` |
| 5 | `createRef()` focus | `App.searchRef` focuses the search input on mount and via "Focus search" |
| 6–7 | HOC + prop passing | `hoc/withAuthLogging.js` injects `auth`, logs lifecycle, spreads `{...rest}` |
| 8 | Render Props | `components/SearchFilter.js` |
| 9 | Composition | `Card` takes `title`, `actions`, `children` |
| 10 | Error handling across the tree | Directory, Profile and Report each sit in their own boundary; one failing never blanks the others |

## 11. HOCs vs Render Props
| | HOC | Render Props |
|---|---|---|
| Shape | Function: `Component => EnhancedComponent` | Component with a function prop (`render` / `children`) |
| Applied | Once, at definition time (outside render) | At render time, inline in JSX |
| Shares | Props, lifecycle behaviour, wrappers | State and logic, via function arguments |
| Pros | Concise at use site; easy to stack (`withA(withB(C))`) | Data flow is explicit; no naming collisions; dynamic per render |
| Cons | Prop-name collisions; "wrapper hell"; hides where props come from; refs need `forwardRef`; must not be created inside `render` | Nested callbacks ("callback hell"); creates a new function each render |
| Here | `withAuthLogging` adds `auth` + logs | `SearchFilter` supplies `query`, `setQuery`, `filtered` |

Modern React replaces both with custom Hooks, but both are common in legacy code.

## 12. How class-component refs work
A ref is an escape hatch to a DOM node or a class-component instance, outside the normal props/state flow.
- `createRef()`: `this.input = React.createRef()`, then `<input ref={this.input} />`. React sets `this.input.current` to the DOM node after mount and back to `null` on unmount. Use it in `componentDidMount` or event handlers, never during render.
- Callback refs: `ref={(node) => this.node = node}` (or a bound method). React calls it with the node on mount and `null` on unmount. Gives finer control (e.g. run code when the node attaches). Inline arrow functions are called twice on every update (null, then node), so prefer a class method.
- On a class component, `ref` gives the component *instance* (its methods). On a DOM element, it gives the DOM node. Function components have no instance, so they need `forwardRef`.
- Forwarding refs: `React.forwardRef((props, ref) => <input ref={ref} />)` passes a parent's ref through to an inner element (`FancyInput`; also used inside `withAuthLogging`, since `ref` is not a normal prop and HOCs would otherwise swallow it).
- Use refs for focus, text selection, media playback and measuring; not for things props/state can do.

## 13. Error Boundaries vs try/catch
| | try/catch | Error Boundary |
|---|---|---|
| Catches | Errors in imperative code you wrap | Errors thrown while **rendering**, in lifecycle methods and in constructors of the child tree |
| Style | Imperative | Declarative; renders a fallback UI |
| Scope | One block of code | Whole subtree below it |
| Async / event handlers | Yes (with `await` / inside handler) | **No** |
| Needs | Nothing | A class component with `getDerivedStateFromError` and/or `componentDidCatch` |

- `static getDerivedStateFromError(error)`: render phase, must be pure; returns state that switches on the fallback.
- `componentDidCatch(error, info)`: commit phase; for side effects like logging (`info.componentStack`).

**Limitations** (use try/catch for these): event handlers, asynchronous code (`setTimeout`, promises), server-side rendering, and errors thrown by the boundary itself (a parent boundary must catch those). A boundary only protects the components *below* it.

## Legacy project structure
Older apps group by type: `components/`, `containers/` (stateful classes), `hoc/`, `utils/`, `reducers/`, with `index.js` rendering `<App />`. This project follows that layout in miniature.
