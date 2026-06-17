import * as React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Badge,
  InputBase,
  useMediaQuery,
  Box,
  Stack,
  Tooltip,
  Button,
} from '@mui/material';

import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import StorefrontIcon from '@mui/icons-material/Storefront';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import LogoutIcon from '@mui/icons-material/Logout';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import FavoriteIcon from '@mui/icons-material/Favorite';

import { Link, useLocation, useNavigate } from 'react-router-dom';
import { debounce } from 'lodash';

import SearchResults from './SearchResults';
import { apiClient } from '../services/apiClient';
import { useNotifier } from '../context/NotificationProvider';
import { useWishlist } from '../context/WishlistContext';

const navLinks = [
  { label: 'Home',    to: '/',        icon: <HomeRoundedIcon fontSize="small" /> },
  { label: 'Shop',    to: '/shop',    icon: <StorefrontIcon fontSize="small" /> },
  { label: 'About',   to: '/about',   icon: <InfoOutlinedIcon fontSize="small" /> },
  { label: 'Support', to: '/support', icon: <SupportAgentIcon fontSize="small" /> },
];

function NavigationBar({ cartItemCount }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [searchResults, setSearchResults] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  const searchBarRef = React.useRef(null);

  const open = Boolean(anchorEl);
  const location = useLocation();
  const navigate = useNavigate();

  // Show desktop nav links when screen >= 900px
  const isMobile = useMediaQuery('(max-width:900px)');
  // Show search bar when screen >= 1100px
  const showSearch = useMediaQuery('(min-width:1100px)');

  const { notify } = useNotifier();
  const { wishlist } = useWishlist();

  // Check login status every 2 seconds
  React.useEffect(() => {
    const checkToken = () => {
      const token = localStorage.getItem('MERNEcommerceToken');
      setIsLoggedIn(Boolean(token));
    };
    checkToken();
    const interval = setInterval(checkToken, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.removeItem('MERNEcommerceToken');
    setIsLoggedIn(false);
    notify({ severity: 'success', message: 'Signed out successfully.' });
    navigate('/');
  };

  const debouncedSearch = React.useMemo(
    () =>
      debounce(async query => {
        if (!query.trim()) {
          setSearchResults([]);
          setLoading(false);
          return;
        }
        setLoading(true);
        try {
          const response = await apiClient.get('search', { params: { q: query } });
          setSearchResults(response.data);
        } catch {
          setSearchResults([]);
        } finally {
          setLoading(false);
        }
      }, 320),
    []
  );

  React.useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    debouncedSearch(e.target.value);
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        background: 'linear-gradient(90deg, #111827 0%, #1f3a93 40%, #3154d0 100%)',
        boxShadow: '0 2px 20px rgba(0,0,0,0.3)',
      }}
    >
      <Toolbar sx={{ gap: 1 }}>

        {/* ── LOGO ── */}
        <Typography
          variant="h6"
          fontWeight={800}
          letterSpacing={1}
          sx={{ flexShrink: 0, mr: 2 }}
        >
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
            FUSION ELECTRONICS
          </Link>
        </Typography>

        {/* ── DESKTOP NAV LINKS ── */}
        {!isMobile && (
          <Stack direction="row" spacing={0.5} sx={{ flexGrow: 1 }}>
            {navLinks.map(link => {
              const isActive = location.pathname === link.to;
              return (
                <Button
                  key={link.to}
                  startIcon={link.icon}
                  onClick={() => navigate(link.to)}
                  sx={{
                    color: 'white',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '0.875rem',
                    borderRadius: 2,
                    px: 1.5,
                    py: 0.8,
                    background: isActive
                      ? 'rgba(255,255,255,0.18)'
                      : 'transparent',
                    borderBottom: isActive
                      ? '2px solid #38bdf8'
                      : '2px solid transparent',
                    '&:hover': {
                      background: 'rgba(255,255,255,0.12)',
                    },
                    transition: 'all 0.2s ease',
                    textTransform: 'none',
                  }}
                >
                  {link.label}
                </Button>
              );
            })}
          </Stack>
        )}

        {/* Spacer for mobile */}
        {isMobile && <Box sx={{ flexGrow: 1 }} />}

        {/* ── SEARCH BAR (desktop only) ── */}
        {showSearch && (
          <Box
            ref={searchBarRef}
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: 'rgba(255,255,255,0.15)',
              px: 2,
              borderRadius: 5,
              mr: 1,
              '&:hover': { bgcolor: 'rgba(255,255,255,0.22)' },
              transition: 'background 0.2s',
            }}
          >
            <SearchIcon sx={{ color: 'rgba(255,255,255,0.7)', fontSize: 20 }} />
            <InputBase
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search products..."
              sx={{ ml: 1, color: 'white', width: 180, '::placeholder': { color: 'rgba(255,255,255,0.5)' } }}
            />
          </Box>
        )}

        {/* ── RIGHT ICONS ── */}
        <Stack direction="row" spacing={0.5} alignItems="center">

          {/* Wishlist */}
          <Tooltip title="Wishlist">
            <IconButton onClick={() => navigate('/wishlist')} color="inherit" size="small">
              <Badge badgeContent={wishlist?.length || 0} color="error">
                <FavoriteIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Cart */}
          <Tooltip title="Cart">
            <IconButton onClick={() => navigate('/cart')} color="inherit" size="small">
              <Badge badgeContent={cartItemCount} color="secondary">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Login / Register / Logout */}
          {isLoggedIn ? (
            <Tooltip title="Logout">
              <IconButton onClick={handleLogout} color="inherit" size="small">
                <LogoutIcon />
              </IconButton>
            </Tooltip>
          ) : (
            <>
              <Tooltip title="Login">
                <IconButton onClick={() => navigate('/login')} color="inherit" size="small">
                  <LoginIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Register">
                <IconButton onClick={() => navigate('/register')} color="inherit" size="small">
                  <PersonAddAltIcon />
                </IconButton>
              </Tooltip>
            </>
          )}

          {/* Mobile hamburger menu */}
          {isMobile && (
            <IconButton color="inherit" onClick={handleClick} size="small">
              <MenuIcon />
            </IconButton>
          )}

        </Stack>
      </Toolbar>

      {/* Search results dropdown */}
      {showSearch && searchResults.length > 0 && (
        <Box
          sx={{
            position: 'absolute',
            top: 64,
            right: 200,
            bgcolor: 'white',
            p: 2,
            borderRadius: 2,
            boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
            zIndex: 9999,
            minWidth: 300,
          }}
        >
          <SearchResults results={searchResults} />
        </Box>
      )}

      {/* Mobile dropdown menu */}
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        {navLinks.map(link => (
          <MenuItem
            key={link.to}
            onClick={() => { handleClose(); navigate(link.to); }}
            selected={location.pathname === link.to}
            sx={{ gap: 1 }}
          >
            {link.icon}
            {link.label}
          </MenuItem>
        ))}
      </Menu>
    </AppBar>
  );
}

export default NavigationBar;