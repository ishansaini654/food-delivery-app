import userModel from "../models/userModel.js"

// add item in cart
const addToCart = async (req, res) => {
    try {
        // 1. Find user
        let userData = await userModel.findById(req.userId);
       // token me sa nikali hui userId.

        // 2. Get current cart
        let cartData = userData.cartData;
      

        // 3. Check item exists or not
        if (!cartData[req.body.itemId]) {
            cartData[req.body.itemId] = 1;
        } else {
            cartData[req.body.itemId] += 1;
        }

        // 4. Save updated cart to DB
        await userModel.findByIdAndUpdate(req.userId, {cartData});
        console.log(`adding cart data ${cartData} for user ${req.userId}`)
        console.log("cart data ; " , cartData)

        res.json({ success: true, message: "Added to cart" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};


//remove from cart.

const removeFromCart = async (req, res) => {
    try {
        // 1. Find user by ID
        let userData = await userModel.findById(req.userId);

        // 2. Get cart data
        let cartData = userData.cartData;

        // 3. Check if item exists and quantity > 0
        if (cartData[req.body.itemId] > 0) {
            cartData[req.body.itemId] -= 1;
        }

        // 4. Update cart in database
        await userModel.findByIdAndUpdate(req.userId, {
            cartData: cartData,
        });

        // 5. Send response
        res.json({ success: true, message: "Removed From Cart" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

//fetch user cart data

const getCart = async (req, res) => {
    try {
        // 1. Find user
        let userData = await userModel.findById(req.userId);

        // 2. Get cart data
        let cartData = userData.cartData;

        // 3. Send response
        res.json({ success: true, cartData });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

export { addToCart, removeFromCart, getCart }