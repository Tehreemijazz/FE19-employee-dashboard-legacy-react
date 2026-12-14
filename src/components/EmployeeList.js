import React from "react";

class EmployeeList extends React.Component {
  render() {
    const { employees, auth, onSelect } = this.props;
    if (!employees.length) return <p className="muted">No employees match your search.</p>;
    return (
      <ul className="list">
        {employees.map((e) => (
          <li key={e.id}>
            <div>
              <strong>{e.name}</strong>
              <span className="muted"> {e.role} · {e.dept}</span>
            </div>
            <button onClick={() => onSelect(e)} disabled={!auth.isAdmin} title={auth.isAdmin ? "" : "Admins only"}>
              Select
            </button>
          </li>
        ))}
      </ul>
    );
  }
}
export default EmployeeList;
