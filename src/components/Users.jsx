import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../redux/users/userAction";

function Users() {
  const users = useSelector((state) => state.users);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);
  console.log(users);
  
  return (
    <div>
      <h2>users list</h2>
      {users.loading ? (
        <p>is loading....</p>
      ) : users.error ? (
        <p>{users.error}</p>
      ) : (
        <div>
          {users.data&&users.data.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </div>
      )}
    </div>
  );
}

export default Users;
