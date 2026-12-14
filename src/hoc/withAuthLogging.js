import React from "react";

/**
 * HOC: adds logging + authentication info to any component.
 * - Injects `auth` prop ({ user, role, isAdmin }).
 * - Logs mount/unmount and every prop change.
 * - Passes ALL other props through untouched ({...this.props}).
 * - Forwards a ref to the wrapped component via forwardRef.
 */
export default function withAuthLogging(WrappedComponent, user = { name: "Guest", role: "viewer" }) {
  const wrappedName = WrappedComponent.displayName || WrappedComponent.name || "Component";

  class WithAuthLogging extends React.Component {
    static displayName = `withAuthLogging(${wrappedName})`;

    componentDidMount() { console.log(`[log] ${wrappedName} mounted for ${user.name}`); }
    componentDidUpdate(prev) {
      if (prev !== this.props) console.log(`[log] ${wrappedName} props changed`, this.props);
    }
    componentWillUnmount() { console.log(`[log] ${wrappedName} unmounted`); }

    render() {
      const { forwardedRef, ...rest } = this.props;
      const auth = { ...user, isAdmin: user.role === "admin" };
      return <WrappedComponent ref={forwardedRef} auth={auth} {...rest} />;
    }
  }

  return React.forwardRef((props, ref) => <WithAuthLogging {...props} forwardedRef={ref} />);
}
