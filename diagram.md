# Round trip: phone -> Pages -> Worker -> back

```mermaid
sequenceDiagram
    participant U as Phone
    participant P as Cloudflare Pages<br/>site/index.html
    participant W as Cloudflare Worker<br/>worker/worker.js
    U->>P: GET livnat-benson.pages.dev
    P-->>U: HTML, CSS and JavaScript
    Note over U: tap: "Does it contain nuts?"
    U->>W: fetch /?dish=1
    W-->>U: JSON {dish, nuts, answer}
    Note over U: the answer appears next to the dish
```

The page is loaded once from Pages. After that the browser talks to the Worker directly, so the Worker must allow the page's address with the `Access-Control-Allow-Origin` header.

# Tunnel: visitor -> my computer

```mermaid
flowchart LR
    V["Visitor's phone"] --> C["Cloudflare<br/>random trycloudflare.com address"]
    C --> T["cloudflared on my computer"]
    T --> L["127.0.0.1:8000<br/>local/hello.html and /mcp"]
```

Closing `cloudflared` removes the middle link, and the visitor gets Error 1033.
