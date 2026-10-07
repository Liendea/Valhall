"use client";

import { useEffect, useState } from "react";
import { Select, Stack, Text } from "@sanity/ui";
import { set, unset, useClient, type StringInputProps } from "sanity";

// Dropdown för navLink.target. Sektionerna är objekt inuti homePage och kan
// därför inte pekas ut med `reference` — i stället läser vi deras ankare
// direkt och låter redaktören välja bland dem som faktiskt finns.

type Option = { anchor: string; title: string };

const query = `*[_type == "homePage"][0].pageBuilder[defined(anchor.current)]{
  "anchor": anchor.current,
  title
}`;

export function SectionAnchorInput(props: StringInputProps) {
  const { value, onChange, readOnly, elementProps } = props;
  // "drafts" så att en sektion som lagts till men inte publicerats än syns.
  const client = useClient({ apiVersion: "2025-02-19" });
  const [options, setOptions] = useState<Option[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    client
      .fetch<Option[] | null>(query, {}, { perspective: "drafts" })
      .then((result) => {
        if (!cancelled) setOptions(result ?? []);
      })
      .catch(() => {
        if (!cancelled) setOptions([]);
      });
    return () => {
      cancelled = true;
    };
  }, [client]);

  if (options === null) {
    return (
      <Text muted size={1}>
        Hämtar sektioner…
      </Text>
    );
  }

  // Sektionen kan ha tagits bort eller fått nytt ankare efter att länken sattes.
  const isMissing = Boolean(value) && !options.some((o) => o.anchor === value);

  return (
    <Stack space={3}>
      <Select
        {...elementProps}
        value={value ?? ""}
        readOnly={readOnly}
        onChange={(event) => {
          const next = event.currentTarget.value;
          onChange(next ? set(next) : unset());
        }}
      >
        <option value="">Välj sektion…</option>
        {isMissing && <option value={value}>Saknas: #{value}</option>}
        {options.map((o) => (
          <option key={o.anchor} value={o.anchor}>
            {o.title} (#{o.anchor})
          </option>
        ))}
      </Select>
      {isMissing && (
        <Text size={1}>
          Sektionen med ankaret #{value} finns inte längre på startsidan.
        </Text>
      )}
      {options.length === 0 && (
        <Text muted size={1}>
          Inga sektioner har ett ankare än. Sätt ett under Home Page → Sections.
        </Text>
      )}
    </Stack>
  );
}
