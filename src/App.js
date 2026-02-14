import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import { ThemeProvider } from "@emotion/react";
import { darkTheme } from "./Theme/DarkTheme";
import { CssBaseline } from "@mui/material";
import Home from "./components/Home/Home";
import ShopDetail from "./components/Shop/ShopDetail";
import Cart from "./components/Cart/Cart";
import Profile from "./components/Profile/Profile";
import CustomerRouter from "./components/Routers/CustomerRouter";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getUser } from "./components/State/Authentication/Action";

function App() {
  const dispatch = useDispatch();
  const jwt = localStorage.getItem("jwt");
  const auth = useSelector((store) => store);

  useEffect(() => {
    if (auth?.jwt || jwt) {
      dispatch(getUser(auth?.jwt || jwt));
    }
  }, [auth?.jwt, jwt]);

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <CustomerRouter />
    </ThemeProvider>
  );
}

export default App;
