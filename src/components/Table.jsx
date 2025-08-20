
import { useNavigate } from "react-router-dom";

export default function Table({ columns, data, rowLink }) {
  const nav = useNavigate();

  return (
    <table className="table">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.key}>{col.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr
            key={row.id}
            style={{ cursor: rowLink ? "pointer" : "default" }}
            onClick={() => rowLink && nav(rowLink(row))}
          >
            {columns.map((col) => (
              <td key={col.key}>
                {col.render ? col.render(row[col.key], row) : row[col.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
