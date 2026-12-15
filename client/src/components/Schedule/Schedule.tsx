import styled from "styled-components";
import { games, type Game } from "../../data/schedule";

const Shell = styled.div`
  padding: 128px 6vw 80px;
  max-width: 960px;
  margin: 0 auto;
  color: ${({ theme }) => theme.colors.ivory};

  h1 {
    font-size: clamp(28px, 4vw, 42px);
    font-weight: 800;
  }
  h2 {
    margin: 40px 0 14px;
    font-size: 20px;
    font-weight: 700;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 12px;

  p {
    font-family: ${({ theme }) => theme.font.display};
    font-weight: 800;
    font-size: 24px;
  }
  span {
    margin-right: 10px;
    font-size: 13px;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.slate};
  }
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Row = styled.li<{ $next?: boolean }>`
  display: grid;
  grid-template-columns: 110px 1fr auto;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border-radius: 16px;
  border: 1px solid ${({ $next, theme }) => ($next ? theme.colors.maroonBright : "rgba(255, 255, 255, 0.1)")};
  background: ${({ $next }) => ($next ? "rgba(176, 35, 73, 0.18)" : "rgba(255, 255, 255, 0.03)")};

  strong {
    display: block;
    font-size: 16px;
  }
  small {
    display: block;
    font-size: 12px;
    color: ${({ theme }) => theme.colors.slate};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr auto;

    > :first-child {
      grid-column: 1 / -1;
    }
  }
`;

const Side = styled.div<{ $win?: boolean }>`
  text-align: right;

  strong {
    color: ${({ $win, theme }) => ($win ? theme.colors.gold : theme.colors.ivory)};
  }
`;

const formatDate = (date: string) =>
  new Date(`${date}T00:00`).toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" });

const resultOf = ({ us, them }: NonNullable<Game["score"]>) => (us > them ? "W" : us < them ? "L" : "T");

const GameRow = ({ game, next = false }: { game: Game; next?: boolean }) => (
  <Row $next={next}>
    <div>
      <strong>{formatDate(game.date)}</strong>
      <small>{game.time}</small>
    </div>
    <div>
      {next && <small>Next game</small>}
      <strong>
        {game.home ? "vs" : "at"} {game.opponent}
      </strong>
      <small>{game.location}</small>
    </div>
    <Side $win={game.score && resultOf(game.score) === "W"}>
      {game.score ? (
        <strong>
          {resultOf(game.score)} {game.score.us}-{game.score.them}
        </strong>
      ) : (
        game.bus && <small>Bus {game.bus}</small>
      )}
    </Side>
  </Row>
);

export const Schedule = () => {
  // en-CA gives YYYY-MM-DD in local time, matching the game dates
  const today = new Date().toLocaleDateString("en-CA");
  const upcoming = games.filter((g) => !g.score && g.date >= today);
  // Newest first. Past games still waiting on a score are listed here too.
  const past = games.filter((g) => g.score || g.date < today).reverse();

  const count = (result: string) => games.filter((g) => g.score && resultOf(g.score) === result).length;
  const ties = count("T");

  return (
    <Shell>
      <Header>
        <h1>Schedule</h1>
        <p>
          <span>Record</span>
          {count("W")}-{count("L")}
          {ties > 0 && `-${ties}`}
        </p>
      </Header>

      <h2>Upcoming games</h2>
      {upcoming.length > 0 ? (
        <List>
          {upcoming.map((game, i) => (
            <GameRow key={game.date} game={game} next={i === 0} />
          ))}
        </List>
      ) : (
        <p>No games left this season.</p>
      )}

      <h2>Results</h2>
      <List>
        {past.map((game) => (
          <GameRow key={game.date} game={game} />
        ))}
      </List>
    </Shell>
  );
};
