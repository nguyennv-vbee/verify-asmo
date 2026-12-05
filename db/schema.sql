-- Applied automatically by `npm run certs:import`. Safe to run more than once.

create table if not exists certificates (
  id              bigint generated always as identity primary key,
  code            text not null unique,   -- exactly as printed on the certificate
  full_name       text not null,          -- exactly as printed; lookups must match it character for character
  award           text not null,          -- e.g. "Huy chương Vàng"
  contest         text,                   -- e.g. "ASMO 2026 - Toán lớp 5"
  issued_on       date,
  revoked_at      timestamptz,            -- set to withdraw a certificate without deleting it
  created_at      timestamptz not null default now()
);

-- Every lookup, for rate limiting and for auditing. No raw IP address is stored.
create table if not exists verify_attempts (
  id         bigint generated always as identity primary key,
  ip_hash    text not null,
  code       text not null,
  matched    boolean not null,
  created_at timestamptz not null default now()
);

create index if not exists verify_attempts_ip_time on verify_attempts (ip_hash, created_at);
