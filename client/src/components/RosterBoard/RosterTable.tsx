import { useMemo, useState } from "react";
import styled from "styled-components";
import { usePlayerStats, type SeasonStats } from "../../data/usePlayerStats";

type SortKey = Exclude<keyof SeasonStats, "PlayerId">;

interface Column {
  key: SortKey;
  label: string;
  align?: "left" | "right";
}

const columns: Column[] = [
  { key: "Player", label: "Player" },
  { key: "GP", label: "GP", align: "right" },
  { key: "G TOT", label: "G", align: "right" },
  { key: "A TOT", label: "A", align: "right" },
  { key: "P TOT", label: "PTS", align: "right" },
];

const Status = styled.p`
  margin-bottom: 16px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.slate};
`;

const TableWrap = styled.div`
  overflow-x: auto;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  min-width: 560px;
`;

const Thead = styled.thead`
  background: rgba(255, 255, 255, 0.05);
`;

const Th = styled.th<{ $align?: "left" | "right"; $active: boolean }>`
  text-align: ${({ $align }) => $align ?? "left"};
  padding: 14px 16px;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ $active, theme }) => ($active ? theme.colors.ivory : theme.colors.slate)};
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  transition: color 160ms ease;

  &:hover {
    color: ${({ theme }) => theme.colors.ivory};
  }
`;

const Tr = styled.tr`
  transition: background 150ms ease;
  &:nth-of-type(odd) {
    background: rgba(255, 255, 255, 0.02);
  }
  &:hover {
    background: rgba(176, 35, 73, 0.14);
  }
`;

const Td = styled.td<{ $align?: "left" | "right" }>`
  padding: 12px 16px;
  text-align: ${({ $align }) => $align ?? "left"};
  color: ${({ theme }) => theme.colors.ivory};
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  white-space: nowrap;
`;

const SortArrow = styled.span`
  margin-left: 4px;
  font-size: 10px;
`;

export const RosterTable = () => {
  const { players, loading, error } = usePlayerStats();
  const [sortKey, setSortKey] = useState<SortKey>("P TOT");
  const [direction, setDirection] = useState<1 | -1>(-1);

  const sorted = useMemo(() => {
    return [...players].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * direction;
      return String(av).localeCompare(String(bv)) * direction;
    });
  }, [players, sortKey, direction]);

  const handleSort = (key: SortKey) => {
    if (key === sortKey) {
      setDirection((d) => (d === 1 ? -1 : 1));
    } else {
      setSortKey(key);
      setDirection(-1);
    }
  };

  return (
    <>
      <Status>
        {loading
          ? "Loading stats. The first load can take a minute."
          : error
            ? `Could not load stats: ${error}`
            : "Season stats from IMLeagues. Click any column to sort."}
      </Status>
      <TableWrap>
        <Table>
          <Thead>
            <tr>
              {columns.map((col) => (
                <Th
                  key={col.key}
                  $align={col.align}
                  $active={sortKey === col.key}
                  onClick={() => handleSort(col.key)}
                  scope="col"
                >
                  {col.label}
                  {sortKey === col.key && <SortArrow>{direction === 1 ? "▲" : "▼"}</SortArrow>}
                </Th>
              ))}
            </tr>
          </Thead>
          <tbody>
            {sorted.map((player) => (
              <Tr key={player.PlayerId || player.Player}>
                {columns.map((col) => (
                  <Td key={col.key} $align={col.align}>
                    {player[col.key]}
                  </Td>
                ))}
              </Tr>
            ))}
          </tbody>
        </Table>
      </TableWrap>
    </>
  );
};
