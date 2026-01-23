/* eslint-disable max-lines-per-function */
import './NavBar.css';

import { UserAvatar, Home, Information, User, Task } from '@carbon/icons-react';
import {
  Header,
  HeaderContainer,
  HeaderGlobalAction,
  HeaderGlobalBar,
  HeaderMenuButton,
  HeaderMenuItem,
  HeaderName,
  HeaderNavigation,
  SideNav,
  SideNavItems,
  SideNavLink,
  SkipToContent,
} from 'carbon-components-react';
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const CustomHeaderMenuItem: any = HeaderMenuItem;
const CustomSideNavLink: any = SideNavLink;

interface NavBarProps {
  isLoggedIn: boolean;
  onLogout: () => void;
}

const NavBar: React.FC<NavBarProps> = ({ isLoggedIn, onLogout }) => {
  const navigate = useNavigate();

  const handleLogin = (): void => {
    navigate('/');
  };

  const handleLogout = (): void => {
    onLogout();
    navigate('/');
  };

  return (
    <HeaderContainer
      render={({ isSideNavExpanded, onClickSideNavExpand }) => (
        <Header className="navContainer" aria-label="Task Tracking System">
          <SkipToContent />
          <HeaderMenuButton
            aria-label="Open menu"
            onClick={onClickSideNavExpand}
            isActive={isSideNavExpanded}
          />
          <HeaderName href="/home" prefix="IBM" className="navHeader">
            Task Tracking System
          </HeaderName>
          
          <HeaderNavigation className="navMenu" aria-label="Navigation">
            <CustomHeaderMenuItem className="navMenuItem" element={Link} to="/home">
              Home
            </CustomHeaderMenuItem>
            <CustomHeaderMenuItem className="navMenuItem" element={Link} to="/about">
              About
            </CustomHeaderMenuItem>
            <CustomHeaderMenuItem className="navMenuItem" element={Link} to="/team">
              Team
            </CustomHeaderMenuItem>
            <CustomHeaderMenuItem className="navMenuItem" element={Link} to="/tasks">
              Tasks
            </CustomHeaderMenuItem>
          </HeaderNavigation>

          <SideNav
            aria-label="Side navigation"
            expanded={isSideNavExpanded}
            isPersistent={false}>
            <SideNavItems>
              <CustomSideNavLink renderIcon={Home} element={Link} to="/home">
                Home
              </CustomSideNavLink>
              <CustomSideNavLink renderIcon={Information} element={Link} to="/about">
                About
              </CustomSideNavLink>
              <CustomSideNavLink renderIcon={User} element={Link} to="/team">
                Team
              </CustomSideNavLink>
              <CustomSideNavLink renderIcon={Task} element={Link} to="/tasks">
                Tasks
              </CustomSideNavLink>
            </SideNavItems>
          </SideNav>

          <HeaderGlobalBar className="globalAction">
            {isLoggedIn ? (
              <HeaderGlobalAction
                aria-label="Logout"
                onClick={handleLogout}
                tooltipAlignment="end"
                className="iconStyle">
                <UserAvatar size={20} />
              </HeaderGlobalAction>
            ) : (
              <HeaderGlobalAction
                aria-label="Login"
                onClick={handleLogin}
                tooltipAlignment="end"
                className="iconStyle">
                <UserAvatar size={20} />
              </HeaderGlobalAction>
            )}
          </HeaderGlobalBar>
        </Header>
      )}
    />
  );
};

export default NavBar;
