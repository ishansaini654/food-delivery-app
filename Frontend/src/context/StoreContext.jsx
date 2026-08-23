import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    const [cartItems, setCartItems] = useState({});
    const [food_list, setFoodList] = useState([]);
    const [token, setToken] = useState("");

const url = "https://food-delivery-app-dkph.onrender.com";

    // ✅ ADD TO CART (FIXED)
    const addToCart = async (itemId) => {
        console.log("Adding item:", itemId);

        setCartItems((prev) => {
            const updated = {
                ...prev,
                [itemId]: prev[itemId] ? prev[itemId] + 1 : 1
            };
            return updated;
        });

        if (token) { // his line is the bridge between your frontend cart and backend cart 🔥
            try {
                await axios.post(url + "/api/cart/add", { itemId }, { headers: { token } });
            } catch (error) {
                console.log("Cart API error:", error);
            }
        }
    };

    // ✅ REMOVE FROM CART (FIXED)
    const removeFromCart = async (itemId) => {

        // 1. Update UI (state)
        setCartItems((prev) => {
            if (!prev[itemId]) return prev;

            const updated = {
                ...prev,
                [itemId]: prev[itemId] - 1
            };

            if (updated[itemId] <= 0) {
                delete updated[itemId];
            }

            return updated;
        });

        // 2. Update backend
        if (token) {
            try {
                await axios.post(
                    url + "/api/cart/remove",
                    { itemId },
                    { headers: { token } }
                );
            } catch (error) {
                console.log("Remove cart error:", error);
            }
        }
    };

    // ✅ DEBUG STATE
    useEffect(() => {
        console.log("Cart Updated:", cartItems);
    }, [cartItems]);

    // ✅ TOTAL AMOUNT
    const getTotalCartAmount = () => {
        let totalAmount = 0;

        for (const item in cartItems) {
            const itemInfo = food_list.find((product) => product._id === item);
            if (itemInfo) {
                totalAmount += itemInfo.price * cartItems[item];
            }
        }

        return totalAmount;
    };

    // ✅ FETCH FOOD LIST
    const fetchFoodList = async () => {
        try {
            const response = await axios.get(url + "/api/food/list");
            console.log("fetched",response.data);
            setFoodList(response.data.data);
        } catch (error) {
            console.log("Fetch error:", error);
        }
    };

    const loadCartData = async (token) => {
        const response = await axios.post(url + "/api/cart/get", {}, { headers: { token } })
        setCartItems(response.data.cartData);
    }

    useEffect(() => {
        async function loadData() {
            await fetchFoodList();
            const storedToken = localStorage.getItem("token");
            if (storedToken) {
                setToken(storedToken);
                await loadCartData(storedToken);  // ✅ pass token directly
            }
        }

        loadData();
    }, []);

    const contextValue = {
        food_list,
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        setToken
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;