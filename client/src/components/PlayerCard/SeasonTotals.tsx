import styled from "styled-components";
import { seasonTotals, type Player } from "../../data/types";

const Grid = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px 24px;
  width: 100%;

  div {
    display: flex;
    flex-direction: column-reverse;
    text-align: center;
  }
  dt {
    font-family: ${({ theme }) => theme.font.mono};
    font-size: 10px;
    letter-spacing: 0.08em;
    color: ${({ theme }) => theme.colors.slate};
  }
  dd {
    font-family: ${({ theme }) => theme.font.display};
    font-weight: 700;
    font-size: 22px;
    color: ${({ theme }) => theme.colors.ivory};
  }
`;

export const SeasonTotals = ({ player }: { player: Player }) => (
  <Grid>
    {seasonTotals(player).map((s) => (
      <div key={s.label}>
        <dt>{s.label}</dt>
        <dd>{s.value}</dd>
      </div>
    ))}
  </Grid>
);
