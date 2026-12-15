import { useState } from "react";
import styled from "styled-components";
import { TeamGrid } from "../TeamBuilder/TeamGrid";
import { RosterTable } from "./RosterTable";

type Mode = "cards" | "table";

const modes: Array<{ id: Mode; label: string }> = [
  { id: "cards", label: "Cards" },
  { id: "table", label: "Table" },
];

const Shell = styled.div`
  padding: 128px 6vw 80px;
  max-width: 1320px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 28px;

  h1 {
    font-size: clamp(28px, 4vw, 42px);
    font-weight: 800;
    color: ${({ theme }) => theme.colors.ivory};
  }
`;

const Switch = styled.div`
  display: flex;
  gap: 6px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const Option = styled.button<{ $active: boolean }>`
  padding: 8px 20px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  background: ${({ $active, theme }) => ($active ? theme.colors.ivory : "transparent")};
  color: ${({ $active, theme }) => ($active ? theme.colors.ink : theme.colors.ivory)};
  transition: background 180ms ease, color 180ms ease;
`;

export const RosterBoard = () => {
  const [mode, setMode] = useState<Mode>("cards");

  return (
    <Shell>
      <Header>
        <h1>Roster Board</h1>
        <Switch role="group" aria-label="Choose view">
          {modes.map((m) => (
            <Option key={m.id} $active={mode === m.id} aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>
              {m.label}
            </Option>
          ))}
        </Switch>
      </Header>
      {mode === "cards" ? <TeamGrid /> : <RosterTable />}
    </Shell>
  );
};
