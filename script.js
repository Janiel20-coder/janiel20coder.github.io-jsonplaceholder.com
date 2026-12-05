console.log("USER WORLD");
async function loadUsers() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error("Something went wrong");
    }

    const users = await response.json();

    displayUsers(users);

  } catch (error) {
    console.log(error);
  }
}
fetch("https://jsonplaceholder.typicode.com/posts") 