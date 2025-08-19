
function registerUser() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();

  if(name && email && phone){
    let users=JSON.parse(localStorage.getItem("users")) || [];
    
    users.push({name, email, phone});
    localStorage.setItem("users",JSON.stringify(users));
    alert("User Registered Successfully!");
    document.getElementById("regForm").reset();
  } else {
    alert("Please fill all fields!");
  }
}

function displayUsers() {
  let userList = document.getElementById("userList");
  userList.innerHTML = "<h3>Registered Users:</h3>";
  let users=JSON.parse(localStorage.getItem("users")) || [];

  if(users.length === 0){
    userList.innerHTML += "<p>No users registered yet.</p>";
    return;
  }

  users.forEach((user, index) => {
    userList.innerHTML += `
      <p><b>${index+1}. ${user.name}</b> | ${user.email} | ${user.phone}</p>
    `;
  });
}