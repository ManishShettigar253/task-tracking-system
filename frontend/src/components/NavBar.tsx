/* eslint-disable max-lines-per-function */
import './NavBar.css';

import { UserAvatar } from '@carbon/icons-react';
import {
  Header,
  HeaderGlobalAction,
  HeaderGlobalBar,
  HeaderMenuItem,
  HeaderName,
  HeaderNavigation,
} from 'carbon-components-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

interface NavBarProps {
  onLogin: () => void;
  onLogout: () => void;
}
const NavBar: React.FC<NavBarProps> = ({ onLogin, onLogout }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const handleLogin = (): void => {
    setIsLoggedIn(true);
    onLogin();
  };

  const handleLogout = (): void => {
    setIsLoggedIn(false);
    onLogout();
  };

  return (
    <Header className="navContainer" aria-label="Task Tracking System">
      <HeaderName href="/home" prefix="IBM" className="navHeader">
        Task Tracking System
      </HeaderName>
      <HeaderNavigation className="navMenu" aria-label="Navigation">
        <HeaderMenuItem className="navMenuItem">
          <Link to="/home">Home</Link>
        </HeaderMenuItem>
        <HeaderMenuItem className="navMenuItem">
          <Link to="/about">About</Link>
        </HeaderMenuItem>
        <HeaderMenuItem className="navMenuItem">
          <Link to="/team">Team</Link>
        </HeaderMenuItem>
        <HeaderMenuItem className="navMenuItem">
          <Link to="/tasks">Tasks</Link>
        </HeaderMenuItem>
      </HeaderNavigation>
      <HeaderGlobalBar className="globalAction">
        {isLoggedIn ? (
          <HeaderGlobalAction
            aria-label="Logout"
            onClick={handleLogout}
            tooltipAlignment="end"
            renderIcon={UserAvatar}
            className="iconStyle"
          />
        ) : (
          <HeaderGlobalAction
            aria-label="Login"
            onClick={handleLogin}
            tooltipAlignment="end"
            renderIcon={UserAvatar}
            className="iconStyle"
          />
        )}
      </HeaderGlobalBar>
    </Header>
  );
};

export default NavBar;
