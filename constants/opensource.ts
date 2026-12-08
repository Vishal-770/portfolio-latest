export interface OpenSourcePR {
  number: number;
  title: string;
  url: string;
}

export interface OpenSourceRepo {
  id: string;
  name: string;
  url: string;
  description: string;
  prs: OpenSourcePR[];
  tags: string[];
}

export const openSourceRepos: OpenSourceRepo[] = [
  {
    id: "tokio",
    name: "tokio-rs/tokio",
    url: "https://github.com/tokio-rs/tokio",
    description:
      "Contributed to Tokio, the asynchronous runtime for Rust, improving macro hygiene in select!.",
    prs: [
      {
        number: 8712,
        title: "macros: suppress clippy::redundant_pub_crate in select!",
        url: "https://github.com/tokio-rs/tokio/pull/8712",
      },
    ],
    tags: ["Contributed", "Rust", "Async", "Macros"],
  },
  {
    id: "tauri",
    name: "tauri-apps/tauri",
    url: "https://github.com/tauri-apps/tauri",
    description:
      "Contributed to the upstream Tauri framework bundler, adding configurable compression support for Debian packages.",
    prs: [
      {
        number: 16198,
        title: "feat(bundler): add compression option for deb bundles",
        url: "https://github.com/tauri-apps/tauri/pull/16198",
      },
    ],
    tags: ["Contributed", "Rust", "Desktop", "Bundler"],
  },
  {
    id: "quinn",
    name: "quinn-rs/quinn",
    url: "https://github.com/quinn-rs/quinn",
    description:
      "Contributed to Quinn, the async-first pure-Rust implementation of the IETF QUIC transport protocol.",
    prs: [
      {
        number: 2904,
        title: "docs(quinn): clarify peer certificate verification timing and usage",
        url: "https://github.com/quinn-rs/quinn/pull/2904",
      },
    ],
    tags: ["Contributed", "Rust", "QUIC", "Networking"],
  },
  {
    id: "rabbitmq-server",
    name: "rabbitmq/rabbitmq-server",
    url: "https://github.com/rabbitmq/rabbitmq-server",
    description:
      "Contributed merged fixes and enhancements to the RabbitMQ message broker, covering quorum queue long-name handling, Management API property lookup resilience, TLS certificate health checks, listener startup delays, and stream x-max-age equivalence.",
    prs: [
      {
        number: 17509,
        title: "Fix quorum queue administrative operations crash for long names",
        url: "https://github.com/rabbitmq/rabbitmq-server/pull/17509",
      },
      {
        number: 17370,
        title: "Make management property lookup resilient to duplicate keys and scalar values",
        url: "https://github.com/rabbitmq/rabbitmq-server/pull/17370",
      },
      {
        number: 17345,
        title: "Handle error tuples and RFC 5280 UTC time in certificate expiration health check",
        url: "https://github.com/rabbitmq/rabbitmq-server/pull/17345",
      },
      {
        number: 17289,
        title: "Add configurable startup delay for client connection listeners",
        url: "https://github.com/rabbitmq/rabbitmq-server/pull/17289",
      },
      {
        number: 17259,
        title: "Improve x-max-age equivalence check ergonomics",
        url: "https://github.com/rabbitmq/rabbitmq-server/pull/17259",
      },
    ],
    tags: ["Contributed", "Erlang", "Distributed Systems", "Message Broker"],
  },
];
