import * as React from "react"
import source from "../tokens/tokens.json"
import flat from "../tokens/dist/tokens.json"

type Node = { $value?: string | number; $description?: string; [key: string]: unknown }
const values = flat as Record<string, string>

/** Lists one group of tokens/tokens.json, so these pages can never fall behind the tokens. */
export function Tokens({ group, prefix, sample }: { group: string; prefix: string; sample: "color" | "size" | "radius" | "shadow" | "text" }) {
  const node = group.split(".").reduce((n, key) => n[key] as Node, source as unknown as Node)
  const rows = Object.entries(node).filter(([key]) => !key.startsWith("$")) as [string, Node][]
  return (
    <div className="yq-table-wrap sb-unstyled">
      <table className="yq-tokens">
        <thead><tr><th>Token</th><th>Sample</th><th>Value</th><th>Use</th></tr></thead>
        <tbody>
          {rows.map(([key, token]) => {
            const name = `${prefix}-${key}`
            return (
              <tr key={key}>
                <td><code>--{name}</code></td>
                <td><Sample kind={sample} value={values[name]} /></td>
                <td><code>{values[name]}</code></td>
                <td>{token.$description}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function Sample({ kind, value }: { kind: string; value: string }) {
  if (kind === "color") return <span className="yq-swatch" style={{ background: value }} />
  if (kind === "radius") return <span className="yq-box" style={{ borderRadius: value }} />
  if (kind === "shadow") return <span className="yq-box" style={{ boxShadow: value }} />
  if (kind === "text") return <span style={{ fontSize: value, lineHeight: 1.1, fontWeight: 600, whiteSpace: "nowrap" }}>Yi Quan</span>
  return <span className="yq-bar" style={{ width: value }} />
}

const files = import.meta.glob("../logos/*.svg", { eager: true, query: "?url", import: "default" }) as Record<string, string>

export function Logos({ names }: { names: [file: string, use: string][] }) {
  return (
    <div className="yq-logos sb-unstyled">
      {names.map(([file, use]) => (
        <figure key={file}>
          <div className={/on-navy|white/.test(file) ? "yq-stage yq-stage-navy" : "yq-stage"}>
            <img src={files[`../logos/${file}.svg`]} alt={file} />
          </div>
          <figcaption><code>{file}.svg</code><span>{use}</span></figcaption>
        </figure>
      ))}
    </div>
  )
}
