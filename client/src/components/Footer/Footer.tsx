import { FaInstagram } from "react-icons/fa6";
import styled from "styled-components";

export const INSTAGRAM_URL = "https://www.instagram.com/utschkymens/reels/";

const Bar = styled.footer`
  display: flex;
  justify-content: center;
  padding: 28px 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
`;

const Link = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 22px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.colors.maroonBright};
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.ivory};
  transition: background 180ms ease;

  svg {
    font-size: 20px;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.maroonBright};
  }
`;

export const Footer = () => (
  <Bar>
    <Link href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
      <FaInstagram aria-hidden="true" />
      Follow @utschkymens
    </Link>
  </Bar>
);
