const form = document.getElementById("signupForm")

form.addEventListener("submit", async (e) => {

   e.preventDefault()

   const payload = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
   }

   const response = await fetch("http://localhost:5000/signup", {

      method: "POST",

      headers: {
         "Content-Type": "application/json"
      },

      body: JSON.stringify(payload)
   })

   const data = await response.json()

   document.getElementById("message").innerText =
      data.message
})