"use client";

import { useState } from "react";

const samples = {
  eth_blockNumber: {
    request: `{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "eth_blockNumber",
  "params": []
}`,
    response: `{
  "jsonrpc": "2.0",
  "id": 1,
  "result": "0x…"
}`,
  },
  eth_getLogs: {
    request: `{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "eth_getLogs",
  "params": [{
    "address": "0x…",
    "fromBlock": "0x…",
    "toBlock": "0x…",
    "topics": ["0x…RoleGranted"]
  }]
}`,
    response: `{
  "jsonrpc": "2.0",
  "id": 2,
  "result": [{
    "address": "0x…",
    "topics": ["0x…", "0x…role", "0x…account"],
    "blockNumber": "0x…",
    "transactionHash": "0x…",
    "logIndex": "0x4"
  }]
}`,
  },
} as const;

type Method = keyof typeof samples;

export function JsonRpcDemo() {
  const [method, setMethod] = useState<Method>("eth_getLogs");
  const sample = samples[method];

  return (
    <figure className="my-8 border border-line">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <span className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">JSON-RPC sketch</span>
        <div className="flex gap-2">
          {(Object.keys(samples) as Method[]).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={item === method}
              onClick={() => setMethod(item)}
              className={`border px-2 py-1 font-mono text-[11px] ${
                item === method ? "border-accent text-ink" : "border-line text-muted hover:text-ink"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </figcaption>
      <div className="grid md:grid-cols-2">
        <pre className="overflow-x-auto border-b border-line bg-navy px-4 py-4 font-mono text-[12px] leading-6 text-[#d5e2ea] md:border-r md:border-b-0">
          <code>{sample.request}</code>
        </pre>
        <pre className="overflow-x-auto bg-navy-2 px-4 py-4 font-mono text-[12px] leading-6 text-[#d5e2ea]">
          <code>{sample.response}</code>
        </pre>
      </div>
      <p className="border-t border-line px-4 py-2.5 text-[12.5px] leading-5 text-muted">
        Local demonstration of request and response shape. No network is queried, and no endpoint is published.
      </p>
    </figure>
  );
}
