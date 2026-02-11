import { ReactNode, useState, createContext } from "react"

interface ProductItem {
    id: string;
    productImage: string;
    producttitle: string;
    productDescription: string;
    productTag: string[];
    productPrice: string;
}

interface ProductsContextType {
    handleAddToCart: (item: ProductItem, event: React.MouseEvent<HTMLButtonElement>) => void;
    cartItems: ProductItem[];
}

export const ProductContext = createContext({} as ProductsContextType)

interface ProductsContextProviderProps {
    children: ReactNode
}

export function ProductContextProvider({ children }: ProductsContextProviderProps) {
    const [cartItems, setCartItems] = useState<ProductItem[]>([])

    function handleAddToCart(item: ProductItem, event: React.MouseEvent<HTMLButtonElement>) {
        event.preventDefault()

        setCartItems((prev) =>  [...prev, item])
    }

    return (
        <ProductContext.Provider 
        value={{
            handleAddToCart,
            cartItems
        }}>
            {children}
        </ProductContext.Provider>
    )
}