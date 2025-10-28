import { use, useState } from "react";

const Users = ({ userPromise }) => {
  const initialUsers = use(userPromise);
  //   console.log(users);
  const [users, setUsers] = useState(initialUsers);

  const handleAddUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log(name, email);

    const newUser = { name, email };

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("After Post", data);
        const newUsers = [...users, data];
        setUsers(newUsers);
        e.target.reset();
      });
  };

  return (
    <div>
      <div>
        <form onSubmit={handleAddUser}>
          <input name="name" type="text" placeholder="Name" />
          <br />
          <input type="email" name="email" placeholder="Email" />
          <br />
          <button>Add User</button>
        </form>
      </div>
      <div>
        {users.map((user) => (
          <p key={user.id}>
            {user.name} Email:{user.email}
          </p>
        ))}
      </div>
    </div>
  );
};

export default Users;
