import { report } from "../lib/check";

// Read the environment on every request (server side), not once at build time.
export const dynamic = "force-dynamic";

export default function Home() {
  const { context, vars, setCount, total } = report();
  return (
    <main>
      <h1>Vault self-service sandbox</h1>
      <p>
        Deployment: <code>{context.VERCEL_ENV ?? "local"}</code>, branch: <code>{context.VERCEL_GIT_COMMIT_REF ?? "-"}</code>
      </p>
      <p>
        {setCount} of {total} expected variables are set. Only names are shown, never values.
      </p>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={cell}>Name</th>
            <th style={cell}>Kind</th>
            <th style={cell}>Status</th>
          </tr>
        </thead>
        <tbody>
          {vars.map((v) => (
            <tr key={v.name}>
              <td style={cell}>
                <code>{v.name}</code>
              </td>
              <td style={cell}>{v.isPublic ? "public (browser)" : "server only"}</td>
              <td style={cell}>{v.set ? "set" : "NOT SET"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

const cell = { border: "1px solid #ccc", padding: "0.4rem 0.6rem", textAlign: "left" };
