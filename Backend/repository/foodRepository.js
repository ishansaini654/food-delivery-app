import foodModel from "../models/foodmodel";

async function deleteFood(foodId){
    const response = foodModel.findByIdAndDelete(foodId);

}
export default deleteFood;

// after whole project done/ work on repository and service part of the project which is now mixed in controller.Currently used in industies.

// using delete request-: params in postman is used.where id will pass in url.

//using post request to delete id -: body in postman in used where id is passed in {}.

// axios is used to call any api from frontend.downloaded for admin-panel.

// react router dom and dom-:used in querySelector,IdSelector in frontend and react-router-dom ma function like navigate


//react me react-toastify is used for showing error or success  msg for login if not done and it is also used in frontend with js and html as alert in dom(data object model).

// export-import ke liya likho type="module" and export require these are two type iska liya likha ga kuch nahi also remove module.

// useState is used to seen the work done by useState on console browser and useState i used when we want to store something and it re-renders when 2nd function set vala runs. and the whole page code run again for that state.used in login popup page.


// claudinary is the app used for stronging image that are used in webdev project.as img data stored in database it creates db slow.so we prefer to store only text data in db and the rest img data in claudinary.z

// tokens in webdev are used to check whether the user is valid or not while login token is genrated and checked while cart data is enter for that user.if token is matched then the user is valid.
// sign function used to create token and verify used to verify token.

// Local Storage or Cookies these are two concepts of  storing tokens .LocalStorage is seen in application in browser inspect and cookies are also in cookies in browser.

//👉 Signin aur Login dono me SAME type ka token banta hai (JWT)

// 🧠 SIMPLE WAY TO THINK about how to write css and html. (VERY IMPORTANT)

// Whenever stuck → ask 3 questions:

// 1. What are the sections?
// 👉 break UI
// 2. Which things go together.
// 👉 group them in div
// 3. Horizontal or vertical?
// 👉 apply flex


// when to use useState:
// If user gives input → we need to store it → useState.Used in textbox.upload img in frontend and then used it in backend.

// use localcard number to do stripe payment.

// kaha kaha kam karna ha baaki ha, -:

// order place hone ka baad mongoDb me dikhai nahi de raha,orders section me.(ye bhi solve ho gya).
// use webhook method to verify the payments done and strip for adding payment.
// verify page /place vala link pe kyo show ho rha ha.
// learn css for rotating while payment is not completed. made with pure css in verify file.
// myOrders pe click karne pa yaha kase aa rahe ha.
// (response.data.success) why this in if block after hitting the url in verify.
// why added useEffect after the url.
// vahi same page kyu open ho jata ha myOrders likna ke baad bhi or app.jsx samaj.
