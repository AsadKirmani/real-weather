import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  useScrollTrigger,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";

interface HeaderProps {
  city: string;
  onSearchClick: () => void;
}

const Header = ({ city, onSearchClick }: HeaderProps) => {
  const trigger = useScrollTrigger();
  return (
    <AppBar position="sticky" color="secondary" elevation={trigger ? 4 : 0}>
      <Toolbar>
        <LocationOnIcon sx={{ mr: 1 }} />
        <Typography component="div" variant="h6" sx={{ flexGrow: 1 }}>
          {city}
        </Typography>
        <IconButton
          color="inherit"
          aria-label="search city"
          onClick={onSearchClick}
        >
          <SearchIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Header;