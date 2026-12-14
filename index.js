//creating the function
function createLoginTracker (userInfo) {
  //initializing the attempt count
  let attemptCount = 0;

  //creating an arrow function
  const logInTracker = (passwordAttempt) => {

    //incrementing the attempt count once the function is called
    attemptCount++;
    
    //account locking
    if (attemptCount > 3) {
        return "Account locked due to too many failed login attempts";
      }

      //checking if the password matches
    if(passwordAttempt === userInfo.password) {
      return "Login successful";
    } else if(attemptCount <= 3) {
      if(attemptCount === 1) {
        return "Attempt 1: Login failed";
      } else if(attemptCount === 2) {
        return "Attempt 2: Login failed";
      } else if(attemptCount === 3) {
        return "Attempt 3: Login failed";
      } 
    }
    
  }
  //returning the function
    return logInTracker;   
}

//passing the userInfo object containing username and password
const login = createLoginTracker({
  username: "userName",
  password: "password"
});

module.exports = {
  ...(typeof createLoginTracker !== 'undefined' && { createLoginTracker })
};