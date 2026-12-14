import React from "react";
import { EMPLOYEES } from "./data";
import Card from "./components/Card";
import ErrorBoundary, { withErrorBoundary } from "./components/ErrorBoundary";
import FancyInput from "./components/FancyInput";
import SearchFilter from "./components/SearchFilter";
import EmployeeListBase from "./components/EmployeeList";
import BuggyProfile from "./components/BuggyProfile";
import withAuthLogging from "./hoc/withAuthLogging";

// HOC applied: adds `auth` + logging. Compose with the error-boundary HOC too.
const AdminEmployeeList = withAuthLogging(EmployeeListBase, { name: "Admin Ayesha", role: "admin" });
const ViewerEmployeeList = withAuthLogging(EmployeeListBase, { name: "Guest", role: "viewer" });
const SafeProfile = withErrorBoundary(BuggyProfile, "Profile panel");

export default class App extends React.Component {
  state = { selected: null };

  // 1) createRef: object ref with `.current`
  searchRef = React.createRef();
  // 2) callback ref: function called with the node on mount / null on unmount
  headingNode = null;
  setHeadingRef = (node) => { this.headingNode = node; };

  componentDidMount() {
    this.searchRef.current.focus();                 // focus on load
    if (this.headingNode) this.headingNode.dataset.ready = "true";
  }

  select = (employee) => this.setState({ selected: employee });

  render() {
    return (
      <main>
        <h1 ref={this.setHeadingRef}>Employee dashboard</h1>

        <ErrorBoundary name="Directory">
          <SearchFilter
            items={EMPLOYEES}
            render={({ query, setQuery, filtered }) => (
              <Card
                title="Directory"
                actions={<button onClick={() => this.searchRef.current.focus()}>Focus search</button>}
              >
                <FancyInput
                  ref={this.searchRef}
                  placeholder="Search name, role or department"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <h3>Admin view</h3>
                <AdminEmployeeList employees={filtered} onSelect={this.select} />
                <h3>Viewer view</h3>
                <ViewerEmployeeList employees={filtered} onSelect={this.select} />
              </Card>
            )}
          />
        </ErrorBoundary>

        <Card title="Selected employee">
          {/* Isolated boundary: a crash here leaves the directory working */}
          <SafeProfile employee={this.state.selected} />
        </Card>

        <Card title="Custom fallback UI">
          <ErrorBoundary
            name="Report"
            fallback={(err, reset) => (
              <div className="fallback" role="alert">
                <p>Report unavailable: {err.message}</p>
                <button onClick={reset}>Reload report</button>
              </div>
            )}
          >
            <BuggyProfile employee={{ name: "Report widget" }} />
          </ErrorBoundary>
        </Card>
      </main>
    );
  }
}
