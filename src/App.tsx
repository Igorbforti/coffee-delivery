import { BrowserRouter } from "react-router-dom";
import { Router } from "./Router";
import { GlobalStyle } from "./styles/global";
import { ThemeProvider } from "styled-components";
import { defaultTheme } from "./styles/themes/default";
import { ProductContextProvider } from "./contexts/ProductContext";


export function App() {
    return (
        <ThemeProvider theme={defaultTheme}>
            <BrowserRouter>
                <ProductContextProvider>
                    <Router/>
                </ProductContextProvider>
            </BrowserRouter>
            <GlobalStyle />
        </ThemeProvider>
    )
}