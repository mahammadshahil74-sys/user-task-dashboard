import { useState, useEffect } from "react";

const initialUsers = [
  {
    id: 1,
    name: "Rohan",
    email: "rohan@gmail.com",
    status: "Active",
    tasks: [
      { id: 101, title: "Setup project", completed: true },
      { id: 102, title: "Design UI", completed: false },
    ],
  },
  {
    id: 2,
    name: "Riya",
    email: "riya@gmail.com",
    status: "Inactive",
    tasks: [{ id: 201, title: "Write documentation", completed: false }],
  },
];

function App() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [openUserId, setOpenUserId] = useState(null);
  const [newTaskText, setNewTaskText] = useState("");

  // 🔹 New User states
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserStatus, setNewUserStatus] = useState("Active");

  /* 🔹 LOAD FROM localStorage */
  useEffect(() => {
    const savedUsers = localStorage.getItem("usersData");
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }
  }, []);

  /* 🔹 SAVE TO localStorage */
  useEffect(() => {
    localStorage.setItem("usersData", JSON.stringify(users));
  }, [users]);

  /* 🔹 FILTER USERS */
  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || user.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  /* 🔹 ADD TASK */
  const addTask = (userId) => {
    if (newTaskText.trim() === "") return;

    setUsers(
      users.map((user) =>
        user.id === userId
          ? {
              ...user,
              tasks: [
                ...user.tasks,
                {
                  id: Date.now(),
                  title: newTaskText,
                  completed: false,
                },
              ],
            }
          : user
      )
    );
    setNewTaskText("");
  };

  /* 🔹 TOGGLE TASK COMPLETED */
  const toggleTask = (userId, taskId) => {
    setUsers(
      users.map((user) =>
        user.id === userId
          ? {
              ...user,
              tasks: user.tasks.map((task) =>
                task.id === taskId
                  ? { ...task, completed: !task.completed }
                  : task
              ),
            }
          : user
      )
    );
  };

  /* 🔹 DELETE TASK */
  const deleteTask = (userId, taskId) => {
    setUsers(
      users.map((user) =>
        user.id === userId
          ? {
              ...user,
              tasks: user.tasks.filter((task) => task.id !== taskId),
            }
          : user
      )
    );
  };

  /* 🔹 DELETE USER */
  const deleteUser = (userId) => {
    setUsers(users.filter((user) => user.id !== userId));
  };

  /* 🔹 ADD USER */
  const addUser = () => {
    if (!newUserName || !newUserEmail) return;

    const newUser = {
      id: Date.now(),
      name: newUserName,
      email: newUserEmail,
      status: newUserStatus,
      tasks: [],
    };

    setUsers([...users, newUser]);

    setNewUserName("");
    setNewUserEmail("");
    setNewUserStatus("Active");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>User & Task Dashboard</h1>

      {/* 🔹 ADD USER */}
      <h3>Add New User</h3>
      <input
        placeholder="Name"
        value={newUserName}
        onChange={(e) => setNewUserName(e.target.value)}
      />
      <input
        placeholder="Email"
        value={newUserEmail}
        onChange={(e) => setNewUserEmail(e.target.value)}
      />
      <select
        value={newUserStatus}
        onChange={(e) => setNewUserStatus(e.target.value)}
      >
        <option>Active</option>
        <option>Inactive</option>
      </select>
      <button onClick={addUser}>Add User</button>

      <hr />

      {/* 🔹 SEARCH & FILTER */}
      <input
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option>All</option>
        <option>Active</option>
        <option>Inactive</option>
      </select>

      <hr />

      {filteredUsers.map((user) => {
        const completedCount = user.tasks.filter((t) => t.completed).length;
        const remainingCount = user.tasks.filter((t) => !t.completed).length;

        return (
          <div
            key={user.id}
            style={{ border: "1px solid #ccc", marginBottom: "12px", padding: "10px" }}
          >
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>Status: {user.status}</p>
            <p>✅ Completed: {completedCount}</p>
            <p>⏳ Pending: {remainingCount}</p>

            <button onClick={() => setOpenUserId(user.id)}>
              View Tasks
            </button>
            <button onClick={() => deleteUser(user.id)} style={{ color: "red" }}>
              Delete User
            </button>

            {openUserId === user.id && (
              <>
                <ul>
                  {user.tasks.map((task) => (
                    <li key={task.id}>
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(user.id, task.id)}
                      />
                      {task.title}
                      <button
                        onClick={() => deleteTask(user.id, task.id)}
                        style={{ marginLeft: "10px", color: "red" }}
                      >
                        X
                      </button>
                    </li>
                  ))}
                </ul>

                <input
                  placeholder="New task..."
                  value={newTaskText}
                  onChange={(e) => setNewTaskText(e.target.value)}
                />
                <button onClick={() => addTask(user.id)}>Add Task</button>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default App;
